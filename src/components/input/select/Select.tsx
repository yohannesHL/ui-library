import { Avatar } from "@/components/display/avatar/Avatar";
import { HintText } from "@/components/input/text-field/HintText";
import { Label } from "@/components/input/text-field/label";
import { cx } from "@/utils/cx";
import { isReactComponent } from "@/utils/is-react-component";
import { ChevronDown } from "@untitledui/icons";
import type { FC, ReactElement, ReactNode, Ref, RefAttributes } from "react";
import { Children, Fragment, isValidElement } from "react";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import {
  Button as AriaButton,
  ListBox as AriaListBox,
  Select as AriaSelect,
  SelectValue as AriaSelectValue,
} from "react-aria-components";
import { ComboBox } from "./Combobox";
import { Popover } from "@/components/utilities/popover";
import { SelectItem, type SelectItemProps } from "./SelectItem";
import {
  type CommonProps,
  SelectContext,
  type SelectItemType,
  sizes,
} from "./SelectShared";

export {
  SelectContext,
  sizes,
  type CommonProps,
  type SelectItemType,
} from "./SelectShared";

export interface SelectProps
  extends
    Omit<AriaSelectProps<SelectItemType>, "children" | "items">,
    RefAttributes<HTMLDivElement>,
    CommonProps {
  /** Data-driven options. Each option's `id` is its collection key. */
  options?: SelectItemType[];
  /** @deprecated Use `options`. */
  items?: SelectItemType[];
  popoverClassName?: string;
  icon?: FC | ReactNode;
  /**
   * A renderer for `options`, or `<Select.Option>` children when `options` is omitted.
   * With `options` and no renderer, each option is rendered automatically.
   */
  children?: ReactNode | ((item: SelectItemType) => ReactNode);
}

type SelectOptionElement = ReactElement<SelectItemProps>;

function collectOptions(
  children: ReactNode,
  options: Array<{ item: SelectItemType; props: SelectItemProps }>,
) {
  Children.forEach(children, (child) => {
    if (child == null || typeof child === "boolean") return;

    if (isValidElement(child) && child.type === Fragment) {
      const fragment = child as ReactElement<{ children?: ReactNode }>;
      collectOptions(fragment.props.children, options);
      return;
    }

    if (!isValidElement(child) || child.type !== SelectItem) {
      throw new Error(
        "Select children must be Select.Option elements. Use `options` for data-driven options.",
      );
    }

    const option = child as SelectOptionElement;
    const props = option.props;
    const label =
      props.label ?? (typeof props.children === "string" ? props.children : undefined);

    options.push({
      props,
      item: {
        id: props.id,
        label,
        avatarUrl: props.avatarUrl,
        isDisabled: props.isDisabled,
        supportingText: props.supportingText,
        icon: props.icon,
      },
    });
  });
}

interface SelectValueProps {
  isOpen: boolean;
  size: "sm" | "md" | "lg";
  isFocused: boolean;
  isDisabled: boolean;
  placeholder?: string;
  ref?: Ref<HTMLButtonElement>;
  icon?: FC | ReactNode;
}

