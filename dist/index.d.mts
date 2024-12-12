import * as react_jsx_runtime from 'react/jsx-runtime';
import React$1, { ReactNode, FC, DetailedHTMLProps, ButtonHTMLAttributes, AnchorHTMLAttributes, RefAttributes, PropsWithChildren, Ref, ComponentPropsWithoutRef, ComponentType, HTMLAttributes, ImgHTMLAttributes, SVGProps, ComponentPropsWithRef } from 'react';
import * as react_aria_components from 'react-aria-components';
import { ButtonProps as ButtonProps$1, LinkProps as LinkProps$1, ToggleButtonGroupProps, ToggleButtonProps, CheckboxProps as CheckboxProps$1, Form, TextProps, TextFieldProps as TextFieldProps$1, InputProps as InputProps$1, RadioProps, RadioGroupProps as RadioGroupProps$1, SliderProps as SliderProps$1, ComboBoxProps as ComboBoxProps$1, ListBoxProps, ListBoxItemProps, SelectProps as SelectProps$1, TagProps as TagProps$1, TagGroupProps as TagGroupProps$1, TextAreaProps, SwitchProps, TooltipTriggerComponentProps, TooltipProps as TooltipProps$1 } from 'react-aria-components';
import { FieldValues, FieldPath, Control, UseControllerReturn, UseFormReturn } from 'react-hook-form';
import { Options } from 'qr-code-styling';
import { ReactCropProps } from 'react-image-crop';
import { ClassValue } from 'clsx';
import * as tailwind_merge from 'tailwind-merge';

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
    radius: string;
}
interface Theme$1 {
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

type ColorMode$1 = "dark" | "light" | "system";
type ThemeProviderProps = {
    children: React$1.ReactNode;
    /** Theme identifier - must match a key in themes registry (e.g., 'default', 'neutral') */
    name?: string;
    /** Color mode: 'light', 'dark', or 'system' */
    defaultColorMode?: ColorMode$1;
    /** Storage key for persisting color mode preference */
    storageKey?: string;
};
type ThemeProviderState = {
    /** Current theme configuration */
    theme: Theme$1;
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
};
declare function ThemeProvider({ children, name, defaultColorMode, storageKey, }: ThemeProviderProps): react_jsx_runtime.JSX.Element;
declare function useTheme(): ThemeProviderState;

type Size = "md" | "lg";
type Color = "brand" | "warning" | "error" | "gray" | "success";
type Theme = "light" | "modern";
type Align = "leading" | "trailing";
interface BadgeGroupProps {
    children?: string | ReactNode;
    addonText: string;
    size?: Size;
    color: Color;
    theme?: Theme;
    /**
     * Alignment of the badge addon element.
     */
    align?: Align;
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    className?: string;
}
declare const BadgeGroup: ({ children, addonText, size, color, theme, align, className, iconTrailing: IconTrailing, }: BadgeGroupProps) => react_jsx_runtime.JSX.Element;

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
interface CommonProps$1 {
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
interface ButtonProps extends CommonProps$1, DetailedHTMLProps<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "slot">, HTMLButtonElement> {
    /** Slot name for react-aria component */
    slot?: ButtonProps$1["slot"];
}
/**
 * Props for the link variant (anchor tag)
 */
interface LinkProps extends CommonProps$1, DetailedHTMLProps<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color">, HTMLAnchorElement> {
    /** Options for the configured client side router. */
    routerOptions?: LinkProps$1["routerOptions"];
}
/** Union type of button and link props */
type Props = ButtonProps | LinkProps;
declare const Button: ({ size, color, children, className, noTextPadding, iconLeading: IconLeading, iconTrailing: IconTrailing, isDisabled: disabled, isLoading: loading, showTextWhileLoading, ...otherProps }: Props) => react_jsx_runtime.JSX.Element;

declare const styles$2: {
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
type ButtonSize = keyof typeof styles$2.sizes;
interface ButtonGroupItemProps extends ToggleButtonProps, RefAttributes<HTMLButtonElement> {
    iconLeading?: FC<{
        className?: string;
    }> | ReactNode;
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    onClick?: () => void;
    className?: string;
}
declare const ButtonGroupItem: ({ iconLeading: IconLeading, iconTrailing: IconTrailing, children, className, ...otherProps }: PropsWithChildren<ButtonGroupItemProps>) => react_jsx_runtime.JSX.Element;
interface ButtonGroupProps extends Omit<ToggleButtonGroupProps, "orientation">, RefAttributes<HTMLDivElement> {
    size?: ButtonSize;
    className?: string;
}
declare const ButtonGroup: ({ children, size, className, ...otherProps }: ButtonGroupProps) => react_jsx_runtime.JSX.Element;

declare const GooglePlayButton: ({ size, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    size?: "md" | "lg";
}) => react_jsx_runtime.JSX.Element;
declare const GooglePlayWhiteButton: ({ size, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    size?: "md" | "lg";
}) => react_jsx_runtime.JSX.Element;
declare const AppStoreButton: ({ size, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    size?: "md" | "lg";
}) => react_jsx_runtime.JSX.Element;
declare const GalaxyStoreButton: ({ size, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    size?: "md" | "lg";
}) => react_jsx_runtime.JSX.Element;
declare const AppGalleryButton: ({ size, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    size?: "md" | "lg";
}) => react_jsx_runtime.JSX.Element;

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

declare const DropdownAccountBreadcrumb: () => react_jsx_runtime.JSX.Element;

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
    children: ReactNode;
    /**
     * Enables the selection of directories instead of individual files.
     */
    acceptDirectory?: boolean;
}
/**
 * A FileTrigger allows a user to access the file system with any pressable React Aria or React Spectrum component, or custom components built with usePress.
 */
declare const FileTrigger: (props: FileTriggerProps) => react_jsx_runtime.JSX.Element;

interface FormProps<TFieldValues extends FieldValues = FieldValues> extends ComponentPropsWithoutRef<typeof Form> {
    form: UseFormReturn<TFieldValues>;
    children: ReactNode;
}
interface FormFieldProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    name: TName;
    control: Control<TFieldValues>;
    children: ReactNode | ((control: UseControllerReturn<TFieldValues, TName>) => ReactNode);
}
declare const HookForm: {
    <TFieldValues extends FieldValues = FieldValues>({ form, ...props }: FormProps<TFieldValues>): react_jsx_runtime.JSX.Element;
    displayName: string;
};
declare const FormField: {
    <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ children, ...props }: FormFieldProps<TFieldValues, TName>): react_jsx_runtime.JSX.Element;
    displayName: string;
};

