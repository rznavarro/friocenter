import * as React from "react"
import { cn } from "cn"

type CardProps = React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  /** Franja superior de color de marca */
  accent?: "none" | "primary" | "accent" | "success" | "warning" | "muted"
}

const accentClass: Record<NonNullable<CardProps["accent"]>, string> = {
  none: "",
  primary: "before:bg-linear-to-r before:from-primary before:to-accent",
  accent: "before:bg-accent",
  success: "before:bg-success",
  warning: "before:bg-warning",
  muted: "before:bg-muted-foreground/40",
}

function Card({ className, size = "default", accent = "none", ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-accent={accent}
      className={cn(
        "group/card relative flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl border bg-card py-(--card-spacing) text-sm text-card-foreground shadow-frost [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 data-[size=sm]:[--card-spacing:--spacing(4)] data-[size=sm]:has-data-[slot=card-footer]:pb-0",
        accent !== "none" && "before:absolute before:inset-x-0 before:top-0 before:h-[3px]",
        accentClass[accent],
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-lg leading-tight font-semibold tracking-tight group-data-[size=sm]/card:text-sm group-data-[size=sm]/card:font-medium group-data-[size=sm]/card:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-3 border-t bg-muted/60 px-(--card-spacing) py-4",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
