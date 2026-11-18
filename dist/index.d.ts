import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React$1 from 'react';
import React__default, { DetailedHTMLProps, ButtonHTMLAttributes, ReactNode, FC, AnchorHTMLAttributes, RefAttributes, PropsWithChildren, ImgHTMLAttributes, HTMLAttributes, SVGProps, Ref, ComponentPropsWithoutRef, ComponentType, SelectHTMLAttributes, MouseEventHandler, ComponentPropsWithRef } from 'react';
import * as react_aria_components from 'react-aria-components';
import { ButtonProps as ButtonProps$2, LinkProps as LinkProps$2, ToggleButtonProps, ToggleButtonGroupProps, TagGroupProps as TagGroupProps$1, TagListProps, TagProps as TagProps$1, CheckboxProps as CheckboxProps$1, Form, TextProps, TextFieldProps as TextFieldProps$1, InputProps as InputProps$1, LabelProps as LabelProps$1, RadioProps, RadioGroupProps as RadioGroupProps$1, SliderProps as SliderProps$1, ComboBoxProps as ComboBoxProps$1, ListBoxProps, ListBoxItemProps, SelectProps as SelectProps$1, Selection, Key, TextAreaProps as TextAreaProps$1, SwitchProps, DialogTriggerProps, MenuProps, MenuTrigger, SeparatorProps, MenuItemProps, PopoverProps as PopoverProps$1, TooltipTriggerComponentProps, TooltipProps as TooltipProps$1 } from 'react-aria-components';
import { FieldValues, FieldPath, UseControllerReturn, UseFormReturn, Control } from 'react-hook-form';
import { ListData } from 'react-stately';
import { Options } from 'qr-code-styling';
import { ReactCropProps } from 'react-image-crop';
import { ClassValue } from 'clsx';
import * as tailwind_merge from 'tailwind-merge';

declare const styles$3: {
    common: {
        root: string;
        icon: string;
    };
    sizes: {
        xs: {
            root: string;
            linkRoot: string;
        };
        sm: {
            root: string;
            linkRoot: string;
        };
        md: {
            root: string;
            linkRoot: string;
        };
        lg: {
            root: string;
            linkRoot: string;
        };
        xl: {
            root: string;
            linkRoot: string;
        };
    };
    colors: {
        primary: {
            root: string;
        };
        secondary: {
            root: string;
        };
        tertiary: {
            root: string;
        };
        "link-color": {
            root: string;
        };
        "link-gray": {
            root: string;
        };
        "primary-destructive": {
            root: string;
        };
        "secondary-destructive": {
            root: string;
        };
        "tertiary-destructive": {
            root: string;
        };
        "link-destructive": {
            root: string;
        };
    };
};
/**
 * Common props shared between button and anchor variants
 */
interface CommonProps$2 {
    /** Button text when a children composition is not needed. */
    label?: ReactNode;
    /** Disables the button and shows a disabled state */
    isDisabled?: boolean;
    /** Shows a loading spinner and disables the button */
    isLoading?: boolean;
    /** The size variant of the button */
    size?: keyof typeof styles$3.sizes;
    /** The color variant of the button */
    color?: keyof typeof styles$3.colors;
    /** Icon component or element to show before the text */
    iconLeading?: FC<{
        className?: string;
    }> | ReactNode;
    /** Icon component or element to show after the text */
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    /** Removes horizontal padding from the text content */
    noTextPadding?: boolean;
    /** When true, keeps the text visible during loading state */
    showTextWhileLoading?: boolean;
}
/**
 * Props for the button variant (non-link)
 */
interface ButtonProps$1 extends CommonProps$2, DetailedHTMLProps<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "slot">, HTMLButtonElement> {
    /** Slot name for react-aria component */
    slot?: ButtonProps$2["slot"];
}
/**
 * Props for the link variant (anchor tag)
 */
interface LinkProps$1 extends CommonProps$2, DetailedHTMLProps<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color">, HTMLAnchorElement> {
    /** Options for the configured client side router. */
    routerOptions?: LinkProps$2["routerOptions"];
}
/** Union type of button and link props */
type Props$m = ButtonProps$1 | LinkProps$1;
declare const Button: ({ size, color, children, label, className, noTextPadding, iconLeading: IconLeading, iconTrailing: IconTrailing, isDisabled: disabled, isLoading: loading, showTextWhileLoading, ...otherProps }: Props$m) => react_jsx_runtime.JSX.Element;

declare const styles$2: {
    common: {
        root: string;
        icon: string;
    };
    sizes: {
        md: {
            root: string;
            icon: string;
        };
        lg: {
            root: string;
            icon: string;
        };
    };
    colors: {
        gray: {
            root: string;
            icon: string;
        };
        black: {
            root: string;
            icon: string;
        };
        facebook: {
            root: string;
            icon: string;
        };
        dribble: {
            root: string;
            icon: string;
        };
    };
};
interface CommonProps$1 {
    social: "google" | "facebook" | "apple" | "twitter" | "figma" | "dribble";
    disabled?: boolean;
    theme?: "brand" | "color" | "gray";
    size?: keyof typeof styles$2.sizes;
}
interface ButtonProps extends CommonProps$1, DetailedHTMLProps<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "slot">, HTMLButtonElement> {
    slot?: ButtonProps$2["slot"];
}
interface LinkProps extends CommonProps$1, DetailedHTMLProps<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color">, HTMLAnchorElement> {
    /** Options for the configured client side router. */
    routerOptions?: LinkProps$2["routerOptions"];
}
type SocialButtonProps = ButtonProps | LinkProps;
declare const SocialButton: ({ size, theme, social, className, children, disabled, ...otherProps }: SocialButtonProps) => react_jsx_runtime.JSX.Element;

interface CloseButtonProps extends ButtonProps$2 {
    theme?: "light" | "dark";
    size?: "xs" | "sm" | "md" | "lg";
    label?: string;
}
declare const CloseButton: ({ label, className, size, theme, ...otherProps }: CloseButtonProps) => react_jsx_runtime.JSX.Element;

declare const styles$1: {
    common: {
        root: string;
        icon: string;
    };
    sizes: {
        sm: {
            root: string;
            icon: string;
        };
        md: {
            root: string;
            icon: string;
        };
        lg: {
            root: string;
            icon: string;
        };
    };
};
type ButtonSize = keyof typeof styles$1.sizes;
interface ButtonGroupItemProps extends ToggleButtonProps, RefAttributes<HTMLButtonElement> {
    label?: ReactNode;
    iconLeading?: FC<{
        className?: string;
    }> | ReactNode;
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    onClick?: () => void;
    className?: string;
}
declare const ButtonGroupItem: ({ iconLeading: IconLeading, iconTrailing: IconTrailing, children, label, className, ...otherProps }: PropsWithChildren<ButtonGroupItemProps>) => react_jsx_runtime.JSX.Element;
interface ButtonGroupOption {
    id: string;
    label: ReactNode;
    iconLeading?: FC<{
        className?: string;
    }> | ReactNode;
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    isDisabled?: boolean;
}
interface ButtonGroupProps extends Omit<ToggleButtonGroupProps, "orientation" | "children">, RefAttributes<HTMLDivElement> {
    size?: ButtonSize;
    className?: string;
    /** Data-driven buttons. Omit this to compose `ButtonGroupItem` children. */
    items?: ButtonGroupOption[];
    children?: ReactNode | ((item: ButtonGroupOption) => ReactNode);
}
declare const ButtonGroup: ({ children, items, size, className, ...otherProps }: ButtonGroupProps) => react_jsx_runtime.JSX.Element;

interface AvatarProps {
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
    className?: string;
    /**
     * The class name for the main child of the avatar.
     */
    contentClassName?: string;
    src?: string | null;
    alt?: string;
    /**
     * Display an inner contrast border around the avatar image.
     */
    contrastBorder?: boolean;
    /**
     * Whether the avatar should be rounded.
     * @default true
     */
    rounded?: boolean;
    /**
     * Display an outer border around the avatar.
     */
    border?: boolean;
    /**
     * Display a badge (i.e. company logo).
     */
    badge?: ReactNode;
    /**
     * Display a status indicator.
     */
    status?: "online" | "offline";
    /**
     * Display a verified tick icon.
     *
     * @default false
     */
    verified?: boolean;
    /**
     * Display a count badge.
     */
    count?: number;
    /**
     * The initials of the user to display if no image is available.
     */
    initials?: string;
    /**
     * An icon to display if no image is available.
     */
    placeholderIcon?: FC<{
        className?: string;
    }>;
    /**
     * A placeholder to display if no image is available.
     */
    placeholder?: ReactNode;
    /**
     * Whether the avatar should show a focus ring when the parent group is in focus.
     * For example, when the avatar is wrapped inside a link.
     *
     * @default false
     */
    focusable?: boolean;
}

interface AvatarLabelGroupProps extends AvatarProps {
    size: "sm" | "md" | "lg";
    rounded?: boolean;
    title: string | ReactNode;
    subtitle: string | ReactNode;
    avatarClassName?: string;
}
declare const AvatarLabelGroup: ({ title, subtitle, className, rounded, avatarClassName, ...props }: AvatarLabelGroupProps) => react_jsx_runtime.JSX.Element;

