import { expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Sample computed colors in sRGB, including Tailwind's OKLCH and translucent placeholders.
function auditRenderedScreen() {
  const issues: string[] = [];
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  function luminance(background: string, foreground?: string) {
    for (const color of [background, foreground]) {
      if (!color) continue;
      canvas.fillStyle = color;
      canvas.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = Array.from(canvas.getImageData(0, 0, 1, 1).data, byte => {
      const c = byte / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  for (const el of document.querySelectorAll<HTMLElement>("body *")) {
    if (!(el instanceof HTMLElement) || !el.checkVisibility() || el.classList.contains("sr-only")) continue;
    const style = getComputedStyle(el);
    const label = el.innerText?.slice(0, 30) || el.tagName;
    if (el.matches("a,button,input,select,textarea,[role=button]")) {
      const { width, height } = el.getBoundingClientRect();
      if (width < 48 || height < 48) issues.push(`${label}: ${width}×${height}`);
      if (el.tabIndex < 0) issues.push(`${label}: missing keyboard access`);
    }
    if (el.clientWidth && el.scrollWidth > el.clientWidth + 1) issues.push(`${label}: overflow`);
    const input = el instanceof HTMLInputElement && el.type === "search";
    if (!input && !Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent?.trim())) continue;

    let bg = style.backgroundColor;
    let parent = el.parentElement;
    while (parent && bg === "rgba(0, 0, 0, 0)") {
      bg = getComputedStyle(parent).backgroundColor;
      parent = parent.parentElement;
    }
    const styles = input && !el.value ? [style, getComputedStyle(el, "::placeholder")] : [style];
    for (const text of styles) {
      if (parseFloat(text.fontSize) < 18) issues.push(`${label}: ${text.fontSize}`);
      const a = luminance(bg);
      const b = luminance(bg, text.color);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      if (ratio < 7) issues.push(`${label}: contrast ${ratio.toFixed(2)}`);
    }
  }
  return issues;
}

export async function audit(page: Page, screen: string) {
  expect(await page.evaluate(auditRenderedScreen), screen).toEqual([]);
  if (await page.locator("[data-simulator]").count()) {
    await expect(page.getByText("PRACTICE SIMULATOR — NO REAL MONEY")).toBeInViewport();
  }
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.flatMap(v => v.nodes.map(node =>
    `${v.id} ${node.target.join(" ")}: ${node.failureSummary}`)), screen).toEqual([]);
}
