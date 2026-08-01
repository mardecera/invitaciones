"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/libs/cn";
import {
  COPY_BUTTON_COPIED_LABEL,
  COPY_BUTTON_LABEL,
  COPY_ERROR_MESSAGE,
  COPY_URL_LABEL,
} from "./Copy.constants";
import { copyTextToClipboard } from "./Copy.helpers";
import type { CopyProps } from "./Copy.types";

export const Copy = ({ url, className }: CopyProps) => {
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopy = async () => {
    setErrorMessage(null);

    try {
      await copyTextToClipboard(url);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setErrorMessage(COPY_ERROR_MESSAGE);
    }
  };

  return (
    <div className={cn(className)}>
      <p className="mb-2 text-sm font-medium text-base-muted">
        {COPY_URL_LABEL}
      </p>
      <div className="w-full break-all rounded-2xl border border-base-border bg-base-bg px-4 py-3 text-sm text-base-text select-all">
        {url}
      </div>
      {errorMessage ? (
        <p className="mt-2 text-sm text-red-600">{errorMessage}</p>
      ) : null}
      <div className="mt-4 flex justify-end">
        <Button type="button" onClick={handleCopy}>
          {copied ? COPY_BUTTON_COPIED_LABEL : COPY_BUTTON_LABEL}
        </Button>
      </div>
    </div>
  );
};
