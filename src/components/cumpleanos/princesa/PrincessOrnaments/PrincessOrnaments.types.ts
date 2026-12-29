export type PrincessOrnamentKind =
  | "crown"
  | "divider"
  | "gala"
  | "venue"
  | "gown"
  | "roses"
  | "corner";

export type PrincessOrnamentsProps = {
  kind: PrincessOrnamentKind;
  className?: string;
};