declare const TagAvatar: ({ src, alt, contrastBorder, className, }: ImgHTMLAttributes<HTMLImageElement> & {
    contrastBorder?: boolean;
}) => react_jsx_runtime.JSX.Element;
interface TagItem {
    id: string;
    label: string;
    count?: number;
    avatarSrc?: string;
    avatarContrastBorder?: boolean;
    dot?: boolean;
    dotClassName?: string;
    isDisabled?: boolean;
    onClose?: (id: string) => void;
}
interface TagGroupProps extends Omit<TagGroupProps$1, "children">, RefAttributes<HTMLDivElement> {
    label: string;
    size?: "sm" | "md" | "lg";
    /** Data-driven tags. Omit this to compose a `TagList` and `Tag` children. */
    items?: TagItem[];
    children?: ReactNode | ((item: TagItem) => ReactNode);
}
declare const TagGroup: ({ label, selectionMode, size, items, children, ...otherProps }: TagGroupProps) => react_jsx_runtime.JSX.Element;
declare const TagList: <T extends object>({ className, ...otherProps }: TagListProps<T>) => react_jsx_runtime.JSX.Element;
interface TagProps extends TagProps$1, RefAttributes<object>, Omit<TagItem, "id" | "label"> {
    /** Tag content in the prop-driven form. */
    label?: ReactNode;
}
declare const Tag: ({ id, avatarSrc, avatarContrastBorder, dot, dotClassName, isDisabled, count, className, label, children, onClose, }: PropsWithChildren<TagProps>) => react_jsx_runtime.JSX.Element;

interface IllustrationProps$1 extends HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg";
    svgClassName?: string;
    childrenClassName?: string;
}

declare const illustrations: {
    box: ({ size, ...otherProps }: IllustrationProps$1) => react_jsx_runtime.JSX.Element;
    cloud: ({ size, ...otherProps }: IllustrationProps$1) => react_jsx_runtime.JSX.Element;
    documents: ({ size, ...otherProps }: IllustrationProps$1) => react_jsx_runtime.JSX.Element;
    "credit-card": ({ size, ...otherProps }: IllustrationProps$1) => react_jsx_runtime.JSX.Element;
};
type IllustrationName = keyof typeof illustrations;
interface IllustrationProps extends IllustrationProps$1 {
    /** Name of the illustration to render. */
    name: IllustrationName;
}
declare const Illustration: ({ name, ...props }: IllustrationProps) => react_jsx_runtime.JSX.Element;

interface IPhoneMockupProps extends SVGProps<SVGSVGElement> {
    /**
     * The image to display on the phone.
     */
    image: string;
    /**
     * The dark mode image to display in dark mode.
     * If not provided, the light mode image will be used in dark mode.
     */
    imageDark?: string;
    /**
     * The theme of the phone.
     * @default "light"
     */
    theme?: "light" | "dark";
}
declare const IPhoneMockup: ({ image, imageDark, theme, className, ...svgProps }: IPhoneMockupProps) => react_jsx_runtime.JSX.Element;

declare const GridCheck: (props: Omit<SVGProps<SVGSVGElement>, "size"> & {
    size?: "sm" | "md";
}) => react_jsx_runtime.JSX.Element;

declare const _NORMAL_TYPES: readonly ["transparent", "transparent-gradient", "brand-dark", "brand-light", "gray-dark", "gray-light"];
declare const STRIP_TYPES: readonly ["transparent-strip", "gray-strip", "gradient-strip", "salmon-strip"];
declare const VERTICAL_STRIP_TYPES: readonly ["gray-strip-vertical", "gradient-strip-vertical", "salmon-strip-vertical"];
type CreditCardType = (typeof _NORMAL_TYPES)[number] | (typeof STRIP_TYPES)[number] | (typeof VERTICAL_STRIP_TYPES)[number];
interface CreditCardProps {
    company?: string;
    cardNumber?: string;
    cardHolder?: string;
    cardExpiration?: string;
    type?: CreditCardType;
    className?: string;
    width?: number;
}
declare const CreditCard: ({ company, cardNumber, cardHolder, cardExpiration, type, className, width, }: CreditCardProps) => react_jsx_runtime.JSX.Element;

/**
 * Rounded play icon with blurred background and a filled triangle in the middle.
 */
declare const PlayButtonIcon: (props: HTMLAttributes<HTMLDivElement>) => react_jsx_runtime.JSX.Element;

