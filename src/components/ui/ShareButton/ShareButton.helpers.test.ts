import { describe, expect, it, vi } from "vitest";
import {
  getSupportedShareData,
  isMobileDevice,
  shouldUseWebShare,
} from "./ShareButton.helpers";

describe("ShareButton.helpers", () => {
  it("detecta dispositivos Android como mobile", () => {
    vi.stubGlobal("navigator", {
      userAgent:
        "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36",
    });

    expect(isMobileDevice()).toBe(true);

    vi.unstubAllGlobals();
  });

  it("habilita Web Share en mobile con contexto seguro", () => {
    vi.stubGlobal("navigator", {
      share: vi.fn(),
      userAgent: "Mozilla/5.0 (Linux; Android 14) Mobile Safari/537.36",
    });
    Object.defineProperty(window, "isSecureContext", {
      configurable: true,
      value: true,
    });

    expect(shouldUseWebShare()).toBe(true);

    vi.unstubAllGlobals();
  });

  it("elige un payload compatible con canShare", () => {
    vi.stubGlobal("navigator", {
      canShare: vi.fn().mockImplementation((data: ShareData) => {
        return Object.keys(data).length === 1 && "url" in data;
      }),
    });

    expect(
      getSupportedShareData({
        url: "https://example.com/invitacion",
        title: "Mis quince años",
        text: "Te invito",
      }),
    ).toEqual({
      url: "https://example.com/invitacion",
    });

    vi.unstubAllGlobals();
  });
});
