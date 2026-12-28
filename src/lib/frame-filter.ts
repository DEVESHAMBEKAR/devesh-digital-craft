export type FilterPreset = "obsidian" | "violet" | "mono" | "native";

export interface FrameFilterState {
  preset: FilterPreset;
  saturation: number;
  contrast: number;
  brightness: number;
  blur: number;
  tintOpacity: number;
}

export const FRAME_FILTER_PRESETS: Record<FilterPreset, Omit<FrameFilterState, "preset">> = {
  obsidian: {
    saturation: 84,
    contrast: 108,
    brightness: 96,
    blur: 0,
    tintOpacity: 12,
  },
  violet: {
    saturation: 64,
    contrast: 110,
    brightness: 94,
    blur: 0,
    tintOpacity: 32,
  },
  mono: {
    saturation: 0,
    contrast: 114,
    brightness: 96,
    blur: 0,
    tintOpacity: 12,
  },
  native: {
    saturation: 100,
    contrast: 100,
    brightness: 100,
    blur: 0,
    tintOpacity: 0,
  },
};

export const DEFAULT_FRAME_FILTER: FrameFilterState = {
  preset: "mono",
  ...FRAME_FILTER_PRESETS.mono,
};

export const FILTER_PRESET_LABELS: Record<FilterPreset, string> = {
  obsidian: "Page Match",
  violet: "Violet Wash",
  mono: "Noir B&W",
  native: "Original",
};
