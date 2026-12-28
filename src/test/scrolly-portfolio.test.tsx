import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Projects } from "@/components/Projects";
import { PointerEffects } from "@/components/PointerEffects";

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

    act(() => {
      root.render(<ScrollyCanvas onExploreWork={onExploreWork} />);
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
    expect(
      container.querySelector('button[aria-label="Toggle frame color and blur filter"]'),
    ).toBeNull();

    expect(requestedSrcs).toContain("/images/sequence/frame_000.webp");

    expect(container.textContent).toMatch(/Devesh Ambekar/i);
    expect(container.textContent).toMatch(/I build digital/i);
    expect(container.textContent).toMatch(/Bridging design/i);

    const exploreBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Explore Work"),
    );
    expect(exploreBtn).toBeDefined();
    act(() => {
      exploreBtn?.click();
    });
    expect(onExploreWork).toHaveBeenCalledTimes(1);

    act(() => {
      root.unmount();
    });
    container.remove();
    globalThis.Image = OriginalImage;
  });

  it("renders the glass-morphism case studies grid and opens project details modal", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<Projects />);
    });

    expect(container.textContent).toContain("SHRAMSETU");
    expect(container.textContent).toContain("DEEP ROOT STUDIOS");
    expect(container.textContent).toContain("FARMBRIDGE");
    expect(container.textContent).toContain("JHARKHAND TOURISM");
    expect(container.textContent).toContain("THRIVESPHERE");
    expect(container.textContent).toContain("deeprootstudios.vercel.app");

    const openBtn = container.querySelector(
      'button[aria-label="Open SHRAMSETU case study"]',
    ) as HTMLButtonElement | null;
    expect(openBtn).not.toBeNull();
    act(() => {
      openBtn?.click();
    });
    expect(document.body.textContent).toMatch(/Explainable FairMatch worker ranking/i);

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
