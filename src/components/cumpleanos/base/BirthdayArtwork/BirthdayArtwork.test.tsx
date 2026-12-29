import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { BirthdayArtwork } from "./BirthdayArtwork";

it("presenta el sobre con el sello de cera y los destinatarios", () => {
  const sealRef = createRef<HTMLImageElement>();
  render(<BirthdayArtwork guests="Ana y Luis" sealRef={sealRef} />);
  expect(screen.getByText("Para Ana y Luis")).toBeVisible();
  expect(sealRef.current).toHaveAttribute("src", "/cumpleanos/sello.png");
});
