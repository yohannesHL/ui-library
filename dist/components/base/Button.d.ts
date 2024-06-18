import { ButtonProps as RACButtonProps } from 'react-aria-components';
export interface ButtonProps extends RACButtonProps {
    variant?: 'primary' | 'secondary' | 'danger';
}
export declare function Button({ className, variant, ...props }: ButtonProps): import("react/jsx-runtime").JSX.Element;