interface CheckboxBaseProps {
    size?: "sm" | "md";
    className?: string;
    isFocusVisible?: boolean;
    isSelected?: boolean;
    isDisabled?: boolean;
    isIndeterminate?: boolean;
}
declare const CheckboxBase: {
    ({ className, isSelected, isDisabled, isIndeterminate, size, isFocusVisible, }: CheckboxBaseProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};
interface CheckboxProps extends CheckboxProps$1 {
    ref?: Ref<HTMLLabelElement>;
    size?: "sm" | "md";
    label?: ReactNode;
    hint?: ReactNode;
}
declare const Checkbox: {
    ({ label, hint, size, className, ...ariaCheckboxProps }: CheckboxProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface FileTriggerProps {
    /**
     * Specifies what mime type of files are allowed.
     */
    acceptedFileTypes?: Array<string>;
    /**
     * Whether multiple files can be selected.
     */
    allowsMultiple?: boolean;
    /**
     * Specifies the use of a media capture mechanism to capture the media on the spot.
     */
    defaultCamera?: "user" | "environment";
    /**
     * Handler when a user selects a file.
     */
    onSelect?: (files: FileList | null) => void;
    /**
     * The children of the component.
     */
    children?: ReactNode;
    /** Button label for the built-in trigger. Omit to provide a custom child trigger. */
    label?: ReactNode;
    /**
     * Enables the selection of directories instead of individual files.
     */
    acceptDirectory?: boolean;
}
/**
 * A FileTrigger allows a user to access the file system with any pressable React Aria or React Spectrum component, or custom components built with usePress.
 */
declare const FileTrigger: (props: FileTriggerProps) => react_jsx_runtime.JSX.Element;

interface HookFormFieldConfig<TFieldValues extends FieldValues = FieldValues> {
    name: FieldPath<TFieldValues>;
    render: (control: UseControllerReturn<TFieldValues, FieldPath<TFieldValues>>) => ReactNode;
}
interface HookFormProps<TFieldValues extends FieldValues = FieldValues> extends Omit<ComponentPropsWithoutRef<typeof Form>, "children"> {
    form: UseFormReturn<TFieldValues>;
    /** Repeated fields for a prop-driven form. Omit this to compose form children. */
    fields?: HookFormFieldConfig<TFieldValues>[];
    children?: ReactNode;
}
interface FormFieldProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    name: TName;
    control: Control<TFieldValues>;
    children?: ReactNode | ((control: UseControllerReturn<TFieldValues, TName>) => ReactNode);
    render?: (control: UseControllerReturn<TFieldValues, TName>) => ReactNode;
}
declare const HookForm: {
    <TFieldValues extends FieldValues = FieldValues>({ form, fields, children, ...props }: HookFormProps<TFieldValues>): react_jsx_runtime.JSX.Element;
    displayName: string;
};
declare const FormField: {
    <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ children, render, ...props }: FormFieldProps<TFieldValues, TName>): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface HintTextProps extends TextProps {
    /** Indicates that the hint text is an error message. */
    isInvalid?: boolean;
    ref?: Ref<HTMLElement>;
    size?: "sm" | "md";
    /** Hint message in the prop-driven form. */
    text?: ReactNode;
    children?: ReactNode;
}
declare const HintText: {
    ({ isInvalid, className, size, text, children, ...props }: HintTextProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface InputBaseProps extends Omit<InputProps$1, "size"> {
    /** Tooltip message on hover. */
    tooltip?: string;
    /** Whether the input is invalid. */
    isInvalid?: boolean;
    /** Whether the input is disabled. */
    isDisabled?: boolean;
    /** Whether the input is required. */
    isRequired?: boolean;
    /**
     * Input size.
     * @default "sm"
     */
    size?: "sm" | "md" | "lg";
    /** Placeholder text. */
    placeholder?: string;
    /** Class name for the icon. */
    iconClassName?: string;
    /** Class name for the input. */
    inputClassName?: string;
    /** Class name for the input wrapper. */
    wrapperClassName?: string;
    /** Class name for the tooltip. */
    tooltipClassName?: string;
    /** Keyboard shortcut to display. */
    shortcut?: string | boolean;
    ref?: Ref<HTMLInputElement>;
    groupRef?: Ref<HTMLDivElement>;
    /** Icon component to display on the left side of the input. */
    icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>;
}
interface TextFieldContextProps extends Partial<Pick<InputBaseProps, "size" | "wrapperClassName" | "inputClassName" | "iconClassName" | "tooltipClassName">> {
}
interface TextFieldProps extends TextFieldProps$1, TextFieldContextProps {
}
interface InputProps extends TextFieldProps$1, Pick<InputBaseProps, "ref" | "placeholder" | "icon" | "shortcut" | "tooltip" | "groupRef" | "size" | "wrapperClassName" | "inputClassName" | "iconClassName" | "tooltipClassName"> {
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide required indicator from label */
    hideRequiredIndicator?: boolean;
}
declare const Input: {
    ({ size, placeholder, icon: Icon, label, hint, shortcut, hideRequiredIndicator, className, ref, groupRef, tooltip, iconClassName, inputClassName, wrapperClassName, tooltipClassName, type, ...props }: InputProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface InputPrefixProps extends HTMLAttributes<HTMLDivElement> {
    /** The position of the prefix. */
    position?: "leading" | "trailing";
    /** Indicates that the prefix is disabled. */
    isDisabled?: boolean;
    /** Prefix text for the prop-driven form. */
    text?: ReactNode;
}
declare const InputPrefix: ({ children, text, ...props }: InputPrefixProps) => react_jsx_runtime.JSX.Element;
interface InputGroupProps extends TextFieldProps {
    /** A prefix text that is displayed in the same box as the input.*/
    prefix?: string;
    /** A leading addon that is displayed with visual separation from the input. */
    leadingAddon?: ReactNode;
    /** A trailing addon that is displayed with visual separation from the input. */
    trailingAddon?: ReactNode;
    /** The class name to apply to the input group. */
    className?: string;
    /** Input control for the prop-driven form. */
    input?: ReactNode;
    /** Custom composition, such as `<Input />` with a native select child. */
    children?: ReactNode;
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide the required indicator from the label. */
    hideRequiredIndicator?: boolean;
}
declare const InputGroup: {
    ({ size, prefix, leadingAddon, trailingAddon, label, hint, hideRequiredIndicator, input, children, ...props }: InputGroupProps): react_jsx_runtime.JSX.Element;
    Prefix: ({ children, text, ...props }: InputPrefixProps) => react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface LabelProps extends LabelProps$1 {
    /** Label content in the prop-driven form. */
    text?: ReactNode;
    children?: ReactNode;
    isInvalid?: boolean;
    isRequired?: boolean;
    tooltip?: string;
    tooltipDescription?: string;
    ref?: Ref<HTMLLabelElement>;
}
declare const Label: {
    ({ isInvalid, isRequired, tooltip, tooltipDescription, text, children, className, ...props }: LabelProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface RadioGroupContextType {
    size?: "sm" | "md";
}
interface RadioButtonBaseProps {
    size?: "sm" | "md";
    className?: string;
    isFocusVisible?: boolean;
    isSelected?: boolean;
    isDisabled?: boolean;
}
declare const RadioButtonBase: {
    ({ className, isFocusVisible, isSelected, isDisabled, size }: RadioButtonBaseProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};
interface RadioButtonProps extends RadioProps {
    size?: "sm" | "md";
    label?: ReactNode;
    hint?: ReactNode;
    ref?: Ref<HTMLLabelElement>;
}
declare const RadioButton: {
    ({ label, hint, className, size, ...ariaRadioProps }: RadioButtonProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};
interface RadioOption {
    value: string;
    label?: ReactNode;
    hint?: ReactNode;
    isDisabled?: boolean;
}
interface RadioGroupProps extends RadioGroupContextType, Omit<RadioGroupProps$1, "children"> {
    className?: string;
    /** Data-driven radio choices. Omit this to compose `RadioButton` children. */
    options?: RadioOption[];
    children?: ReactNode | ((option: RadioOption) => ReactNode);
}
declare const RadioGroup: ({ children, options, className, size, ...props }: RadioGroupProps) => react_jsx_runtime.JSX.Element;

declare const styles: {
    default: string;
    bottom: string;
    "top-floating": string;
};
interface SliderProps extends SliderProps$1 {
    labelPosition?: keyof typeof styles;
    labelFormatter?: (value: number) => string;
}
declare const Slider: ({ labelPosition, minValue, maxValue, labelFormatter, formatOptions, ...rest }: SliderProps) => react_jsx_runtime.JSX.Element;

type SelectItemType = {
    /** Unique identifier for the item. */
    id: string | number;
    /** The primary display text. */
    label?: string;
    /** Avatar image URL. */
    avatarUrl?: string;
    /** Whether the item is disabled. */
    isDisabled?: boolean;
    /** Secondary text displayed alongside the label. */
    supportingText?: string;
    /** Leading icon component or element. */
    icon?: FC | ReactNode;
};
interface CommonProps {
    /** Helper text displayed below the input. */
    hint?: string;
    /** Field label displayed above the input. */
    label?: string;
    /** Tooltip text for the help icon next to the label. */
    tooltip?: string;
    /**
     * The size of the component.
     * @default "md"
     */
    size?: "sm" | "md" | "lg";
    /** Placeholder text when no value is selected. */
    placeholder?: string;
    /** Whether to hide the required indicator from the label. */
    hideRequiredIndicator?: boolean;
}

interface ComboBoxProps extends Omit<ComboBoxProps$1<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement>, CommonProps {
    shortcut?: boolean;
    items?: SelectItemType[];
    popoverClassName?: string;
    shortcutClassName?: string;
    /** Leading icon component displayed before the input. */
    icon?: FC | ReactNode;
    children?: ListBoxProps<SelectItemType>["children"];
}
declare const ComboBox: ({ placeholder, shortcut, size, children, items, shortcutClassName, icon, hideRequiredIndicator, ...otherProps }: ComboBoxProps) => react_jsx_runtime.JSX.Element;

interface SelectItemProps extends Omit<ListBoxItemProps<SelectItemType>, "id">, SelectItemType {
    /** The selection indicator to be displayed on the item. */
    selectionIndicator?: "checkmark" | "checkbox" | "none";
    /** The alignment of the selection indicator. */
    selectionIndicatorAlign?: "left" | "right";
}
declare const SelectItem: ({ label, id, value, avatarUrl, supportingText, isDisabled, icon: Icon, className, children, selectionIndicator, selectionIndicatorAlign, ...props }: SelectItemProps) => react_jsx_runtime.JSX.Element;

interface SelectProps extends Omit<SelectProps$1<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement>, CommonProps {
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
declare const Select: ({ placeholder, icon, size, children, options, items, label, hint, tooltip, hideRequiredIndicator, className, ...rest }: SelectProps) => react_jsx_runtime.JSX.Element;
declare const _Select: typeof Select & {
    ComboBox: typeof ComboBox;
    Item: typeof SelectItem;
    Option: typeof SelectItem;
};

interface MultiSelectFooterProps {
    /**
     * The size of the footer buttons.
     * @default "sm"
     */
    size?: "sm" | "md" | "lg";
    /** Handler that is called when the reset button is clicked. */
    onReset?: () => void;
    /** Handler that is called when the select all button is clicked. */
    onSelectAll?: () => void;
    /** Additional class name. */
    className?: string;
}
declare const MultiSelectFooter: ({ size, onReset, onSelectAll, className, }: MultiSelectFooterProps) => react_jsx_runtime.JSX.Element;
interface MultiSelectEmptyStateProps {
    /**
     * The title to display.
     * @default "No results found"
     */
    title?: string;
    /**
     * The description to display.
     * @default "Please try a different search term."
     */
    description?: string;
    /** Handler that is called when the clear search button is clicked. */
    onClearSearch?: () => void;
    /** Additional class name. */
    className?: string;
}
declare const MultiSelectEmptyState: ({ title, description, onClearSearch, className, }: MultiSelectEmptyStateProps) => react_jsx_runtime.JSX.Element;
interface MultiSelectProps extends RefAttributes<HTMLDivElement>, CommonProps {
    /** The items to display in the listbox. */
    items?: SelectItemType[];
    /** The children to render for each item. */
    children?: ReactNode | ((item: SelectItemType) => ReactNode);
    /** The currently selected keys (controlled). */
    selectedKeys?: Selection;
    /** The initial selected keys (uncontrolled). */
    defaultSelectedKeys?: Selection;
    /** Handler that is called when the selection changes. */
    onSelectionChange?: (keys: Selection) => void;
    /** Whether the select is disabled. */
    isDisabled?: boolean;
    /** Whether the select is required. */
    isRequired?: boolean;
    /** Whether the select is in an invalid state. */
    isInvalid?: boolean;
    /** Additional class name for the popover. */
    popoverClassName?: string;
    /** Additional class name for the root element. */
    className?: string;
    /** Handler that is called when the reset button is clicked. */
    onReset?: () => void;
    /** Handler that is called when the select all button is clicked. */
    onSelectAll?: () => void;
    /**
     * Whether to show the footer with reset and select all buttons.
     * @default true
     */
    showFooter?: boolean;
    /**
     * Whether to show the search input in the popover.
     * @default true
     */
    showSearch?: boolean;
    /** The title to display when no items match the search. */
    emptyStateTitle?: string;
    /** The description to display when no items match the search. */
    emptyStateDescription?: string;
    /** Custom formatter for the selected count text in the trigger. */
    selectedCountFormatter?: (count: number) => ReactNode;
    /** Supporting text displayed next to the selected count in the trigger. */
    supportingText?: ReactNode;
}
declare const MultiSelectRoot: ({ items, children, size, selectedKeys, defaultSelectedKeys, onSelectionChange, isDisabled, isRequired, isInvalid, placeholder, label, hint, tooltip, hideRequiredIndicator, popoverClassName, className, onReset, onSelectAll, showFooter, showSearch, emptyStateTitle, emptyStateDescription, selectedCountFormatter, supportingText, }: MultiSelectProps) => react_jsx_runtime.JSX.Element;
declare const MultiSelect: typeof MultiSelectRoot & {
    Item: typeof SelectItem;
    Footer: typeof MultiSelectFooter;
    EmptyState: typeof MultiSelectEmptyState;
};

interface NativeSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
    label?: string;
    hint?: string;
    selectClassName?: string;
    size?: "sm" | "md" | "lg";
    /** Data-driven options. Omit this to compose native `<option>` children. */
    options?: {
        label: string;
        value: string;
        disabled?: boolean;
    }[];
}
declare const NativeSelect: ({ label, hint, options, children, className, selectClassName, size, ...props }: NativeSelectProps) => react_jsx_runtime.JSX.Element;

type IconComponentType = React.FunctionComponent<{
    className?: string;
    strokeWidth?: string | number;
}>;
type Sizes = "sm" | "md" | "lg";
type BadgeColors = "gray" | "brand" | "error" | "warning" | "success" | "slate" | "sky" | "blue" | "indigo" | "purple" | "pink" | "orange";
type FlagTypes = "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ-1" | "BQ-2" | "BQ" | "BR" | "BS" | "BT" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD-1" | "CD" | "CF" | "CH" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DS" | "DZ" | "earth" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB-2" | "GB" | "GD" | "GE" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GQ" | "GR" | "GT" | "GU" | "GW" | "GY" | "HK" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KP" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW";
type ExtractColorKeys<T> = T extends {
    styles: infer C;
} ? keyof C : never;
type ExtractBadgeKeys<T> = keyof T;
type BadgeTypeToColorMap<T> = {
    [K in ExtractBadgeKeys<T>]: ExtractColorKeys<T[K]>;
};
declare const badgeTypes: {
    readonly pillColor: "pill-color";
    readonly badgeColor: "color";
    readonly badgeModern: "modern";
};
type BadgeTypes = (typeof badgeTypes)[keyof typeof badgeTypes];

interface TagSelectProps extends Omit<ComboBoxProps$1<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement> {
    hint?: string;
    label?: string;
    tooltip?: string;
    size?: "sm" | "md" | "lg";
    placeholder?: string;
    shortcut?: boolean;
    items?: SelectItemType[];
    popoverClassName?: string;
    shortcutClassName?: string;
    selectedItems: ListData<SelectItemType>;
    icon?: IconComponentType | null;
    children?: ListBoxProps<SelectItemType>["children"];
    onItemCleared?: (key: Key) => void;
    onItemInserted?: (key: Key) => void;
    valueFormatter?: (item: SelectItemType) => string;
}
declare const TagSelectBase: ({ items, children, size, selectedItems, onItemCleared, onItemInserted, valueFormatter, shortcut, placeholder, icon, name: _name, className, ...props }: TagSelectProps) => react_jsx_runtime.JSX.Element;
declare const TagSelect: typeof TagSelectBase & {
    Item: typeof SelectItem;
};

interface TextAreaBaseProps extends TextAreaProps$1 {
    ref?: Ref<HTMLTextAreaElement>;
    size?: "sm" | "md";
}
declare const TextAreaBase: {
    ({ className, size, ...props }: TextAreaBaseProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};
interface TextAreaProps extends TextFieldProps$1 {
    /** Label text for the textarea */
    label?: string;
    /** Helper text displayed below the textarea */
    hint?: ReactNode;
    /** Tooltip message displayed after the label. */
    tooltip?: string;
    /** Textarea size. */
    size?: TextAreaBaseProps["size"];
    /** Class name for the textarea wrapper */
    textAreaClassName?: TextAreaBaseProps["className"];
    /** Ref for the textarea wrapper */
    ref?: Ref<HTMLDivElement>;
    /** Ref for the textarea */
    textAreaRef?: TextAreaBaseProps["ref"];
    /** Whether to hide required indicator from label. */
    hideRequiredIndicator?: boolean;
    /** Placeholder text. */
    placeholder?: string;
    /** Visible height of textarea in rows . */
    rows?: number;
    /** Visible width of textarea in columns. */
    cols?: number;
}
declare const TextArea: {
    ({ label, hint, tooltip, textAreaRef, hideRequiredIndicator, textAreaClassName, placeholder, className, rows, cols, size, ...props }: TextAreaProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface ToggleBaseProps {
    size?: "sm" | "md";
    slim?: boolean;
    className?: string;
    isHovered?: boolean;
    isFocusVisible?: boolean;
    isSelected?: boolean;
    isDisabled?: boolean;
}
declare const ToggleBase: ({ className, isHovered, isDisabled, isFocusVisible, isSelected, slim, size }: ToggleBaseProps) => react_jsx_runtime.JSX.Element;
interface ToggleProps extends SwitchProps {
    size?: "sm" | "md";
    label?: string;
    hint?: ReactNode;
    slim?: boolean;
}
declare const Toggle: ({ label, hint, className, size, slim, ...ariaSwitchProps }: ToggleProps) => react_jsx_runtime.JSX.Element;

interface CardProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, "title" | "content"> {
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
declare function CardHeader({ className, ...props }: React__default.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
declare namespace CardHeader {
    var displayName: string;
}
declare function CardTitle({ className, ...props }: React__default.HTMLAttributes<HTMLHeadingElement>): react_jsx_runtime.JSX.Element;
declare namespace CardTitle {
    var displayName: string;
}
declare function CardContent({ className, ...props }: React__default.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
declare namespace CardContent {
    var displayName: string;
}
declare function CardFooter({ className, ...props }: React__default.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
declare namespace CardFooter {
    var displayName: string;
}
declare function Card({ className, eyebrow, title, description, content, actions, footer, media, headerClassName, contentClassName, footerClassName, children, ...props }: CardProps): react_jsx_runtime.JSX.Element;
declare namespace Card {
    var displayName: string;
}
declare namespace Card {
    const Header: typeof CardHeader;
    const Title: typeof CardTitle;
    const Content: typeof CardContent;
    const Footer: typeof CardFooter;
}

interface DialogAction {
    label: ReactNode;
    onPress?: () => void;
    color?: ButtonProps$1["color"];
    isDisabled?: boolean;
    /** Keep the dialog open after this action runs. Defaults to false. */
    closeOnPress?: boolean;
}
interface DialogProps extends Pick<DialogTriggerProps, "isOpen" | "defaultOpen" | "onOpenChange"> {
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
interface DialogSlotProps {
    children?: ReactNode;
}
declare function DialogRoot({ trigger, title, description, "aria-label": ariaLabel, content, actions, children, isDismissable, className, overlayClassName, contentClassName, footerClassName, ...triggerProps }: DialogProps): react_jsx_runtime.JSX.Element;
declare const Dialog: typeof DialogRoot & {
    Trigger: ({ children }: DialogSlotProps) => react_jsx_runtime.JSX.Element;
    Title: ({ children }: DialogSlotProps) => react_jsx_runtime.JSX.Element;
    Description: ({ children }: DialogSlotProps) => react_jsx_runtime.JSX.Element;
    Content: ({ children }: DialogSlotProps) => react_jsx_runtime.JSX.Element;
    Actions: ({ children }: DialogSlotProps) => react_jsx_runtime.JSX.Element;
};

declare const SectionDivider: (props: HTMLAttributes<HTMLDivElement>) => react_jsx_runtime.JSX.Element;

declare const Wreath: (props: HTMLAttributes<HTMLOrSVGElement>) => react_jsx_runtime.JSX.Element;
interface RatingBadgeProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    subtitle?: string;
    rating?: number;
    theme?: "light" | "dark";
}
declare const RatingBadge: ({ title, subtitle, rating, theme, className, ...props }: RatingBadgeProps) => react_jsx_runtime.JSX.Element;

interface RatingStarProps extends SVGProps<SVGSVGElement> {
    /**
     * The progress of the star icon. It should be a number between 0 and 100.
     *
     * @default 100
     */
    progress?: number;
}
declare const RatingStar: ({ progress, ...props }: RatingStarProps) => react_jsx_runtime.JSX.Element;
/** @deprecated Use RatingStar. */
declare const StarIcon: ({ progress, ...props }: RatingStarProps) => react_jsx_runtime.JSX.Element;
interface RatingStarsProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * The rating to display.
     *
     * @default 5
     */
    rating?: number;
    /**
     * The number of stars to display.
     */
    stars?: number;
    /**
     * The class name of the star icon.
     */
    starClassName?: string;
}
declare const RatingStars: ({ rating, stars, starClassName, ...props }: RatingStarsProps) => react_jsx_runtime.JSX.Element;

type AppStoreBadgeVariant = "apple" | "google";
interface AppStoreBadgeProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** App marketplace displayed in the badge. */
    variant?: AppStoreBadgeVariant;
    /** Badge size. */
    size?: "md" | "lg";
}
/** A marketplace badge for the Apple App Store or Google Play. */
declare const AppStoreBadge: ({ variant, size, ...props }: AppStoreBadgeProps) => react_jsx_runtime.JSX.Element;

declare const withPillTypes: {
    "pill-color": {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    color: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    modern: {
        common: string;
        styles: {
            gray: {
                root: string;
                addon: string;
                addonButton: string;
            };
        };
    };
};
declare const withBadgeTypes: {
    "pill-color": {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    color: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    modern: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
        }>;
    };
};
type BadgeColor<T extends BadgeTypes> = BadgeTypeToColorMap<typeof withPillTypes>[T];
interface BadgeProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    color?: BadgeColor<T>;
    /** Badge text when using the prop-driven form. */
    label?: ReactNode;
    children?: ReactNode;
    className?: string;
}
declare const Badge: <T extends BadgeTypes>(props: BadgeProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeWithDotProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T];
    className?: string;
    label?: ReactNode;
    children?: ReactNode;
}
declare const BadgeWithDot: <T extends BadgeTypes>(props: BadgeWithDotProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeWithIconProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T];
    iconLeading?: IconComponentType;
    iconTrailing?: IconComponentType;
    label?: ReactNode;
    children?: ReactNode;
    className?: string;
}
declare const BadgeWithIcon: <T extends BadgeTypes>(props: BadgeWithIconProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeWithFlagProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    flag?: FlagTypes;
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    label?: ReactNode;
    children?: ReactNode;
}
declare const BadgeWithFlag: <T extends BadgeTypes>(props: BadgeWithFlagProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeWithImageProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    imgSrc: string;
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    label?: ReactNode;
    children?: ReactNode;
}
declare const BadgeWithImage: <T extends BadgeTypes>(props: BadgeWithImageProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeWithButtonProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    icon?: IconComponentType;
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    label?: ReactNode;
    children?: ReactNode;
    /**
     * The label for the button.
     */
    buttonLabel?: string;
    /**
     * The click event handler for the button.
     */
    onButtonClick?: MouseEventHandler<HTMLButtonElement>;
}
declare const BadgeWithButton: <T extends BadgeTypes>(props: BadgeWithButtonProps<T>) => react_jsx_runtime.JSX.Element;
interface BadgeIconProps<T extends BadgeTypes> {
    type?: T;
    size?: Sizes;
    icon: IconComponentType;
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    children?: ReactNode;
}
declare const BadgeIcon: <T extends BadgeTypes>(props: BadgeIconProps<T>) => react_jsx_runtime.JSX.Element;

type Size = "md" | "lg";
type Color = "brand" | "warning" | "error" | "gray" | "success";
type Theme$1 = "light" | "modern";
type Align = "leading" | "trailing";
interface BadgeGroupProps {
    /** Main badge text in the prop-driven form. */
    label?: ReactNode;
    children?: string | ReactNode;
    addonText: string;
    size?: Size;
    color: Color;
    theme?: Theme$1;
    /**
     * Alignment of the badge addon element.
     */
    align?: Align;
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    className?: string;
}
declare const BadgeGroup: ({ children, label, addonText, size, color, theme, align, className, iconTrailing: IconTrailing, }: BadgeGroupProps) => react_jsx_runtime.JSX.Element;

interface ProgressBarProps {
    value: number;
    min?: number;
    max?: number;
    size: "xxs" | "xs" | "sm" | "md" | "lg";
    label?: string;
    valueFormatter?: (value: number, valueInPercentage: number) => string | number;
}
declare const ProgressBarCircle: ({ value, min, max, size, label, valueFormatter }: ProgressBarProps) => react_jsx_runtime.JSX.Element;
declare const ProgressBarHalfCircle: ({ value, min, max, size, label, valueFormatter }: ProgressBarProps) => react_jsx_runtime.JSX.Element;

declare const DropdownAccountBreadcrumb: () => react_jsx_runtime.JSX.Element;

interface DropdownItemProps extends MenuItemProps {
    /** The label of the item to be displayed. */
    label?: string;
    /** An addon to be displayed on the right side of the item. */
    addon?: string;
    /** If true, the item will not have any styles. */
    unstyled?: boolean;
    /** An icon to be displayed on the left side of the item. */
    icon?: FC<{
        className?: string;
    }>;
    /** Avatar URL to be displayed on the left side of the item. */
    avatarUrl?: string;
    /** The selection indicator to be displayed on the item. */
    selectionIndicator?: "checkmark" | "checkbox" | "radio" | "toggle" | "none";
}
interface DropdownMenuItemData {
    id: string;
    label: string;
    addon?: string;
    icon?: FC<{
        className?: string;
    }>;
    avatarUrl?: string;
    isDisabled?: boolean;
    selectionIndicator?: "checkmark" | "checkbox" | "radio" | "toggle" | "none";
    unstyled?: boolean;
}
interface DropdownMenuProps extends Omit<MenuProps<DropdownMenuItemData>, "children" | "items"> {
    /** Data-driven menu rows. Omit this to compose menu children. */
    items?: DropdownMenuItemData[];
    /** Optional renderer for data-driven rows. */
    children?: ReactNode | ((item: DropdownMenuItemData) => ReactNode);
}
interface DropdownPopoverProps extends PopoverProps$1 {
}
declare const Dropdown: {
    Root: typeof MenuTrigger;
    Popover: (props: DropdownPopoverProps) => react_jsx_runtime.JSX.Element;
    Menu: ({ items, children, ...props }: DropdownMenuProps) => react_jsx_runtime.JSX.Element;
    Section: <T extends object>(props: react_aria_components.MenuSectionProps<T> & React.RefAttributes<HTMLElement>) => React$1.ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
    SectionHeader: (props: react_aria_components.HeaderProps & React.RefAttributes<HTMLElement>) => React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
    Item: ({ label, children, addon, icon: Icon, avatarUrl, unstyled, selectionIndicator, ...props }: DropdownItemProps) => react_jsx_runtime.JSX.Element;
    Separator: (props: SeparatorProps) => react_jsx_runtime.JSX.Element;
    DotsButton: (props: ButtonProps$2 & RefAttributes<HTMLButtonElement>) => react_jsx_runtime.JSX.Element;
};

interface ThemeColors {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    destructive: string;
    destructiveForeground: string;
    border: string;
    input: string;
    ring: string;
}
interface Theme {
    name: string;
    displayName: string;
    colors: {
        light: ThemeColors;
        dark: ThemeColors;
    };
    cssVars: {
        light: Record<string, string>;
        dark: Record<string, string>;
    };
}

/**
 * A visual style changes how components use design tokens. Themes remain
 * responsible for the color palette and color mode.
 */
interface UIStyle {
    displayName: string;
    /** CSS custom properties applied to the document root while this style is active. */
    cssVars: Record<string, string>;
}
declare const uiStyles: Record<string, UIStyle>;
declare const styleNames: string[];

/**
 * A density changes the shared spacing scale used by component recipes.
 * Typography sizes stay fixed so density changes affect layout rather than
 * making text harder to read.
 */
interface UIDensity {
    displayName: string;
    /** Base spacing value used by Tailwind spacing utilities and library CSS. */
    spacing: string;
}
declare const uiDensities: Record<string, UIDensity>;
declare const densityNames: string[];

type ColorMode$1 = "dark" | "light" | "system";
type ThemeProviderProps = {
    children: React__default.ReactNode;
    /** Theme identifier - must match a key in themes registry (e.g., 'default', 'neutral') */
    name?: string;
    /** Visual style identifier. Defaults to `default`. */
    style?: string;
    /** Additional application-defined visual styles. */
    styles?: Record<string, UIStyle>;
    /** Base spacing density. Defaults to `regular`. */
    density?: string;
    /** Additional application-defined spacing densities. */
    densities?: Record<string, UIDensity>;
    /** Color mode: 'light', 'dark', or 'system' */
    defaultColorMode?: ColorMode$1;
    /** Storage key for persisting color mode preference */
    storageKey?: string;
};
type ThemeProviderState = {
    /** Current theme configuration */
    theme: Theme;
    /** Current theme id */
    themeId: string;
    /** Set theme by id */
    setTheme: (themeId: string) => void;
    /** Current color mode setting */
    colorMode: ColorMode$1;
    /** Resolved color mode (never 'system', always 'light' or 'dark') */
    resolvedColorMode: "light" | "dark";
    /** Set color mode */
    setColorMode: (mode: ColorMode$1) => void;
    /** Available theme names */
    availableThemes: string[];
    /** Current visual style configuration */
    style: UIStyle;
    /** Current visual style id */
    styleId: string;
    /** Set visual style by id */
    setStyle: (styleId: string) => void;
    /** Available visual style names */
    availableStyles: string[];
    /** Current base density configuration */
    density: UIDensity;
    /** Current base density id */
    densityId: string;
    /** Set base density by id */
    setDensity: (densityId: string) => void;
    /** Available base density names */
    availableDensities: string[];
};
declare function ThemeProvider({ children, name, style: initialStyleId, styles: customStyles, density: initialDensityId, densities: customDensities, defaultColorMode, storageKey, }: ThemeProviderProps): react_jsx_runtime.JSX.Element;
declare function useTheme(): ThemeProviderState;

interface TooltipProps extends TooltipTriggerComponentProps, Omit<TooltipProps$1, "children"> {
    /**
     * The title of the tooltip.
     */
    title: ReactNode;
    /**
     * The description of the tooltip.
     */
    description?: ReactNode;
    /**
     * Whether to show the arrow on the tooltip.
     *
     * @default false
     */
    arrow?: boolean;
    /**
     * Delay in milliseconds before the tooltip is shown.
     *
     * @default 300
     */
    delay?: number;
}
declare const Tooltip: ({ title, description, children, arrow, delay, closeDelay, trigger, isDisabled, isOpen, defaultOpen, offset, crossOffset, placement, onOpenChange, ...tooltipProps }: TooltipProps) => react_jsx_runtime.JSX.Element;
interface TooltipTriggerProps extends ButtonProps$2 {
}
declare const TooltipTrigger: ({ children, className, ...buttonProps }: TooltipTriggerProps) => react_jsx_runtime.JSX.Element;

interface PopoverProps extends PopoverProps$1, RefAttributes<HTMLElement> {
    size: "sm" | "md" | "lg";
}
declare const Popover: (props: PopoverProps) => react_jsx_runtime.JSX.Element;

declare const GradientScan: ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => react_jsx_runtime.JSX.Element;
interface QRCodeProps {
    /**
     * The value to encode in the QR code.
     */
    value: string;
    /**
     * Additional options to customize the QR code.
     */
    options?: Options;
    /**
     * The size of the QR code.
     *
     * @default "md"
     */
    size?: "md" | "lg";
    /**
     * The class name to apply to the QR code.
     */
    className?: string;
}
declare const QRCode: ({ size, value, options, className }: QRCodeProps) => react_jsx_runtime.JSX.Element;

declare const ImageCropper: (props: ReactCropProps) => react_jsx_runtime.JSX.Element;
interface ImgProps extends ComponentPropsWithRef<"img"> {
}
declare const Img: (props: ImgProps) => react_jsx_runtime.JSX.Element;

declare const GoogleLogo: ({ colorful, ...props }: SVGProps<SVGSVGElement> & {
    colorful?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const FigmaLogo: ({ colorful, ...props }: SVGProps<SVGSVGElement> & {
    colorful?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const FigmaLogoOutlined: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;
declare const DribbleLogo: ({ colorful, ...props }: SVGProps<SVGSVGElement> & {
    colorful?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const FacebookLogo: ({ colorful, ...props }: SVGProps<SVGSVGElement> & {
    colorful?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const AppleLogo: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;
declare const TwitterLogo: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const logos_AppleLogo: typeof AppleLogo;
declare const logos_DribbleLogo: typeof DribbleLogo;
declare const logos_FacebookLogo: typeof FacebookLogo;
declare const logos_FigmaLogo: typeof FigmaLogo;
declare const logos_FigmaLogoOutlined: typeof FigmaLogoOutlined;
declare const logos_GoogleLogo: typeof GoogleLogo;
declare const logos_TwitterLogo: typeof TwitterLogo;
declare namespace logos {
  export {
    logos_AppleLogo as AppleLogo,
    logos_DribbleLogo as DribbleLogo,
    logos_FacebookLogo as FacebookLogo,
    logos_FigmaLogo as FigmaLogo,
    logos_FigmaLogoOutlined as FigmaLogoOutlined,
    logos_GoogleLogo as GoogleLogo,
    logos_TwitterLogo as TwitterLogo,
  };
}

declare const BoltIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const ChatGPTIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const ClaudeIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const CursorIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const FigmaIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const GeminiIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const GitHubIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const GrokIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const LovableIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const NextjsIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const PerplexityIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const ReactIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const ReplitIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const TailwindCSSIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const V0Icon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const ViteIcon: ({ grayscale, ...props }: SVGProps<SVGSVGElement> & {
    grayscale?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const integrationIcons_BoltIcon: typeof BoltIcon;
declare const integrationIcons_ChatGPTIcon: typeof ChatGPTIcon;
declare const integrationIcons_ClaudeIcon: typeof ClaudeIcon;
declare const integrationIcons_CursorIcon: typeof CursorIcon;
declare const integrationIcons_FigmaIcon: typeof FigmaIcon;
declare const integrationIcons_GeminiIcon: typeof GeminiIcon;
declare const integrationIcons_GitHubIcon: typeof GitHubIcon;
declare const integrationIcons_GrokIcon: typeof GrokIcon;
declare const integrationIcons_LovableIcon: typeof LovableIcon;
declare const integrationIcons_NextjsIcon: typeof NextjsIcon;
declare const integrationIcons_PerplexityIcon: typeof PerplexityIcon;
declare const integrationIcons_ReactIcon: typeof ReactIcon;
declare const integrationIcons_ReplitIcon: typeof ReplitIcon;
declare const integrationIcons_TailwindCSSIcon: typeof TailwindCSSIcon;
declare const integrationIcons_V0Icon: typeof V0Icon;
declare const integrationIcons_ViteIcon: typeof ViteIcon;
declare namespace integrationIcons {
  export {
    integrationIcons_BoltIcon as BoltIcon,
    integrationIcons_ChatGPTIcon as ChatGPTIcon,
    integrationIcons_ClaudeIcon as ClaudeIcon,
    integrationIcons_CursorIcon as CursorIcon,
    integrationIcons_FigmaIcon as FigmaIcon,
    integrationIcons_GeminiIcon as GeminiIcon,
    integrationIcons_GitHubIcon as GitHubIcon,
    integrationIcons_GrokIcon as GrokIcon,
    integrationIcons_LovableIcon as LovableIcon,
    integrationIcons_NextjsIcon as NextjsIcon,
    integrationIcons_PerplexityIcon as PerplexityIcon,
    integrationIcons_ReactIcon as ReactIcon,
    integrationIcons_ReplitIcon as ReplitIcon,
    integrationIcons_TailwindCSSIcon as TailwindCSSIcon,
    integrationIcons_V0Icon as V0Icon,
    integrationIcons_ViteIcon as ViteIcon,
  };
}

declare const AffirmIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const AfterpayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const AlipayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const AmazonIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const AmexIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ApplePayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const AydenIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BancontactIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BinancePayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BitcoinCashIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BitcoinIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BitpayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const BraintreeIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const CashAppPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const CitadeleIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const CoinbaseIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const DinersClubIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const DiscoverIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const EloIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const EtheriumIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ForbrugsforeningenIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const GiropayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const GooglePayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const IdealIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const InteracIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const JCBIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const KlarnaIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const LightcoinIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const MaestroIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const MastercardIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const PayoneerIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const PayPalIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const PaysafeIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const QiwiIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const RazorpayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const RevolutIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const RuPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const SamsungPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const SEPAIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ShopeePayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ShopPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const SkrillIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const SofortIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const StripeIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const UnionPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const UPIIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const VenmoIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const VerifoneIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const VisaIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const WebmoneyIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const WeChatIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const WeChatPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const WiseIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const YandexIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ZelleIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const ZipPayIcon: (props: SVGProps<SVGSVGElement>) => react_jsx_runtime.JSX.Element;

declare const paymentIcons_AffirmIcon: typeof AffirmIcon;
declare const paymentIcons_AfterpayIcon: typeof AfterpayIcon;
declare const paymentIcons_AlipayIcon: typeof AlipayIcon;
declare const paymentIcons_AmazonIcon: typeof AmazonIcon;
declare const paymentIcons_AmexIcon: typeof AmexIcon;
declare const paymentIcons_ApplePayIcon: typeof ApplePayIcon;
declare const paymentIcons_AydenIcon: typeof AydenIcon;
declare const paymentIcons_BancontactIcon: typeof BancontactIcon;
declare const paymentIcons_BinancePayIcon: typeof BinancePayIcon;
declare const paymentIcons_BitcoinCashIcon: typeof BitcoinCashIcon;
declare const paymentIcons_BitcoinIcon: typeof BitcoinIcon;
declare const paymentIcons_BitpayIcon: typeof BitpayIcon;
declare const paymentIcons_BraintreeIcon: typeof BraintreeIcon;
declare const paymentIcons_CashAppPayIcon: typeof CashAppPayIcon;
declare const paymentIcons_CitadeleIcon: typeof CitadeleIcon;
declare const paymentIcons_CoinbaseIcon: typeof CoinbaseIcon;
declare const paymentIcons_DinersClubIcon: typeof DinersClubIcon;
declare const paymentIcons_DiscoverIcon: typeof DiscoverIcon;
declare const paymentIcons_EloIcon: typeof EloIcon;
declare const paymentIcons_EtheriumIcon: typeof EtheriumIcon;
declare const paymentIcons_ForbrugsforeningenIcon: typeof ForbrugsforeningenIcon;
declare const paymentIcons_GiropayIcon: typeof GiropayIcon;
declare const paymentIcons_GooglePayIcon: typeof GooglePayIcon;
declare const paymentIcons_IdealIcon: typeof IdealIcon;
declare const paymentIcons_InteracIcon: typeof InteracIcon;
declare const paymentIcons_JCBIcon: typeof JCBIcon;
declare const paymentIcons_KlarnaIcon: typeof KlarnaIcon;
declare const paymentIcons_LightcoinIcon: typeof LightcoinIcon;
declare const paymentIcons_MaestroIcon: typeof MaestroIcon;
declare const paymentIcons_MastercardIcon: typeof MastercardIcon;
declare const paymentIcons_PayPalIcon: typeof PayPalIcon;
declare const paymentIcons_PayoneerIcon: typeof PayoneerIcon;
declare const paymentIcons_PaysafeIcon: typeof PaysafeIcon;
declare const paymentIcons_QiwiIcon: typeof QiwiIcon;
declare const paymentIcons_RazorpayIcon: typeof RazorpayIcon;
declare const paymentIcons_RevolutIcon: typeof RevolutIcon;
declare const paymentIcons_RuPayIcon: typeof RuPayIcon;
declare const paymentIcons_SEPAIcon: typeof SEPAIcon;
declare const paymentIcons_SamsungPayIcon: typeof SamsungPayIcon;
declare const paymentIcons_ShopPayIcon: typeof ShopPayIcon;
declare const paymentIcons_ShopeePayIcon: typeof ShopeePayIcon;
declare const paymentIcons_SkrillIcon: typeof SkrillIcon;
declare const paymentIcons_SofortIcon: typeof SofortIcon;
declare const paymentIcons_StripeIcon: typeof StripeIcon;
declare const paymentIcons_UPIIcon: typeof UPIIcon;
declare const paymentIcons_UnionPayIcon: typeof UnionPayIcon;
declare const paymentIcons_VenmoIcon: typeof VenmoIcon;
declare const paymentIcons_VerifoneIcon: typeof VerifoneIcon;
declare const paymentIcons_VisaIcon: typeof VisaIcon;
declare const paymentIcons_WeChatIcon: typeof WeChatIcon;
declare const paymentIcons_WeChatPayIcon: typeof WeChatPayIcon;
declare const paymentIcons_WebmoneyIcon: typeof WebmoneyIcon;
declare const paymentIcons_WiseIcon: typeof WiseIcon;
declare const paymentIcons_YandexIcon: typeof YandexIcon;
declare const paymentIcons_ZelleIcon: typeof ZelleIcon;
declare const paymentIcons_ZipPayIcon: typeof ZipPayIcon;
declare namespace paymentIcons {
  export {
    paymentIcons_AffirmIcon as AffirmIcon,
    paymentIcons_AfterpayIcon as AfterpayIcon,
    paymentIcons_AlipayIcon as AlipayIcon,
    paymentIcons_AmazonIcon as AmazonIcon,
    paymentIcons_AmexIcon as AmexIcon,
    paymentIcons_ApplePayIcon as ApplePayIcon,
    paymentIcons_AydenIcon as AydenIcon,
    paymentIcons_BancontactIcon as BancontactIcon,
    paymentIcons_BinancePayIcon as BinancePayIcon,
    paymentIcons_BitcoinCashIcon as BitcoinCashIcon,
    paymentIcons_BitcoinIcon as BitcoinIcon,
    paymentIcons_BitpayIcon as BitpayIcon,
    paymentIcons_BraintreeIcon as BraintreeIcon,
    paymentIcons_CashAppPayIcon as CashAppPayIcon,
    paymentIcons_CitadeleIcon as CitadeleIcon,
    paymentIcons_CoinbaseIcon as CoinbaseIcon,
    paymentIcons_DinersClubIcon as DinersClubIcon,
    paymentIcons_DiscoverIcon as DiscoverIcon,
    paymentIcons_EloIcon as EloIcon,
    paymentIcons_EtheriumIcon as EtheriumIcon,
    paymentIcons_ForbrugsforeningenIcon as ForbrugsforeningenIcon,
    paymentIcons_GiropayIcon as GiropayIcon,
    paymentIcons_GooglePayIcon as GooglePayIcon,
    paymentIcons_IdealIcon as IdealIcon,
    paymentIcons_InteracIcon as InteracIcon,
    paymentIcons_JCBIcon as JCBIcon,
    paymentIcons_KlarnaIcon as KlarnaIcon,
    paymentIcons_LightcoinIcon as LightcoinIcon,
    paymentIcons_MaestroIcon as MaestroIcon,
    paymentIcons_MastercardIcon as MastercardIcon,
    paymentIcons_PayPalIcon as PayPalIcon,
    paymentIcons_PayoneerIcon as PayoneerIcon,
    paymentIcons_PaysafeIcon as PaysafeIcon,
    paymentIcons_QiwiIcon as QiwiIcon,
    paymentIcons_RazorpayIcon as RazorpayIcon,
    paymentIcons_RevolutIcon as RevolutIcon,
    paymentIcons_RuPayIcon as RuPayIcon,
    paymentIcons_SEPAIcon as SEPAIcon,
    paymentIcons_SamsungPayIcon as SamsungPayIcon,
    paymentIcons_ShopPayIcon as ShopPayIcon,
    paymentIcons_ShopeePayIcon as ShopeePayIcon,
    paymentIcons_SkrillIcon as SkrillIcon,
    paymentIcons_SofortIcon as SofortIcon,
    paymentIcons_StripeIcon as StripeIcon,
    paymentIcons_UPIIcon as UPIIcon,
    paymentIcons_UnionPayIcon as UnionPayIcon,
    paymentIcons_VenmoIcon as VenmoIcon,
    paymentIcons_VerifoneIcon as VerifoneIcon,
    paymentIcons_VisaIcon as VisaIcon,
    paymentIcons_WeChatIcon as WeChatIcon,
    paymentIcons_WeChatPayIcon as WeChatPayIcon,
    paymentIcons_WebmoneyIcon as WebmoneyIcon,
    paymentIcons_WiseIcon as WiseIcon,
    paymentIcons_YandexIcon as YandexIcon,
    paymentIcons_ZelleIcon as ZelleIcon,
    paymentIcons_ZipPayIcon as ZipPayIcon,
  };
}

interface Props$l extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const AngelList: ({ size, ...props }: Props$l) => react_jsx_runtime.JSX.Element;

interface Props$k extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Apple: ({ size, ...props }: Props$k) => react_jsx_runtime.JSX.Element;

interface Props$j extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Clubhouse: ({ size, ...props }: Props$j) => react_jsx_runtime.JSX.Element;

interface Props$i extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Discord: ({ size, ...props }: Props$i) => react_jsx_runtime.JSX.Element;

interface Props$h extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Dribbble: ({ size, ...props }: Props$h) => react_jsx_runtime.JSX.Element;

interface Props$g extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Facebook: ({ size, ...props }: Props$g) => react_jsx_runtime.JSX.Element;

interface Props$f extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Figma: ({ size, ...props }: Props$f) => react_jsx_runtime.JSX.Element;

interface Props$e extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const GitHub: ({ size, ...props }: Props$e) => react_jsx_runtime.JSX.Element;

interface Props$d extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Google: ({ size, ...props }: Props$d) => react_jsx_runtime.JSX.Element;

interface Props$c extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Instagram: ({ size, ...props }: Props$c) => react_jsx_runtime.JSX.Element;

interface Props$b extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Layers: ({ size, ...props }: Props$b) => react_jsx_runtime.JSX.Element;

interface Props$a extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const LinkedIn: ({ size, ...props }: Props$a) => react_jsx_runtime.JSX.Element;

interface Props$9 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Pinterest: ({ size, ...props }: Props$9) => react_jsx_runtime.JSX.Element;

interface Props$8 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Reddit: ({ size, ...props }: Props$8) => react_jsx_runtime.JSX.Element;

interface Props$7 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Signal: ({ size, ...props }: Props$7) => react_jsx_runtime.JSX.Element;

interface Props$6 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Snapchat: ({ size, ...props }: Props$6) => react_jsx_runtime.JSX.Element;

interface Props$5 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Telegram: ({ size, ...props }: Props$5) => react_jsx_runtime.JSX.Element;

interface Props$4 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const TikTok: ({ size, ...props }: Props$4) => react_jsx_runtime.JSX.Element;

interface Props$3 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Tumblr: ({ size, ...props }: Props$3) => react_jsx_runtime.JSX.Element;

interface Props$2 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Twitter: ({ size, ...props }: Props$2) => react_jsx_runtime.JSX.Element;

interface Props$1 extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const X: ({ size, ...props }: Props$1) => react_jsx_runtime.JSX.Element;

interface Props extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const YouTube: ({ size, ...props }: Props) => react_jsx_runtime.JSX.Element;

declare const socialIcons_AngelList: typeof AngelList;
declare const socialIcons_Apple: typeof Apple;
declare const socialIcons_Clubhouse: typeof Clubhouse;
declare const socialIcons_Discord: typeof Discord;
declare const socialIcons_Dribbble: typeof Dribbble;
declare const socialIcons_Facebook: typeof Facebook;
declare const socialIcons_Figma: typeof Figma;
declare const socialIcons_GitHub: typeof GitHub;
declare const socialIcons_Google: typeof Google;
declare const socialIcons_Instagram: typeof Instagram;
declare const socialIcons_Layers: typeof Layers;
declare const socialIcons_LinkedIn: typeof LinkedIn;
declare const socialIcons_Pinterest: typeof Pinterest;
declare const socialIcons_Reddit: typeof Reddit;
declare const socialIcons_Signal: typeof Signal;
declare const socialIcons_Snapchat: typeof Snapchat;
declare const socialIcons_Telegram: typeof Telegram;
declare const socialIcons_TikTok: typeof TikTok;
declare const socialIcons_Tumblr: typeof Tumblr;
declare const socialIcons_Twitter: typeof Twitter;
declare const socialIcons_X: typeof X;
declare const socialIcons_YouTube: typeof YouTube;
declare namespace socialIcons {
  export {
    socialIcons_AngelList as AngelList,
    socialIcons_Apple as Apple,
    socialIcons_Clubhouse as Clubhouse,
    socialIcons_Discord as Discord,
    socialIcons_Dribbble as Dribbble,
    socialIcons_Facebook as Facebook,
    socialIcons_Figma as Figma,
    socialIcons_GitHub as GitHub,
    socialIcons_Google as Google,
    socialIcons_Instagram as Instagram,
    socialIcons_Layers as Layers,
    socialIcons_LinkedIn as LinkedIn,
    socialIcons_Pinterest as Pinterest,
    socialIcons_Reddit as Reddit,
    socialIcons_Signal as Signal,
    socialIcons_Snapchat as Snapchat,
    socialIcons_Telegram as Telegram,
    socialIcons_TikTok as TikTok,
    socialIcons_Tumblr as Tumblr,
    socialIcons_Twitter as Twitter,
    socialIcons_X as X,
    socialIcons_YouTube as YouTube,
  };
}

type IconName = "Dot" | "FolderIcon" | keyof typeof logos | "UntitledLogo" | "UntitledLogoMinimal" | keyof typeof socialIcons | keyof typeof paymentIcons | keyof typeof integrationIcons | "PaypassIcon" | "MastercardIconWhite" | "CreditCardMastercardIcon";
interface IconProps extends SVGProps<SVGSVGElement> {
    /** Name of an icon from the library's icon collections. */
    name: IconName;
    /** Render brand marks in their original colors where supported. */
    colorful?: boolean;
}
declare const Icon: ({ name, colorful, ...props }: IconProps) => react_jsx_runtime.JSX.Element;

interface FeaturedIconProps {
    ref?: Ref<HTMLDivElement>;
    children?: ReactNode;
    className?: string;
    icon?: FC<{
        className?: string;
    }> | ReactNode;
    /** Additional ornament in the prop-driven form. */
    decoration?: ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    color: "brand" | "gray" | "success" | "warning" | "error";
    theme?: "light" | "gradient" | "dark" | "outline" | "modern" | "modern-neue";
}
declare const FeaturedIcon: (props: FeaturedIconProps) => react_jsx_runtime.JSX.Element;

declare const Step1CheckEmail: () => react_jsx_runtime.JSX.Element;

declare const Step1ForgotPassword: () => react_jsx_runtime.JSX.Element;

declare const LoginCardCombined: () => react_jsx_runtime.JSX.Element;

declare const SignupCardCombined: () => react_jsx_runtime.JSX.Element;

declare const CareersSimple01Brand: () => react_jsx_runtime.JSX.Element;

declare const ContactCenteredMap: () => react_jsx_runtime.JSX.Element;

declare const ContentLargeImage01: () => react_jsx_runtime.JSX.Element;

declare const CTAAbstractImagesBrand: () => react_jsx_runtime.JSX.Element;

declare const FAQAccordion01Brand: () => react_jsx_runtime.JSX.Element;

declare const FeaturesAlternatingLayout01: () => react_jsx_runtime.JSX.Element;

declare const FooterLarge01Brand: () => react_jsx_runtime.JSX.Element;

declare const DropdownMenuFeatureCard: () => react_jsx_runtime.JSX.Element;

declare const HeaderCenteredBrand: () => react_jsx_runtime.JSX.Element;

declare const MetricsCardGrayLight: () => react_jsx_runtime.JSX.Element;

declare const NewsletterIPhoneMockup01: () => react_jsx_runtime.JSX.Element;

declare const PricingAbstractAngles: () => react_jsx_runtime.JSX.Element;

declare const SocialProofCardBrand: () => react_jsx_runtime.JSX.Element;

declare const TeamSectionSimple01: () => react_jsx_runtime.JSX.Element;

declare const TestimonialCardBrand: () => react_jsx_runtime.JSX.Element;

declare const BannerCountdownBrand: () => react_jsx_runtime.JSX.Element;

declare const NotFoundIllustration01: () => react_jsx_runtime.JSX.Element;

declare const defaultTheme: Theme;

declare const neutralTheme: Theme;

declare const themes: Record<string, Theme>;
declare const themeNames: string[];

declare function cn(...inputs: ClassValue[]): string;

/**
 * This function is a wrapper around the twMerge function.
 * It is used to merge the classes inside style objects.
 */
declare const cx: (...classLists: tailwind_merge.ClassNameValue[]) => string;
/**
 * This function does nothing besides helping us to be able to
 * sort the classes inside style objects which is not supported
 * by the Tailwind IntelliSense by default.
 */
declare function sortCx<T extends Record<string, string | number | Record<string, string | number | Record<string, string | number>>>>(classes: T): T;

type ReactComponent = React__default.FC<any> | React__default.ComponentClass<any, any>;
/**
 * Checks if a given value is a function component.
 */
declare const isFunctionComponent: (component: any) => component is React__default.FC<any>;
/**
 * Checks if a given value is a class component.
 */
declare const isClassComponent: (component: any) => component is React__default.ComponentClass<any, any>;
/**
 * Checks if a given value is a forward ref component.
 */
declare const isForwardRefComponent: (component: any) => component is React__default.ForwardRefExoticComponent<any>;
/**
 * Checks if a given value is a valid React component.
 */
declare const isReactComponent: (component: any) => component is ReactComponent;

/**
 * Checks whether a particular Tailwind CSS viewport size applies.
 *
 * @param size The size to check, which must either be included in Tailwind CSS's
 * list of default screen sizes, or added to the Tailwind CSS config file.
 *
 * @returns A boolean indicating whether the viewport size applies.
 */
declare const useBreakpoint: (size: "sm" | "md" | "lg" | "xl" | "2xl") => boolean;

type UseClipboardReturnType = {
    /**
     * The state indicating whether the text has been copied.
     * If a string is provided, it will be used as the identifier for the copied state.
     */
    copied: string | boolean;
    /**
     * Function to copy text to the clipboard using the modern clipboard API.
     * Falls back to the fallback function if the modern API fails.
     *
     * @param {string} text - The text to be copied.
     * @param {string} [id] - Optional identifier to set the copied state.
     * @returns {Promise<Object>} - A promise that resolves to an object containing:
     *  - `success` (boolean): Whether the copy operation was successful.
     *  - `error` (Error | undefined): The error object if the copy operation failed.
     */
    copy: (text: string, id?: string) => Promise<{
        success: boolean;
        error?: Error;
    }>;
};
/**
 * Custom hook to copy text to the clipboard.
 *
 * @returns {UseClipboardReturnType} - An object containing the copied state and the copy function.
 */
declare const useClipboard: () => UseClipboardReturnType;

type ColorMode = "light" | "dark" | "system";
interface UILibraryConfig {
    theme: string;
    colorMode?: ColorMode;
    density?: string;
}

export { AppStoreBadge, AppStoreBadgeProps, AppStoreBadgeVariant, AvatarLabelGroup, Badge, BadgeColor, BadgeColors, BadgeGroup, BadgeGroupProps, BadgeIcon, BadgeIconProps, BadgeProps, BadgeWithButton, BadgeWithButtonProps, BadgeWithDot, BadgeWithDotProps, BadgeWithFlag, BadgeWithFlagProps, BadgeWithIcon, BadgeWithIconProps, BadgeWithImage, BadgeWithImageProps, BannerCountdownBrand, Button, ButtonGroup, ButtonGroupItem, ButtonGroupItemProps, ButtonGroupOption, ButtonGroupProps, ButtonProps$1 as ButtonProps, CTAAbstractImagesBrand, Card, CardContent, CardFooter, CardHeader, CardProps, CardTitle, CareersSimple01Brand, Checkbox, CheckboxBase, CheckboxBaseProps, CheckboxProps, CloseButton, CloseButtonProps, ColorMode, ComboBox, ComboBoxProps, ContactCenteredMap, ContentLargeImage01, CreditCard, Dialog, DialogAction, DialogProps, DialogSlotProps, Dropdown, DropdownAccountBreadcrumb, DropdownMenuFeatureCard, DropdownMenuItemData, DropdownMenuProps, FAQAccordion01Brand, FeaturedIcon, FeaturedIconProps, FeaturesAlternatingLayout01, FileTrigger, FileTriggerProps, FooterLarge01Brand, FormField, FormFieldProps, GradientScan, GridCheck, HeaderCenteredBrand, HintText, HintTextProps, HookForm, HookFormFieldConfig, HookFormProps, IPhoneMockup, Icon, IconComponentType, IconName, IconProps, Illustration, IllustrationProps, ImageCropper, Img, Input, InputGroup, InputGroupProps, InputPrefix, InputPrefixProps, InputProps, Label, LabelProps, LoginCardCombined, MetricsCardGrayLight, MultiSelect, MultiSelectProps, NativeSelect, NativeSelectProps, NewsletterIPhoneMockup01, NotFoundIllustration01, PlayButtonIcon, Popover, PopoverProps, PricingAbstractAngles, ProgressBarCircle, ProgressBarHalfCircle, ProgressBarProps, QRCode, QRCodeProps, RadioButton, RadioButtonBase, RadioButtonBaseProps, RadioButtonProps, RadioGroup, RadioGroupContextType, RadioGroupProps, RadioOption, RatingBadge, RatingBadgeProps, RatingStar, RatingStarProps, RatingStars, RatingStarsProps, SectionDivider, _Select as Select, SelectItemProps, SelectProps, SignupCardCombined, Slider, SliderProps, SocialButton, SocialButtonProps, SocialProofCardBrand, StarIcon, Step1CheckEmail, Step1ForgotPassword, Tag, TagAvatar, TagGroup, TagGroupProps, TagItem, TagList, TagProps, TagSelect, TagSelectProps, TeamSectionSimple01, TestimonialCardBrand, TextArea, TextAreaBase, TextAreaProps, Theme, ThemeColors, ThemeProvider, ThemeProviderProps, ThemeProviderState, Toggle, ToggleBase, ToggleProps, Tooltip, TooltipProps, TooltipTrigger, UIDensity, UILibraryConfig, UIStyle, Wreath, cn, cx, defaultTheme, densityNames, isClassComponent, isForwardRefComponent, isFunctionComponent, isReactComponent, neutralTheme, sortCx, styleNames, themeNames, themes, uiDensities, uiStyles, useBreakpoint, useClipboard, useTheme };
