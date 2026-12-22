import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 px-3.5 py-3 leading-relaxed w-full min-w-0 rounded-lg border border-input bg-muted/60 text-base text-foreground shadow-[inset_0_1px_1px_rgb(11_27_43/0.04)] transition-[background,border-color,box-shadow] duration-200 outline-none placeholder:text-muted-foreground/80 hover:border-primary/35 focus-visible:border-primary focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-ring/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:bg-destructive/5 aria-invalid:ring-4 aria-invalid:ring-destructive/15 md:text-[0.95rem]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
