import type { ShareContent } from "./ShareButton.types";

export const resolveShareUrl = (url: string) => {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  if (typeof window === "undefined") {
    return url;
  }

  return new URL(url, window.location.origin).href;
};

export const isMobileDevice = () => {
  if (typeof navigator === "undefined") {
    return false;
  }

  const navigatorWithUserAgentData = navigator as Navigator & {
    userAgentData?: { mobile?: boolean };
  };

  if (navigatorWithUserAgentData.userAgentData?.mobile) {
    return navigatorWithUserAgentData.userAgentData.mobile;
  }

  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
};

export const isSecureShareContext = () => {
  if (typeof window === "undefined") {
    return false;
  }

  return window.isSecureContext;
};

export const shouldUseWebShare = () => {
  if (typeof navigator === "undefined") {
    return false;
  }

  if (!isSecureShareContext()) {
    return false;
  }

  if (!navigator.share) {
    return false;
  }

  return isMobileDevice();
};

const canShareData = (data: ShareData) => {
  if (!navigator.canShare) {
    return true;
  }

  return navigator.canShare(data);
};

export const getSupportedShareData = ({
  url,
  title,
  text,
}: ShareContent): ShareData | null => {
  const candidates: ShareData[] = [
    { url, title, text },
    { url, text },
    { url, title },
    { url },
  ];

  if (text) {
    candidates.push({ text: `${text} ${url}`.trim() });
  }

  for (const candidate of candidates) {
    const shareData = Object.fromEntries(
      Object.entries(candidate).filter(([, value]) => Boolean(value)),
    ) as ShareData;

    if (Object.keys(shareData).length === 0) {
      continue;
    }

    if (canShareData(shareData)) {
      return shareData;
    }
  }

  return null;
};

export const shareWithWebApi = async (content: ShareContent) => {
  const shareData = getSupportedShareData(content);

  if (!shareData) {
    throw new Error("Share data not supported");
  }

  await navigator.share(shareData);
};

export const isShareCancelled = (error: unknown) => {
  return error instanceof Error && error.name === "AbortError";
};
