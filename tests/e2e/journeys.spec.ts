import { expect, test, type Locator, type Page } from "@playwright/test";
import { lessons } from "../../src/lib/lessons";
import { audit } from "./accessibility";

async function activateByKeyboard(page: Page, target: Locator) {
  for (let index = 0; index < 24; index++) {
    if (await target.evaluate(el => document.activeElement === el && el.matches(":focus-visible"))) {
      await expect(target).toBeInViewport();
      await expect(target).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Enter");
      return;
    }
    await page.keyboard.press("Tab");
  }
  throw new Error(`Could not reach ${target} by keyboard`);
}

for (const lang of ["en", "hi"] as const) {
  const hi = lang === "hi";
  for (const [id, { intro, challenge }] of Object.entries(lessons)) {
    for (const mode of ["guided", "practice"]) {
      const guided = mode === "guided";
      test(`${id} ${guided ? "guided and safety" : mode} paths in ${lang}`, async ({ page }, info) => {
        test.setTimeout(120_000);
        const button = (name: string) => page.getByRole("button", { name, exact: true });
        const mobile = info.project.name === "phone";
        await page.goto("/");
        if (mobile) expect(page.viewportSize()).toEqual({ width: 390, height: 844 });
        if (hi) await button("हिन्दी").click();
        await expect(page.locator("main h2").first()).toHaveText(hi ? "ऐप चुनें" : "Choose an app");
        await audit(page, "Home");
        const link = page.locator(`a[href="/practice/${id}"]`);
        if (mobile) await link.tap();
        else await activateByKeyboard(page, link);
        await expect(page.getByRole("radio")).toHaveCount(3);
        await expect(page.getByText("PRACTICE SIMULATOR — NO REAL MONEY")).toBeInViewport();
        if (!guided) {
          await page.getByRole("radio", { name: hi ? /खुद अभ्यास करें/ : /Practice/ }).check();
        }
        await audit(page, "Choose mode");
        const start = button(hi ? "शुरू करें" : "Start");
        if (mobile) await start.tap();
        else await activateByKeyboard(page, start);
        for (const step of intro.steps) {
          await expect(page.getByRole("heading", { level: 2 })).toBeFocused();
          await expect(page.getByRole("status")).toHaveText(step.voice[lang]);
          if (step.stepId === "milk") {
            await audit(page, "Empty search");
            await page.getByRole("searchbox").fill(hi ? "दूध" : "milk");
          }
          const target = page.getByTestId(step.targetElementId);
          await expect(target).toHaveAttribute("data-target-id", step.targetElementId);
          const spotlight = page.locator("[data-spotlight]");
          if (guided) await expect(spotlight).toHaveAttribute("data-spotlight", step.targetElementId);
          else await expect(spotlight).toHaveCount(0);
          const action = step.choices.find(c => c.id === step.targetElementId)!;
          await expect(target).toHaveAccessibleName(action.label[lang]);
          await audit(page, step.stepId);
          if (step.keypad) {
            await target.click();
            await expect(target).toBeVisible();
            await button("9").click();
            await expect(page.getByRole("main").getByRole("alert")).toContainText(step.keypad[0]);
            await audit(page, "Digit correction");
            for (const digit of step.keypad) await button(digit).click();
            await button("9").click();
            await expect(page.getByRole("main").getByRole("alert")).toHaveCount(0);
          }
          if (mobile) await target.tap();
          else await activateByKeyboard(page, target);
        }
        await expect(page.getByRole("status")).toHaveText(intro.completion[lang]);
        await audit(page, "Completed");
        if (!guided) return;
        await button(hi ? "तरीका बदलें" : "Change mode").click();
        await expect(page.getByRole("heading", { level: 2 })).toBeFocused();
        await page.getByRole("radio", { name: hi ? /सुरक्षा की चुनौती/ : /Safety challenge/ }).check();
        await start.click();
        const step = challenge.steps[0];
        await expect(page.getByRole("status")).toHaveText(step.voice[lang]);
        await audit(page, "Challenge");
        await page.getByTestId("other-" + step.targetElementId).click();
        await expect(page.getByRole("status")).toHaveText(step.scamAlert!.warning[lang]);
        await audit(page, "Warning");
        if (mobile) await page.getByTestId(step.targetElementId).tap();
        else await activateByKeyboard(page, page.getByTestId(step.targetElementId));
        await expect(page.getByRole("status")).toHaveText(step.scamAlert!.success[lang]);
        await audit(page, "Safe outcome");
        await page.getByRole("link", { name: hi ? "होम" : "Home" }).click();
        await expect(page.getByText(hi ? "4 में से 1 पूरे" : "1 of 4 practiced")).toBeVisible();
        await audit(page, "Saved progress");
      });
    }
  }
}
