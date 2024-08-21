import React from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface DialogProps {
  trigger?: React.ReactNode;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export function Dialog({
  trigger,
  title,
  description,
  children,
  className,
  isOpen,
  onOpenChange,
}: DialogProps) {
  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      {trigger}
      <ModalOverlay
        className={cn(
          "fixed inset-0 z-50 bg-black/80",
          "entering:animate-in entering:fade-in-0",
          "exiting:animate-out exiting:fade-out-0",
        )}
      >
        <Modal
          className={cn(
            "fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%]",
            "w-full max-w-lg rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-lg",
            "entering:animate-in entering:fade-in-0 entering:zoom-in-95 entering:slide-in-from-left-1/2 entering:slide-in-from-top-[48%]",
            "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95 exiting:slide-out-to-left-1/2 exiting:slide-out-to-top-[48%]",
            className,
          )}
        >
          <AriaDialog className="outline-none">
            {title && (
              <Heading
                slot="title"
                className="text-lg font-semibold text-[hsl(var(--foreground))]"
              >
                {title}
              </Heading>
            )}
            {description && (
              <p className="mt-1.5 text-sm text-[hsl(var(--muted-foreground))]">
                {description}
              </p>
            )}
            <div className="mt-4">{children}</div>
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}

Dialog.displayName = "Dialog";
