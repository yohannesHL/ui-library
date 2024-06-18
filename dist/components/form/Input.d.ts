import { InputProps as RACInputProps } from 'react-aria-components';
export interface InputProps extends RACInputProps {
    hasError?: boolean;
}
export declare function Input({ className, hasError, ...props }: InputProps): import("react/jsx-runtime").JSX.Element;
