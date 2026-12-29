import Image from "next/image";
import { cn } from "@/libs/cn";
import { princessOrnaments } from "./PrincessOrnaments.constants";
import type { PrincessOrnamentsProps } from "./PrincessOrnaments.types";
import { princessOrnamentVariants } from "./PrincessOrnaments.variants";

export const PrincessOrnaments = ({
  kind,
  className,
}: PrincessOrnamentsProps) => {
  const ornament = princessOrnaments[kind];

  return (
    <Image
      src={ornament.src}
      alt=""
      width={ornament.width}
      height={ornament.height}
      className={cn(princessOrnamentVariants({ kind }), className)}
    />
  );
};
