import * as React from "react";

import { cn } from "@/lib/utils";

function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "block text-sm font-bold text-ribbon select-none lg:text-base",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
