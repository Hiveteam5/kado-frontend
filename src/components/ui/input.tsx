import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-[58px] w-full min-w-0 rounded-2xl border-[1.5px] border-blush bg-white px-4 py-2 text-base text-cocoa transition-colors outline-none placeholder:text-soft/60 focus-visible:ring-[3px] focus-visible:ring-ribbon focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-red-800 aria-invalid:ring-2 aria-invalid:ring-red-800/20 lg:h-16",
        className
      )}
      {...props}
    />
  )
}

export { Input }
