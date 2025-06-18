import React, { type ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "content"> {
  /** Optional structured card content. Children remain available for full control. */
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Main content rendered in the card body. */
  content?: ReactNode;
  /** Header actions such as a menu or a button. */
  actions?: ReactNode;
  /** Optional content rendered below the card body. */
  footer?: ReactNode;
  /** Media rendered above the header. */
  media?: ReactNode;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
}

export function Card({
  className,
  eyebrow,
  title,
  description,
  content,
  actions,
  footer,
  media,
  headerClassName,
  contentClassName,
  footerClassName,
  children,
  ...props
}: CardProps) {
  const hasStructuredHeader =
    eyebrow !== undefined ||
    title !== undefined ||
    description !== undefined ||
    actions !== undefined;
  const hasStructuredContent =
    hasStructuredHeader ||
    content !== undefined ||
    footer !== undefined ||
    media !== undefined;

  return (
    <div
      className={cn(
        "rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm",
        className,
      )}
      {...props}
    >
      {hasStructuredContent ? (
        <>
          {media !== undefined && <div data-card-media>{media}</div>}

          {hasStructuredHeader && (
            <header
              className={cn(
                "flex items-start justify-between gap-4 p-6",
                headerClassName,
              )}
            >
              <div className="grid gap-1.5">
                {eyebrow !== undefined && (
                  <div className="text-sm text-[hsl(var(--muted-foreground))]">
                    {eyebrow}
                  </div>
                )}
                {title !== undefined && <CardTitle>{title}</CardTitle>}
                {description !== undefined && (
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">
                    {description}
                  </p>
                )}
              </div>
              {actions !== undefined && (
                <div className="flex shrink-0 items-center gap-2">{actions}</div>
              )}
            </header>
          )}

          {(content !== undefined || children !== undefined) && (
            <div
              className={cn(
                "p-6",
                hasStructuredHeader && "pt-0",
                contentClassName,
              )}
            >
              {content}
              {children}
            </div>
          )}

          {footer !== undefined && (
            <footer
              className={cn("flex items-center p-6 pt-0", footerClassName)}
            >
              {footer}
            </footer>
          )}
        </>
      ) : (
        children
      )}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-none tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}

Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardTitle.displayName = "CardTitle";
CardContent.displayName = "CardContent";
CardFooter.displayName = "CardFooter";

export namespace Card {
  export const Header = CardHeader;
  export const Title = CardTitle;
  export const Content = CardContent;
  export const Footer = CardFooter;
}
