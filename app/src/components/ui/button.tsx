import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding font-semibold tracking-[-0.005em] whitespace-nowrap transition-[background,box-shadow,color,transform,border-color] duration-200 outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/35 focus-visible:ring-offset-1 focus-visible:ring-offset-background active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-linear-to-b from-primary to-primary-strong text-primary-foreground shadow-[0_1px_0_rgb(255_255_255/0.18)_inset,0_8px_20px_-10px_var(--primary)] hover:from-primary-strong hover:to-primary-strong hover:shadow-[0_1px_0_rgb(255_255_255/0.18)_inset,0_12px_26px_-10px_var(--primary)]",
        accent:
          "bg-accent text-accent-foreground shadow-[0_8px_20px_-12px_var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_10%)]",
        outline:
          "border-border bg-card text-foreground shadow-xs hover:border-primary/40 hover:bg-secondary hover:text-secondary-foreground aria-expanded:bg-secondary",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklab,var(--secondary),var(--primary)_12%)] aria-expanded:bg-secondary",
        ghost:
          "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground aria-expanded:bg-secondary",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive hover:text-white focus-visible:ring-destructive/25",
        success:
          "bg-success text-success-foreground shadow-[0_8px_20px_-12px_var(--success)] hover:bg-[color-mix(in_oklab,var(--success),black_12%)]",
        link: "h-auto! px-0! text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-2 px-4 text-sm has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        sm: "h-8 gap-1.5 rounded-md px-3 text-[0.8rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 rounded-xl px-6 text-base [&_svg:not([class*='size-'])]:size-5",
        icon: "size-10",
        "icon-sm": "size-8 rounded-md",
        "icon-lg": "size-12 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