const SelectValue = ({
  isOpen,
  isFocused,
  isDisabled,
  size,
  placeholder,
  icon,
  ref,
}: SelectValueProps) => {
  return (
    <AriaButton
      ref={ref}
      className={cx(
        "relative flex w-full cursor-pointer items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition duration-100 ease-linear ring-inset",
        (isFocused || isOpen) && "ring-2 ring-brand",
        isDisabled && "cursor-not-allowed opacity-50",
      )}
    >
      <AriaSelectValue<SelectItemType>
        className={(state) =>
          cx(
            "flex h-max w-full items-center justify-start truncate text-left align-middle",

            sizes[size].root,

            // With icon
            (state.selectedItems[0]?.icon || icon) && sizes[size].withIcon,

            // Icon styles
            "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary",
          )
        }
      >
        {(state) => {
          const selectedItem = state.selectedItems[0];
          const Icon = selectedItem?.icon || icon;

          return (
            <>
              {selectedItem?.avatarUrl ? (
                <Avatar
                  size="xs"
                  src={selectedItem.avatarUrl}
                  alt={selectedItem.label}
                  className={cx(size === "sm" && "size-5")}
                />
              ) : isReactComponent(Icon) ? (
                <Icon data-icon aria-hidden="true" />
              ) : isValidElement(Icon) ? (
                Icon
              ) : null}

              {selectedItem ? (
                <section
                  className={cx(
                    "flex w-full truncate",
                    sizes[size].textContainer,
                  )}
                >
                  <p
                    className={cx(
                      "truncate font-medium text-primary",
                      sizes[size].text,
                    )}
                  >
                    {selectedItem?.label}
                  </p>
                  {selectedItem?.supportingText && (
                    <p className={cx("text-tertiary", sizes[size].text)}>
                      {selectedItem?.supportingText}
                    </p>
                  )}
                </section>
              ) : (
                <p className={cx("text-placeholder", sizes[size].text)}>
                  {placeholder}
                </p>
              )}

              <ChevronDown
                aria-hidden="true"
                className={cx(
                  "ml-auto shrink-0 text-fg-quaternary",
                  size === "lg" ? "size-5" : "size-4 stroke-[2.25px]",
                )}
              />
            </>
          );
        }}
      </AriaSelectValue>
    </AriaButton>
  );
};

const Select = ({
  placeholder = "Select",
  icon,
  size = "md",
  children,
  options,
  items,
  label,
  hint,
  tooltip,
  hideRequiredIndicator,
  className,
  ...rest
}: SelectProps) => {
  if (options !== undefined && items !== undefined) {
    throw new Error("Select accepts `options` or the deprecated `items` prop, not both.");
  }

  const dataOptions = options ?? items;
  const hasDataOptions = dataOptions !== undefined;
  const optionElements: Array<{ item: SelectItemType; props: SelectItemProps }> = [];
  const itemRenderer = typeof children === "function" ? children : undefined;

  if (!hasDataOptions && itemRenderer) {
    throw new Error("Select render-function children require the `options` prop.");
  }

  if (hasDataOptions && children != null && !itemRenderer) {
    throw new Error(
      "Select accepts either `options` with an optional render function, or Select.Option children.",
    );
  }

  if (!hasDataOptions) {
    collectOptions(typeof children === "function" ? undefined : children, optionElements);
  }

  const collectionItems = dataOptions ?? optionElements.map(({ item }) => item);
  const optionPropsById = new Map(
    optionElements.map(({ item, props }) => [item.id, props] as const),
  );
  const renderItem = itemRenderer
    ? itemRenderer
    : hasDataOptions
      ? (item: SelectItemType) => <SelectItem {...item} />
      : (item: SelectItemType) => {
          const optionProps = optionPropsById.get(item.id);
          return optionProps ? <SelectItem {...optionProps} /> : null;
        };

  return (
    <SelectContext.Provider value={{ size }}>
      <AriaSelect
        {...rest}
        className={(state) =>
          cx(
            "flex flex-col gap-1.5",
            typeof className === "function" ? className(state) : className,
          )
        }
      >
        {(state) => (
          <>
            {label && (
              <Label
                isRequired={hideRequiredIndicator ? false : state.isRequired}
                tooltip={tooltip}
              >
                {label}
              </Label>
            )}

            <SelectValue {...state} {...{ size, placeholder }} icon={icon} />

            <Popover size={size} className={rest.popoverClassName}>
              <AriaListBox items={collectionItems} className="size-full outline-hidden">
                {renderItem}
              </AriaListBox>
            </Popover>

            {hint && (
              <HintText
                isInvalid={state.isInvalid}
                className={cx(size === "sm" && "text-xs")}
              >
                {hint}
              </HintText>
            )}
          </>
        )}
      </AriaSelect>
    </SelectContext.Provider>
  );
};

const _Select = Select as typeof Select & {
  ComboBox: typeof ComboBox;
  Item: typeof SelectItem;
  Option: typeof SelectItem;
};
_Select.ComboBox = ComboBox;
_Select.Item = SelectItem;
_Select.Option = SelectItem;

export { _Select as Select };
