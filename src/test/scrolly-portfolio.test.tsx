import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Projects } from "@/components/Projects";
import { PointerEffects } from "@/components/PointerEffects";
import Portfolio from "@/components/Portfolio";

beforeAll(() => {
  (globalThis as Record<string, unknown>)["IS_REACT_ACT_ENVIRONMENT"] = true;
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    } as unknown as typeof IntersectionObserver;
  }
});

describe("Scrollytelling portfolio components", () => {
  it("renders a canvas-backed 500vh scrollytelling section without a video element and renders all 3 overlay stages", () => {
    const requestedSrcs: string[] = [];
    const OriginalImage = globalThis.Image;

    globalThis.Image = new Proxy(OriginalImage, {
      construct() {
        const instance: Record<string, unknown> = { decoding: "", onload: null, onerror: null };
        return new Proxy(instance, {
          set(target, prop, value) {
            if (prop === "src" && typeof value === "string") {
              requestedSrcs.push(value);
            }
            target[prop as string] = value;
            return true;
          },
        });
      },
    });

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const onExploreWork = vi.fn();
    const onContact = vi.fn();

    act(() => {
      root.render(<ScrollyCanvas onExploreWork={onExploreWork} onContact={onContact} />);
    });

    const section = container.querySelector("section#home");
    expect(section).not.toBeNull();
    expect(section?.className).toContain("h-[500vh]");
    const canvas = container.querySelector("canvas") as HTMLCanvasElement | null;
    expect(canvas).not.toBeNull();
    expect(canvas?.style.filter).toContain("saturate(0%)");
    expect(canvas?.style.filter).toContain("contrast(114%)");
    expect(canvas?.style.filter).toContain("brightness(96%)");
    expect(canvas?.style.filter).toContain("blur(0px)");
    expect(container.querySelector("video")).toBeNull();

    expect(requestedSrcs).toContain("/images/sequence/frame_000.webp");

    expect(container.textContent).toMatch(/Devesh Suryakant Ambekar/i);
    expect(container.textContent).toMatch(/I build production/i);
    expect(container.textContent).toMatch(/Client specs to/i);

    const viewProjectsBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("View Projects"),
    );
    expect(viewProjectsBtn).toBeDefined();
    act(() => {
      viewProjectsBtn?.click();
    });
    expect(onExploreWork).toHaveBeenCalledTimes(1);

    const contactBtn = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent?.trim() === "Contact",
    );
    expect(contactBtn).toBeDefined();
    act(() => {
      contactBtn?.click();
    });
    expect(onContact).toHaveBeenCalledTimes(1);

    act(() => {
      root.unmount();
    });
    container.remove();
    globalThis.Image = OriginalImage;
  });

  it("renders filterable project cards and opens project details modal", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<Projects />);
    });

    expect(container.textContent).toContain("Deep Root Studios");
    expect(container.textContent).toContain("Shram Setu");
    expect(container.textContent).toContain("JARVIS");
    expect(container.textContent).toContain("FarmBridge");
    expect(container.textContent).toContain("deeprootstudios.in");

    const aiTab = Array.from(container.querySelectorAll('[role="tab"]')).find((el) =>
      el.textContent?.includes("AI & Automation"),
    ) as HTMLButtonElement | undefined;
    expect(aiTab).toBeDefined();
    act(() => {
      aiTab?.click();
    });
    expect(container.textContent).toContain("JARVIS");
    expect(container.textContent).not.toContain("FarmBridge");

    const allTab = Array.from(container.querySelectorAll('[role="tab"]')).find((el) =>
      el.textContent?.includes("All Projects"),
    ) as HTMLButtonElement | undefined;
    act(() => {
      allTab?.click();
    });

    const openBtn = container.querySelector(
      'button[aria-label="Open Shram Setu case study"]',
    ) as HTMLButtonElement | null;
    expect(openBtn).not.toBeNull();
    act(() => {
      openBtn?.click();
    });
    expect(document.body.textContent).toMatch(/repository-based architecture/i);

    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("aligns full portfolio content with updated resume without Co-Founder title", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<Portfolio />);
    });

    const text = container.textContent ?? "";
    expect(text).not.toMatch(/co-founder/i);
    expect(text).toContain("Technical Project Lead – AI Data & Full-Stack Solutions");
    expect(text).toContain("Rubicon");
    expect(text).toContain("Paytm");
    expect(text).toContain("Leadership & Business (FDE Edge)");
    expect(text).toContain("Zenodo (09/11/2026)");
    expect(text).not.toMatch(/service marketplaces\.?\s*@/i);
    expect(text).not.toMatch(/Zenodo\s*\(09\/11\/2026\)\s*@/i);
    expect(text).toContain("deveshambekar.in");
    expect(text).toContain("deeprootstudios.in");

    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("spawns click shockwave bursts on pointerdown", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<PointerEffects />);
    });

    act(() => {
      window.dispatchEvent(
        new MouseEvent("pointerdown", { bubbles: true, clientX: 120, clientY: 240 }),
      );
    });

    const burstNode = container.querySelector('[style*="left: 120px"]');
    expect(burstNode).not.toBeNull();

    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
