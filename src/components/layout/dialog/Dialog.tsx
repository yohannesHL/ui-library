import type { ReactElement, ReactNode } from "react";
import { Children, Fragment, isValidElement } from "react";
import { Button } from "../../action/buttons/Button";
import type { ButtonProps } from "../../action/buttons/Button";
import { cn } from "../../../utils/cn";
import type { DialogTriggerProps as AriaDialogTriggerProps } from "react-aria-components";
import {
  Button as AriaButton,
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
  Text,
} from "react-aria-components";

export interface DialogAction {
  label: ReactNode;
  onPress?: () => void;
  color?: ButtonProps["color"];
  isDisabled?: boolean;
  /** Keep the dialog open after this action runs. Defaults to false. */
  closeOnPress?: boolean;
}

export interface DialogProps
  extends Pick<AriaDialogTriggerProps, "isOpen" | "defaultOpen" | "onOpenChange"> {
  /** The element that opens the dialog. Defaults to a standard Open button. */
  trigger?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Accessible name for children-only dialogs without a title. */
  "aria-label"?: string;
  /** Structured content for the dialog body. */
  content?: ReactNode;
  /** Structured footer actions. */
  actions?: DialogAction[];
  /** Use children directly, or the `Dialog.*` composition slots. */
  children?: ReactNode;
  isDismissable?: boolean;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
}

export interface DialogSlotProps {
  children?: ReactNode;
}

const DialogTriggerSlot = ({ children }: DialogSlotProps) => <>{children}</>;
const DialogTitleSlot = ({ children }: DialogSlotProps) => <>{children}</>;
const DialogDescriptionSlot = ({ children }: DialogSlotProps) => <>{children}</>;
const DialogContentSlot = ({ children }: DialogSlotProps) => <>{children}</>;
const DialogActionsSlot = ({ children }: DialogSlotProps) => <>{children}</>;

interface DialogSlots {
  trigger?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  actions?: ReactNode;
  body: ReactNode[];
}

function collectDialogSlots(children: ReactNode, slots: DialogSlots) {
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) {
      if (child != null && typeof child !== "boolean") slots.body.push(child);
      return;
    }

    if (child.type === Fragment) {
      const fragment = child as ReactElement<{ children?: ReactNode }>;
      collectDialogSlots(fragment.props.children, slots);
      return;
    }

    const slot = child as ReactElement<DialogSlotProps>;
    if (child.type === DialogTriggerSlot) slots.trigger = slot.props.children;
    else if (child.type === DialogTitleSlot) slots.title = slot.props.children;
    else if (child.type === DialogDescriptionSlot) slots.description = slot.props.children;
    else if (child.type === DialogContentSlot) slots.content = slot.props.children;
    else if (child.type === DialogActionsSlot) slots.actions = slot.props.children;
    else slots.body.push(child);
  });
}

function DialogRoot({
  trigger,
  title,
  description,
  "aria-label": ariaLabel,
  content,
  actions,
  children,
  isDismissable = true,
  className,
  overlayClassName,
  contentClassName,
  footerClassName,
  ...triggerProps
}: DialogProps) {
  const slots: DialogSlots = { body: [] };
  collectDialogSlots(children, slots);

  const conflicts = [
    [trigger, slots.trigger, "trigger"],
    [title, slots.title, "title"],
    [description, slots.description, "description"],
    [content, slots.content, "content"],
    [actions, slots.actions, "actions"],
  ] as const;
  const conflict = conflicts.find(([prop, slot]) => prop !== undefined && slot !== undefined);
  if (conflict) {
    throw new Error(
      "Dialog accepts the " + conflict[2] + " prop or its child slot, not both.",
    );
  }

  const resolvedTrigger = trigger ?? slots.trigger;
  const resolvedTitle = title ?? slots.title;
  const resolvedDescription = description ?? slots.description;
  const resolvedContent = content ?? slots.content;
  const resolvedActions = actions;
  const composedActions = slots.actions;
  const hasActions = Boolean(resolvedActions?.length || composedActions);
  if (resolvedTitle === undefined && !ariaLabel) {
    throw new Error("Dialog needs a `title` or `aria-label` for an accessible name.");
  }
  const body = (
    <>
      {resolvedContent}
      {slots.body}
    </>
  );

  return (
    <AriaDialogTrigger {...triggerProps}>
      {resolvedTrigger ?? <Button color="secondary">Open dialog</Button>}
      <ModalOverlay
        isDismissable={isDismissable}
        className={({ isEntering, isExiting }) =>
          cn(
            "fixed inset-0 z-50 flex min-h-full items-center justify-center overflow-y-auto bg-black/50 p-4",
            isEntering && "duration-200 ease-out animate-in fade-in",
            isExiting && "duration-150 ease-in animate-out fade-out",
            overlayClassName,
          )
        }
      >
        <Modal className="w-full max-w-lg outline-hidden">
          <AriaDialog
            aria-label={ariaLabel}
            className={cn(
              "grid gap-5 rounded-xl bg-primary p-6 text-primary shadow-xl ring-1 ring-secondary_alt outline-hidden",
              className,
            )}
          >
            {(resolvedTitle !== undefined || resolvedDescription !== undefined) && (
              <header className="grid gap-1.5">
                {resolvedTitle !== undefined && (
                  <Heading slot="title" className="text-lg font-semibold">
                    {resolvedTitle}
                  </Heading>
                )}
                {resolvedDescription !== undefined && (
                  <Text slot="description" className="text-sm text-tertiary">
                    {resolvedDescription}
                  </Text>
                )}
              </header>
            )}

            {(resolvedContent !== undefined || slots.body.length > 0) && (
              <div className={cn("text-sm", contentClassName)}>{body}</div>
            )}

            {resolvedActions && resolvedActions.length > 0 && (
              <footer className={cn("flex flex-wrap justify-end gap-2", footerClassName)}>
                {resolvedActions.map((action, index) => (
                  <Button
                    key={index}
                    slot={action.closeOnPress === false ? undefined : "close"}
                    color={action.color ?? (index === 0 ? "secondary" : "primary")}
                    isDisabled={action.isDisabled}
                    onClick={action.onPress}
                  >
                    {action.label}
                  </Button>
                ))}
              </footer>
            )}

            {composedActions !== undefined && (
              <footer className={cn("flex flex-wrap justify-end gap-2", footerClassName)}>
                {composedActions}
              </footer>
            )}

            {!hasActions && (
              <AriaButton slot="close" aria-label="Close dialog" className="sr-only">
                Close
              </AriaButton>
            )}
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </AriaDialogTrigger>
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTriggerSlot,
  Title: DialogTitleSlot,
  Description: DialogDescriptionSlot,
  Content: DialogContentSlot,
  Actions: DialogActionsSlot,
});
