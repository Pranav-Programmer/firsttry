import { test, expect, type Page } from "@playwright/test";
import { lessons } from "../../src/lib/lessons";

async function checkLayout(page: Page) {
  const small = await page.locator("a, button, input").evaluateAll(elements =>
    elements.filter(el => el.getBoundingClientRect().width < 48 || el.getBoundingClientRect().height < 48).map(el => el.outerHTML));
  expect(small).toEqual([]);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
}

for (const [id, { intro, challenge }] of Object.entries(lessons)) {
  test(id + " guided and safety paths", async ({ page }) => {
    await page.goto("/");
    await checkLayout(page);
    await page.locator(`a[href="/practice/${id}"]`).click();
    await expect(page.getByRole("radio")).toHaveCount(3);
    await checkLayout(page);
    await page.getByRole("button", { name: "Start" }).click();
    for (const step of intro.steps) {
      if (step.stepId === "milk") await page.getByRole("searchbox").fill("milk");
      const target = page.getByTestId(step.targetElementId);
      await expect(target).toHaveAttribute("data-target-id", step.targetElementId);
      await expect(page.locator("[data-spotlight]")).toHaveAttribute("data-spotlight", step.targetElementId);
      await checkLayout(page);
      if (step.keypad) {
        await target.click();
        await expect(target).toBeVisible();
        for (const digit of step.keypad) {
          await page.getByRole("button", { name: digit, exact: true }).click();
        }
      }
      await target.click();
    }
    await expect(page.getByRole("status")).toHaveText(intro.completion.en);
    await page.getByText("Change mode").click();
    await page.getByRole("radio", { name: /Safety challenge/ }).check();
    await page.getByText("Start", { exact: true }).click();
    const step = challenge.steps[0];
    await page.getByTestId("other-" + step.targetElementId).click();
    await expect(page.getByRole("status")).toHaveText(step.scamAlert!.warning.en);
    await page.getByTestId(step.targetElementId).click();
    await expect(page.getByRole("status")).toHaveText(step.scamAlert!.success.en);
    await page.getByRole("link", { name: "Home" }).click();
    await expect(page.getByText("1 of 4 practiced")).toBeVisible();
  });
}

test("practice reveals the target on two misses or twelve idle seconds", async ({ page }) => {
  await page.clock.install();
  await page.goto("/practice/phonepe");
  await page.getByRole("radio", { name: /Practice/ }).check();
  await page.getByText("Start", { exact: true }).press("Enter");
  const other = page.getByTestId("other-scan-qr");
  await other.click();
  await expect(page.locator("[data-spotlight]")).toHaveCount(0);
  await other.click();
  await expect(page.locator("[data-spotlight]")).toHaveAttribute("data-spotlight", "scan-qr");
  await page.getByTestId("scan-qr").click();
  await expect(page.locator("[data-spotlight]")).toHaveCount(0);
  await page.clock.fastForward(12000);
  await expect(page.locator("[data-spotlight]")).toHaveAttribute("data-spotlight", "scan-shop");
});

test("Hindi captions and mute survive missing speech support", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "speechSynthesis", { value: undefined }));
  await page.goto("/practice/phonepe");
  await page.getByText("Start", { exact: true }).click();
  await page.getByText("हिन्दी").click();
  await page.getByText("फिर से सुनें").click();
  await expect(page.getByRole("status")).toHaveText(lessons.phonepe.intro.steps[0].instruction.hi);
  await checkLayout(page);
  await page.getByText("चुप करें").click();
  await expect(page.getByText("फिर से सुनें")).toBeDisabled();
  await page.reload();
  await page.getByText("शुरू करें").click();
  await page.getByText("आवाज़ खोलें").click();
  await expect(page.getByText("फिर से सुनें")).toBeEnabled();
});

test("voice uses the chosen language and a slow rate, and cancels on mute", async ({ page }) => {
  await page.addInitScript(() => {
    const synth = Object.assign(new EventTarget(), {
      getVoices: () => ["en-IN", "hi-IN"].map(lang => ({ lang, localService: true })),
      speak: (utterance: SpeechSynthesisUtterance) => {
        document.body.dataset.speech = [utterance.lang, utterance.rate, utterance.text].join("|");
      },
      cancel: () => { delete document.body.dataset.speech; },
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth });
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      value: class { text: string; constructor(text: string) { this.text = text; } },
    });
  });
  await page.goto("/practice/phonepe");
  await page.getByText("Start", { exact: true }).click();
  const body = page.locator("body");
  const { instruction } = lessons.phonepe.intro.steps[0];
  await expect(body).toHaveAttribute("data-speech", "en-IN|0.85|" + instruction.en);
  await page.getByText("हिन्दी").click();
  await expect(body).toHaveAttribute("data-speech", "hi-IN|0.85|" + instruction.hi);
  await body.evaluate(el => el.removeAttribute("data-speech"));
  await page.getByText("फिर से सुनें").click();
  await expect(body).toHaveAttribute("data-speech", "hi-IN|0.85|" + instruction.hi);
  await page.getByText("चुप करें").click();
  await expect(body).not.toHaveAttribute("data-speech");
});
