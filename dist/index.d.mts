import * as react_jsx_runtime from 'react/jsx-runtime';
import { ButtonProps as ButtonProps$1, TextFieldProps, CheckboxProps as CheckboxProps$1, SwitchProps as SwitchProps$1, SelectProps as SelectProps$1, ListBoxItemProps, TooltipProps as TooltipProps$1, TabsProps as TabsProps$1 } from 'react-aria-components';
import React from 'react';
import { ClassValue } from 'clsx';
import * as tailwind_merge from 'tailwind-merge';

interface ButtonProps extends ButtonProps$1 {
    variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link";
    size?: "sm" | "md" | "lg" | "icon";
}
declare function Button({ className, variant, size, children, ...props }: ButtonProps): react_jsx_runtime.JSX.Element;
declare namespace Button {
    var displayName: string;
}

interface InputProps extends TextFieldProps {
    label?: string;
    placeholder?: string;
    description?: string;
    errorMessage?: string;
    className?: string;
    inputClassName?: string;
}
declare function Input({ label, placeholder, description, errorMessage, className, inputClassName, ...props }: InputProps): react_jsx_runtime.JSX.Element;
declare namespace Input {
    var displayName: string;
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "secondary" | "destructive" | "outline" | "success";
}
declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;

interface CheckboxProps extends CheckboxProps$1 {
    label?: string;
    className?: string;
}
declare function Checkbox({ label, className, children, ...props }: CheckboxProps): react_jsx_runtime.JSX.Element;
declare namespace Checkbox {
    var displayName: string;
}

interface SwitchProps extends SwitchProps$1 {
    label?: string;
    className?: string;
}
declare function Switch({ label, className, children, ...props }: SwitchProps): react_jsx_runtime.JSX.Element;
declare namespace Switch {
    var displayName: string;
}

interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface SelectProps<T extends object = SelectOption> extends Omit<SelectProps$1<T>, "children"> {
    label?: string;
    placeholder?: string;
    description?: string;
    errorMessage?: string;
    options?: SelectOption[];
    className?: string;
    children?: React.ReactNode;
}
declare function Select<T extends object = SelectOption>({ label, placeholder, description, errorMessage, options, className, children, ...props }: SelectProps<T>): react_jsx_runtime.JSX.Element;
declare namespace Select {
    var displayName: string;
}
interface SelectItemProps extends ListBoxItemProps {
    className?: string;
}
declare function SelectItem({ className, children, ...props }: SelectItemProps): react_jsx_runtime.JSX.Element;
declare namespace SelectItem {
    var displayName: string;
}

interface DialogProps {
    trigger?: React.ReactNode;
    title?: string;
    description?: string;
    children?: React.ReactNode;
    className?: string;
    isOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
}
declare function Dialog({ trigger, title, description, children, className, isOpen, onOpenChange, }: DialogProps): react_jsx_runtime.JSX.Element;
declare namespace Dialog {
    var displayName: string;
}

interface TooltipProps extends Omit<TooltipProps$1, "children"> {
    children: React.ReactNode;
    content: React.ReactNode;
    className?: string;
    delay?: number;
}
declare function Tooltip({ children, content, className, delay, ...props }: TooltipProps): react_jsx_runtime.JSX.Element;
declare namespace Tooltip {
    var displayName: string;
}

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string;
    alt?: string;
    fallback?: string;
    size?: "sm" | "md" | "lg" | "xl";
}
declare const Avatar: React.ForwardRefExoticComponent<AvatarProps & React.RefAttributes<HTMLDivElement>>;

interface TabItem {
    id: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
}
interface TabsProps extends TabsProps$1 {
    tabs?: TabItem[];
    className?: string;
    listClassName?: string;
}
declare function Tabs({ tabs, className, listClassName, children, ...props }: TabsProps): react_jsx_runtime.JSX.Element;
declare namespace Tabs {
    var displayName: string;
}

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

type ReactComponent = React.FC<any> | React.ComponentClass<any, any>;
/**
 * Checks if a given value is a function component.
 */
declare const isFunctionComponent: (component: any) => component is React.FC<any>;
/**
 * Checks if a given value is a class component.
 */
declare const isClassComponent: (component: any) => component is React.ComponentClass<any, any>;
/**
 * Checks if a given value is a forward ref component.
 */
declare const isForwardRefComponent: (component: any) => component is React.ForwardRefExoticComponent<any>;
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

export { Avatar, type AvatarProps, Badge, type BadgeProps, Button, type ButtonProps, Checkbox, type CheckboxProps, type ColorMode, Dialog, type DialogProps, Input, type InputProps, Select, SelectItem, type SelectItemProps, type SelectOption, type SelectProps, Switch, type SwitchProps, type TabItem, Tabs, type TabsProps, type Theme, type ThemeColors, Tooltip, type TooltipProps, type UILibraryConfig, cn, cx, defaultTheme, isClassComponent, isForwardRefComponent, isFunctionComponent, isReactComponent, neutralTheme, sortCx, themeNames, themes, useBreakpoint, useClipboard };