interface HintTextProps extends TextProps {
    /** Indicates that the hint text is an error message. */
    isInvalid?: boolean;
    ref?: Ref<HTMLElement>;
    size?: "sm" | "md";
    children: ReactNode;
}
declare const HintText: {
    ({ isInvalid, className, size, ...props }: HintTextProps): react_jsx_runtime.JSX.Element;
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
interface RadioGroupProps extends RadioGroupContextType, RadioGroupProps$1 {
    children: ReactNode;
    className?: string;
}
declare const RadioGroup: ({ children, className, size, ...props }: RadioGroupProps) => react_jsx_runtime.JSX.Element;

declare const styles$1: {
    default: string;
    bottom: string;
    "top-floating": string;
};
interface SliderProps extends SliderProps$1 {
    labelPosition?: keyof typeof styles$1;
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
    children: ListBoxProps<SelectItemType>["children"];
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
    items?: SelectItemType[];
    popoverClassName?: string;
    icon?: FC | ReactNode;
    children: ReactNode | ((item: SelectItemType) => ReactNode);
}
declare const Select: ({ placeholder, icon, size, children, items, label, hint, tooltip, hideRequiredIndicator, className, ...rest }: SelectProps) => react_jsx_runtime.JSX.Element;
declare const _Select: typeof Select & {
    ComboBox: typeof ComboBox;
    Item: typeof SelectItem;
};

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
interface TagGroupProps extends TagGroupProps$1, RefAttributes<HTMLDivElement> {
    label: string;
    size?: "sm" | "md" | "lg";
}
declare const TagGroup: ({ label, selectionMode, size, children, ...otherProps }: TagGroupProps) => react_jsx_runtime.JSX.Element;
declare const TagList: <T extends object>(props: react_aria_components.TagListProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
interface TagProps extends TagProps$1, RefAttributes<object>, Omit<TagItem, "label" | "id"> {
}
declare const Tag: ({ id, avatarSrc, avatarContrastBorder, dot, dotClassName, isDisabled, count, className, children, onClose, }: PropsWithChildren<TagProps>) => react_jsx_runtime.JSX.Element;

interface TextAreaBaseProps extends TextAreaProps {
    ref?: Ref<HTMLTextAreaElement>;
    size?: "sm" | "md";
}
declare const TextAreaBase: {
    ({ className, size, ...props }: TextAreaBaseProps): react_jsx_runtime.JSX.Element;
    displayName: string;
};
interface TextFieldProps extends TextFieldProps$1 {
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
    ({ label, hint, tooltip, textAreaRef, hideRequiredIndicator, textAreaClassName, placeholder, className, rows, cols, size, ...props }: TextFieldProps): react_jsx_runtime.JSX.Element;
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
interface TooltipTriggerProps extends ButtonProps$1 {
}
declare const TooltipTrigger: ({ children, className, ...buttonProps }: TooltipTriggerProps) => react_jsx_runtime.JSX.Element;

/**
 * Rounded play icon with blurred background and a filled triangle in the middle.
 */
declare const PlayButtonIcon: (props: HTMLAttributes<HTMLDivElement>) => react_jsx_runtime.JSX.Element;

interface CardProps extends React$1.HTMLAttributes<HTMLDivElement> {
}
declare function Card({ className, ...props }: CardProps): react_jsx_runtime.JSX.Element;
declare namespace Card {
    var displayName: string;
}
declare function CardHeader({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
declare namespace CardHeader {
    var displayName: string;
}
declare function CardTitle({ className, ...props }: React$1.HTMLAttributes<HTMLHeadingElement>): react_jsx_runtime.JSX.Element;
declare namespace CardTitle {
    var displayName: string;
}
declare function CardContent({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
declare namespace CardContent {
    var displayName: string;
}

declare const Dot: ({ size, ...props }: HTMLAttributes<HTMLOrSVGElement> & {
    size?: "sm" | "md";
}) => react_jsx_runtime.JSX.Element;

interface FeaturedIconProps {
    ref?: Ref<HTMLDivElement>;
    children?: ReactNode;
    className?: string;
    icon?: FC<{
        className?: string;
    }> | ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    color: "brand" | "gray" | "success" | "warning" | "error";
    theme?: "light" | "gradient" | "dark" | "outline" | "modern" | "modern-neue";
}
declare const FeaturedIcon: (props: FeaturedIconProps) => react_jsx_runtime.JSX.Element;

declare const styles: {
    brand: {
        back: string;
        front: string;
    };
    gray: {
        back: string;
        front: string;
    };
};
interface FolderProps extends SVGProps<SVGSVGElement> {
    color: keyof typeof styles;
    type?: "open" | "closed";
}
declare const FolderIcon: ({ type, ...props }: FolderProps) => react_jsx_runtime.JSX.Element;

declare const UntitledLogo: (props: HTMLAttributes<HTMLOrSVGElement>) => react_jsx_runtime.JSX.Element;

declare const Wreath: (props: HTMLAttributes<HTMLOrSVGElement>) => react_jsx_runtime.JSX.Element;
interface RatingBadgeProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    subtitle?: string;
    rating?: number;
    theme?: "light" | "dark";
}
declare const RatingBadge: ({ title, subtitle, rating, theme, className, ...props }: RatingBadgeProps) => react_jsx_runtime.JSX.Element;

interface StarIconProps extends SVGProps<SVGSVGElement> {
    /**
     * The progress of the star icon. It should be a number between 0 and 100.
     *
     * @default 100
     */
    progress?: number;
}
declare const StarIcon: ({ progress, ...props }: StarIconProps) => react_jsx_runtime.JSX.Element;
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

declare const SectionDivider: (props: HTMLAttributes<HTMLDivElement>) => react_jsx_runtime.JSX.Element;

declare const GridCheck: (props: Omit<SVGProps<SVGSVGElement>, "size"> & {
    size?: "sm" | "md";
}) => react_jsx_runtime.JSX.Element;

declare const BannerCountdownBrand: () => react_jsx_runtime.JSX.Element;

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

declare const Step1CheckEmail: () => react_jsx_runtime.JSX.Element;

declare const Step1ForgotPassword: () => react_jsx_runtime.JSX.Element;

interface IllustrationProps extends HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg";
    svgClassName?: string;
    childrenClassName?: string;
}

declare const CreditCardIllustration: ({ size, ...otherProps }: IllustrationProps) => react_jsx_runtime.JSX.Element;

declare const ImageCropper: (props: ReactCropProps) => react_jsx_runtime.JSX.Element;
interface ImgProps extends ComponentPropsWithRef<"img"> {
}
declare const Img: (props: ImgProps) => react_jsx_runtime.JSX.Element;

declare const LoginCardCombined: () => react_jsx_runtime.JSX.Element;

declare const NotFoundIllustration01: () => react_jsx_runtime.JSX.Element;

declare const SignupCardCombined: () => react_jsx_runtime.JSX.Element;

/**
 * Agency OS Theme
 * A professional, modern theme for agency and contractor applications.
 * Uses a refined teal/emerald primary color palette that conveys trust,
 * expertise, and professionalism while remaining contemporary.
 */
declare const agencyOsTheme: Theme$1;

declare const defaultTheme: Theme$1;

declare const neutralTheme: Theme$1;

declare const themes: Record<string, Theme$1>;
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

type ReactComponent = React$1.FC<any> | React$1.ComponentClass<any, any>;
/**
 * Checks if a given value is a function component.
 */
declare const isFunctionComponent: (component: any) => component is React$1.FC<any>;
/**
 * Checks if a given value is a class component.
 */
declare const isClassComponent: (component: any) => component is React$1.ComponentClass<any, any>;
/**
 * Checks if a given value is a forward ref component.
 */
declare const isForwardRefComponent: (component: any) => component is React$1.ForwardRefExoticComponent<any>;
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
}

export { AppGalleryButton, AppStoreButton, AvatarLabelGroup, BadgeGroup, type BadgeGroupProps, BannerCountdownBrand, Button, ButtonGroup, ButtonGroupItem, type ButtonProps, CTAAbstractImagesBrand, Card, CardContent, CardHeader, type CardProps, CardTitle, CareersSimple01Brand, Checkbox, CheckboxBase, type CheckboxBaseProps, type CheckboxProps, type ColorMode, ContactCenteredMap, ContentLargeImage01, CreditCard, CreditCardIllustration, Dot, DropdownAccountBreadcrumb, DropdownMenuFeatureCard, FAQAccordion01Brand, FeaturedIcon, FeaturesAlternatingLayout01, FileTrigger, FolderIcon, FooterLarge01Brand, FormField, GalaxyStoreButton, GooglePlayButton, GooglePlayWhiteButton, GradientScan, GridCheck, HeaderCenteredBrand, HintText, HookForm, IPhoneMockup, ImageCropper, Img, Input, type InputProps, LoginCardCombined, MetricsCardGrayLight, NewsletterIPhoneMockup01, NotFoundIllustration01, PlayButtonIcon, PricingAbstractAngles, ProgressBarCircle, ProgressBarHalfCircle, QRCode, RadioButton, RadioButtonBase, type RadioButtonBaseProps, RadioGroup, type RadioGroupContextType, RatingBadge, RatingStars, SectionDivider, _Select as Select, type SelectProps, SignupCardCombined, Slider, SocialProofCardBrand, StarIcon, Step1CheckEmail, Step1ForgotPassword, Tag, TagAvatar, TagGroup, type TagItem, TagList, TeamSectionSimple01, TestimonialCardBrand, TextArea, TextAreaBase, type Theme$1 as Theme, type ThemeColors, ThemeProvider, type ThemeProviderProps, type ThemeProviderState, Toggle, ToggleBase, Tooltip, type TooltipProps, TooltipTrigger, type UILibraryConfig, UntitledLogo, Wreath, agencyOsTheme, cn, cx, defaultTheme, isClassComponent, isForwardRefComponent, isFunctionComponent, isReactComponent, neutralTheme, sortCx, themeNames, themes, useBreakpoint, useClipboard, useTheme };
