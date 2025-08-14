import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { createContext, useContext, useId } from "react";
import { Form as AriaForm } from "react-aria-components";
import type { Control, FieldPath, FieldValues, UseControllerReturn, UseFormReturn } from "react-hook-form";
import { FormProvider, useController, useFormContext } from "react-hook-form";

export interface HookFormFieldConfig<TFieldValues extends FieldValues = FieldValues> {
    name: FieldPath<TFieldValues>;
    render: (control: UseControllerReturn<TFieldValues, FieldPath<TFieldValues>>) => ReactNode;
}

export interface HookFormProps<TFieldValues extends FieldValues = FieldValues> extends Omit<ComponentPropsWithoutRef<typeof AriaForm>, "children"> {
    form: UseFormReturn<TFieldValues>;
    /** Repeated fields for a prop-driven form. Omit this to compose form children. */
    fields?: HookFormFieldConfig<TFieldValues>[];
    children?: ReactNode;
}

export interface FormFieldProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    name: TName;
    control: Control<TFieldValues>;
    children?: ReactNode | ((control: UseControllerReturn<TFieldValues, TName>) => ReactNode);
    render?: (control: UseControllerReturn<TFieldValues, TName>) => ReactNode;
}

interface FormFieldContextValues<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    id: string;
    name: TName;
    control?: UseControllerReturn<TFieldValues, TName>;
}

const FormFieldContext = createContext<FormFieldContextValues>({} as FormFieldContextValues);

export const useFormFieldContext = () => {
    const context = useContext(FormFieldContext);
    const { getFieldState, formState } = useFormContext();
    const fieldState = getFieldState(context.name, formState);

    if (!context) {
        throw new Error("The 'useFormContext' hook must be used within a '<FormField />'");
    }

    return { ...context, ...fieldState };
};

export const HookForm = <TFieldValues extends FieldValues = FieldValues>({ form, fields, children, ...props }: HookFormProps<TFieldValues>) => {
    if (fields !== undefined && children != null) {
        throw new Error("HookForm accepts `fields` or composed children, not both.");
    }
    if (fields === undefined && children == null) {
        throw new Error("HookForm requires `fields` or composed children.");
    }

    return (
        <FormProvider {...form}>
            <AriaForm {...props}>
                {fields !== undefined
                    ? fields.map(({ name, render }) => (
                          <FormField key={String(name)} name={name} control={form.control} render={render} />
                      ))
                    : children}
            </AriaForm>
        </FormProvider>
    );
};

HookForm.displayName = "HookForm";

export const FormField = <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({
    children,
    render,
    ...props
}: FormFieldProps<TFieldValues, TName>) => {
    if (children != null && render !== undefined) {
        throw new Error("FormField accepts `render` or children, not both.");
    }
    if (children == null && render === undefined) {
        throw new Error("FormField requires `render` or children.");
    }

    const id = "form-item-" + useId();
    const control = useController(props);
    const withValidationBehavior = {
        ...control,
        field: {
            ...control.field,
            validationBehavior: "aria",
        },
    };

    return (
        <FormFieldContext.Provider
            value={{
                id,
                name: props.name,
                control: control as UseControllerReturn<FieldValues, TName>,
            }}
        >
            {render
                ? render(withValidationBehavior)
                : typeof children === "function"
                  ? children(withValidationBehavior)
                  : children}
        </FormFieldContext.Provider>
    );
};

FormField.displayName = "FormField";
