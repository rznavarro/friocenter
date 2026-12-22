import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border px-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:ring-4 focus-visible:ring-ring/30 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border bg-card text-foreground",
        destructive: "border-destructive/20 bg-destructive/10 text-destructive",
        /* Estados de solicitud */
        nueva:
          "border-accent/40 bg-accent/15 text-[color-mix(in_oklab,var(--accent),var(--foreground)_55%)] before:size-1.5 before:rounded-full before:bg-accent before:content-['']",
        contactada:
          "border-primary/25 bg-primary/10 text-primary before:size-1.5 before:rounded-full before:bg-primary before:content-['']",
        cotizada:
          "border-success/25 bg-success/10 text-success before:size-1.5 before:rounded-full before:bg-success before:content-['']",
        descartada:
          "border-border bg-muted text-muted-foreground line-through decoration-muted-foreground/50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
