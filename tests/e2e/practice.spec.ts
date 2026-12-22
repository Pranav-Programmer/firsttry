import { test, expect } from "@playwright/test";
import { lessons } from "../../src/lib/lessons";
import { audit } from "./accessibility";

test("practice reveals the target on two misses or twelve idle seconds", async ({ page }) => {
  await page.clock.install();
  await page.goto("/practice/phonepe");
  await page.getByRole("radio", { name: /Practice/ }).check();
  await page.getByText("Start", { exact: true }).press("Enter");
  const other = page.getByTestId("other-scan-qr");
  await other.click();
  await expect(page.locator("[data-spotlight]")).toHaveCount(0);
  await other.click();
  await audit(page, "Practice hint");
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
  await audit(page, "Hindi fallback");
  await page.getByText("चुप करें").click();
  await expect(page.getByText("फिर से सुनें")).toBeDisabled();
  await audit(page, "Muted controls");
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
