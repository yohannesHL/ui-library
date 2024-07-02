import { Button as Button$1, TextField, Label, Input as Input$1, Text, FieldError, Checkbox as Checkbox$1, Switch as Switch$1, Select as Select$1, SelectValue, Popover, ListBox, ListBoxItem, DialogTrigger, ModalOverlay, Modal, Dialog as Dialog$1, Heading, TooltipTrigger, Tooltip as Tooltip$1, OverlayArrow, Tabs as Tabs$1, TabList, Tab, TabPanel } from 'react-aria-components';
import { clsx } from 'clsx';
import { extendTailwindMerge, twMerge } from 'tailwind-merge';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import React2, { useState, useEffect, useCallback } from 'react';

// src/components/Button/Button.tsx
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
var buttonVariants = {
  variant: {
    primary: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))]/90",
    secondary: "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary))]/80",
    destructive: "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))] hover:bg-[hsl(var(--destructive))]/90",
    outline: "border border-[hsl(var(--input))] bg-transparent hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]",
    ghost: "hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]",
    link: "text-[hsl(var(--primary))] underline-offset-4 hover:underline"
  },
  size: {
    sm: "h-9 px-3 text-xs",
    md: "h-10 px-4 py-2 text-sm",
    lg: "h-11 px-8 text-base",
    icon: "h-10 w-10"
  }
};
function Button({ className, variant = "primary", size = "md", children, ...props }) {
  return /* @__PURE__ */ jsx(
    Button$1,
    {
      className: cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius)] font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "rac-pressed:scale-[0.98]",
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        className
      ),
      ...props,
      children
    }
  );
}
Button.displayName = "Button";
function Input({ label, placeholder, description, errorMessage, className, inputClassName, ...props }) {
  return /* @__PURE__ */ jsxs(TextField, { className: cn("flex flex-col gap-1.5", className), ...props, children: [
    label && /* @__PURE__ */ jsx(Label, { className: "text-sm font-medium text-[hsl(var(--foreground))]", children: label }),
    /* @__PURE__ */ jsx(
      Input$1,
      {
        placeholder,
        className: cn(
          "flex h-10 w-full rounded-[var(--radius)] border border-[hsl(var(--input))] bg-transparent px-3 py-2",
          "text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
          "focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "rac-invalid:border-[hsl(var(--destructive))]",
          inputClassName
        )
      }
    ),
    description && /* @__PURE__ */ jsx(Text, { slot: "description", className: "text-xs text-[hsl(var(--muted-foreground))]", children: description }),
    /* @__PURE__ */ jsx(FieldError, { className: "text-xs text-[hsl(var(--destructive))]", children: errorMessage })
  ] });
}
Input.displayName = "Input";
var badgeVariants = {
  default: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))]/80",
  secondary: "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary))]/80",
  destructive: "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))] hover:bg-[hsl(var(--destructive))]/80",
  outline: "text-[hsl(var(--foreground))] border border-[hsl(var(--border))]",
  success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
};
var Badge = React2.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "span",
      {
        ref,
        className: cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2",
          badgeVariants[variant],
          className
        ),
        ...props
      }
    );
  }
);
Badge.displayName = "Badge";
function Checkbox({ label, className, children, ...props }) {
  return /* @__PURE__ */ jsx(
    Checkbox$1,
    {
      className: cn(
        "group flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: (renderProps) => /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: cn(
              "h-4 w-4 shrink-0 rounded border border-[hsl(var(--primary))]",
              "flex items-center justify-center",
              "group-focus-visible:ring-2 group-focus-visible:ring-[hsl(var(--ring))] group-focus-visible:ring-offset-2",
              renderProps.isSelected || renderProps.isIndeterminate ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]" : "bg-transparent"
            ),
            children: [
              renderProps.isSelected && /* @__PURE__ */ jsx("svg", { width: "10", height: "8", viewBox: "0 0 10 8", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 4L3.5 6.5L9 1", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }),
              renderProps.isIndeterminate && /* @__PURE__ */ jsx("svg", { width: "10", height: "2", viewBox: "0 0 10 2", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 1H9", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
            ]
          }
        ),
        label || children ? /* @__PURE__ */ jsx("span", { className: "text-sm text-[hsl(var(--foreground))]", children: label || children }) : null
      ] })
    }
  );
}
Checkbox.displayName = "Checkbox";
function Switch({ label, className, children, ...props }) {
  return /* @__PURE__ */ jsx(
    Switch$1,
    {
      className: cn(
        "group inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: (renderProps) => /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              "group-focus-visible:ring-2 group-focus-visible:ring-[hsl(var(--ring))] group-focus-visible:ring-offset-2",
              renderProps.isSelected ? "bg-[hsl(var(--primary))]" : "bg-[hsl(var(--input))]"
            ),
            children: /* @__PURE__ */ jsx(
              "span",
              {
                className: cn(
                  "inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform",
                  renderProps.isSelected ? "translate-x-5" : "translate-x-0.5"
                )
              }
            )
          }
        ),
        label || children ? /* @__PURE__ */ jsx("span", { className: "text-sm text-[hsl(var(--foreground))]", children: label || children }) : null
      ] })
    }
  );
}
Switch.displayName = "Switch";
function Select({
  label,
  placeholder = "Select an option",
  description,
  errorMessage,
  options,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Select$1, { className: cn("flex flex-col gap-1.5", className), ...props, children: [
    label && /* @__PURE__ */ jsx(Label, { className: "text-sm font-medium text-[hsl(var(--foreground))]", children: label }),
    /* @__PURE__ */ jsxs(Button$1, { className: cn(
      "flex h-10 w-full items-center justify-between rounded-[var(--radius)] border border-[hsl(var(--input))] bg-transparent px-3 py-2",
      "text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
      "focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "rac-invalid:border-[hsl(var(--destructive))]"
    ), children: [
      /* @__PURE__ */ jsx(SelectValue, { className: "truncate" }),
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "ml-2 opacity-50", children: "\u25BC" })
    ] }),
    description && /* @__PURE__ */ jsx(Text, { slot: "description", className: "text-xs text-[hsl(var(--muted-foreground))]", children: description }),
    /* @__PURE__ */ jsx(FieldError, { className: "text-xs text-[hsl(var(--destructive))]", children: errorMessage }),
    /* @__PURE__ */ jsx(Popover, { className: cn(
      "w-[--trigger-width] rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-1 shadow-md",
      "entering:animate-in entering:fade-in-0 entering:zoom-in-95",
      "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95"
    ), children: /* @__PURE__ */ jsx(ListBox, { className: "max-h-60 overflow-auto outline-none", children: options ? options.map((option) => /* @__PURE__ */ jsx(SelectItem, { id: option.value, isDisabled: option.disabled, children: option.label }, option.value)) : children }) })
  ] });
}
function SelectItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsx(
    ListBoxItem,
    {
      className: cn(
        "relative flex w-full cursor-default select-none items-center rounded py-1.5 pl-8 pr-2 text-sm outline-none",
        "text-[hsl(var(--foreground))]",
        "rac-focused:bg-[hsl(var(--accent))] rac-focused:text-[hsl(var(--accent-foreground))]",
        "rac-disabled:pointer-events-none rac-disabled:opacity-50",
        "rac-selected:font-medium",
        className
      ),
      ...props,
      children: (renderProps) => /* @__PURE__ */ jsxs(Fragment, { children: [
        renderProps.isSelected && /* @__PURE__ */ jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx("svg", { width: "12", height: "10", viewBox: "0 0 12 10", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 5L4 8L11 1", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        children
      ] })
    }
  );
}
Select.displayName = "Select";
SelectItem.displayName = "SelectItem";
function Dialog({
  trigger,
  title,
  description,
  children,
  className,
  isOpen,
  onOpenChange
}) {
  return /* @__PURE__ */ jsxs(DialogTrigger, { isOpen, onOpenChange, children: [
    trigger,
    /* @__PURE__ */ jsx(ModalOverlay, { className: cn(
      "fixed inset-0 z-50 bg-black/80",
      "entering:animate-in entering:fade-in-0",
      "exiting:animate-out exiting:fade-out-0"
    ), children: /* @__PURE__ */ jsx(Modal, { className: cn(
      "fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%]",
      "w-full max-w-lg rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-lg",
      "entering:animate-in entering:fade-in-0 entering:zoom-in-95 entering:slide-in-from-left-1/2 entering:slide-in-from-top-[48%]",
      "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95 exiting:slide-out-to-left-1/2 exiting:slide-out-to-top-[48%]",
      className
    ), children: /* @__PURE__ */ jsxs(Dialog$1, { className: "outline-none", children: [
      title && /* @__PURE__ */ jsx(Heading, { slot: "title", className: "text-lg font-semibold text-[hsl(var(--foreground))]", children: title }),
      description && /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm text-[hsl(var(--muted-foreground))]", children: description }),
      /* @__PURE__ */ jsx("div", { className: "mt-4", children })
    ] }) }) })
  ] });
}
Dialog.displayName = "Dialog";
function Tooltip({ children, content, className, delay = 700, ...props }) {
  return /* @__PURE__ */ jsxs(TooltipTrigger, { delay, children: [
    children,
    /* @__PURE__ */ jsxs(
      Tooltip$1,
      {
        className: cn(
          "z-50 rounded-[var(--radius)] bg-[hsl(var(--foreground))] px-3 py-1.5 text-xs text-[hsl(var(--background))]",
          "entering:animate-in entering:fade-in-0 entering:zoom-in-95",
          "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95",
          className
        ),
        ...props,
        children: [
          /* @__PURE__ */ jsx(OverlayArrow, { children: /* @__PURE__ */ jsx("svg", { width: 8, height: 8, viewBox: "0 0 8 8", className: "fill-[hsl(var(--foreground))]", children: /* @__PURE__ */ jsx("path", { d: "M0 0 L4 4 L8 0" }) }) }),
          content
        ]
      }
    )
  ] });
}
Tooltip.displayName = "Tooltip";
var avatarSizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg"
};
var Avatar = React2.forwardRef(
  ({ className, src, alt, fallback, size = "md", ...props }, ref) => {
    const [imgError, setImgError] = React2.useState(false);
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref,
        className: cn(
          "relative flex shrink-0 overflow-hidden rounded-full bg-[hsl(var(--muted))]",
          avatarSizes[size],
          className
        ),
        ...props,
        children: src && !imgError ? /* @__PURE__ */ jsx(
          "img",
          {
            src,
            alt: alt ?? "",
            className: "aspect-square h-full w-full object-cover",
            onError: () => setImgError(true)
          }
        ) : /* @__PURE__ */ jsx("span", { className: "flex h-full w-full items-center justify-center font-medium text-[hsl(var(--muted-foreground))]", children: fallback ? fallback.slice(0, 2).toUpperCase() : alt ? alt.slice(0, 2).toUpperCase() : "?" })
      }
    );
  }
);
Avatar.displayName = "Avatar";
function Tabs({ tabs, className, listClassName, children, ...props }) {
  return /* @__PURE__ */ jsx(Tabs$1, { className: cn("flex flex-col gap-2", className), ...props, children: tabs ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(TabList, { className: cn(
      "inline-flex h-10 items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--muted))] p-1",
      "text-[hsl(var(--muted-foreground))]",
      listClassName
    ), children: tabs.map((tab) => /* @__PURE__ */ jsx(
      Tab,
      {
        id: tab.id,
        isDisabled: tab.disabled,
        className: cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded px-3 py-1.5",
          "text-sm font-medium transition-all",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "rac-selected:bg-[hsl(var(--background))] rac-selected:text-[hsl(var(--foreground))] rac-selected:shadow-sm"
        ),
        children: tab.label
      },
      tab.id
    )) }),
    tabs.map((tab) => /* @__PURE__ */ jsx(
      TabPanel,
      {
        id: tab.id,
        className: "mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
        children: tab.content
      },
      tab.id
    ))
  ] }) : children });
}
Tabs.displayName = "Tabs";

// src/themes/default.ts
var defaultTheme = {
  name: "default",
  displayName: "Default",
  colors: {
    light: {
      primary: "hsl(221.2 83.2% 53.3%)",
      primaryForeground: "hsl(210 40% 98%)",
      secondary: "hsl(210 40% 96.1%)",
      secondaryForeground: "hsl(222.2 47.4% 11.2%)",
      background: "hsl(0 0% 100%)",
      foreground: "hsl(222.2 84% 4.9%)",
      muted: "hsl(210 40% 96.1%)",
      mutedForeground: "hsl(215.4 16.3% 46.9%)",
      accent: "hsl(210 40% 96.1%)",
      accentForeground: "hsl(222.2 47.4% 11.2%)",
      destructive: "hsl(0 84.2% 60.2%)",
      destructiveForeground: "hsl(210 40% 98%)",
      border: "hsl(214.3 31.8% 91.4%)",
      input: "hsl(214.3 31.8% 91.4%)",
      ring: "hsl(221.2 83.2% 53.3%)",
      radius: "0.5rem"
    },
    dark: {
      primary: "hsl(217.2 91.2% 59.8%)",
      primaryForeground: "hsl(222.2 47.4% 11.2%)",
      secondary: "hsl(217.2 32.6% 17.5%)",
      secondaryForeground: "hsl(210 40% 98%)",
      background: "hsl(222.2 84% 4.9%)",
      foreground: "hsl(210 40% 98%)",
      muted: "hsl(217.2 32.6% 17.5%)",
      mutedForeground: "hsl(215 20.2% 65.1%)",
      accent: "hsl(217.2 32.6% 17.5%)",
      accentForeground: "hsl(210 40% 98%)",
      destructive: "hsl(0 62.8% 30.6%)",
      destructiveForeground: "hsl(210 40% 98%)",
      border: "hsl(217.2 32.6% 17.5%)",
      input: "hsl(217.2 32.6% 17.5%)",
      ring: "hsl(224.3 76.3% 48%)",
      radius: "0.5rem"
    }
  },
  cssVars: {
    light: {
      "--background": "0 0% 100%",
      "--foreground": "222.2 84% 4.9%",
      "--primary": "221.2 83.2% 53.3%",
      "--primary-foreground": "210 40% 98%",
      "--secondary": "210 40% 96.1%",
      "--secondary-foreground": "222.2 47.4% 11.2%",
      "--muted": "210 40% 96.1%",
      "--muted-foreground": "215.4 16.3% 46.9%",
      "--accent": "210 40% 96.1%",
      "--accent-foreground": "222.2 47.4% 11.2%",
      "--destructive": "0 84.2% 60.2%",
      "--destructive-foreground": "210 40% 98%",
      "--border": "214.3 31.8% 91.4%",
      "--input": "214.3 31.8% 91.4%",
      "--ring": "221.2 83.2% 53.3%",
      "--radius": "0.5rem"
    },
    dark: {
      "--background": "222.2 84% 4.9%",
      "--foreground": "210 40% 98%",
      "--primary": "217.2 91.2% 59.8%",
      "--primary-foreground": "222.2 47.4% 11.2%",
      "--secondary": "217.2 32.6% 17.5%",
      "--secondary-foreground": "210 40% 98%",
      "--muted": "217.2 32.6% 17.5%",
      "--muted-foreground": "215 20.2% 65.1%",
      "--accent": "217.2 32.6% 17.5%",
      "--accent-foreground": "210 40% 98%",
      "--destructive": "0 62.8% 30.6%",
      "--destructive-foreground": "210 40% 98%",
      "--border": "217.2 32.6% 17.5%",
      "--input": "217.2 32.6% 17.5%",
      "--ring": "224.3 76.3% 48%",
      "--radius": "0.5rem"
    }
  }
};

// src/themes/neutral.ts
var neutralTheme = {
  name: "neutral",
  displayName: "Neutral",
  colors: {
    light: {
      primary: "hsl(0 0% 9%)",
      primaryForeground: "hsl(0 0% 98%)",
      secondary: "hsl(0 0% 96%)",
      secondaryForeground: "hsl(0 0% 9%)",
      background: "hsl(0 0% 100%)",
      foreground: "hsl(0 0% 9%)",
      muted: "hsl(0 0% 96%)",
      mutedForeground: "hsl(0 0% 45%)",
      accent: "hsl(0 0% 96%)",
      accentForeground: "hsl(0 0% 9%)",
      destructive: "hsl(0 72% 51%)",
      destructiveForeground: "hsl(0 0% 98%)",
      border: "hsl(0 0% 89.8%)",
      input: "hsl(0 0% 89.8%)",
      ring: "hsl(0 0% 9%)",
      radius: "0.5rem"
    },
    dark: {
      primary: "hsl(0 0% 98%)",
      primaryForeground: "hsl(0 0% 9%)",
      secondary: "hsl(0 0% 14.9%)",
      secondaryForeground: "hsl(0 0% 98%)",
      background: "hsl(0 0% 3.9%)",
      foreground: "hsl(0 0% 98%)",
      muted: "hsl(0 0% 14.9%)",
      mutedForeground: "hsl(0 0% 63.9%)",
      accent: "hsl(0 0% 14.9%)",
      accentForeground: "hsl(0 0% 98%)",
      destructive: "hsl(0 62.8% 30.6%)",
      destructiveForeground: "hsl(0 0% 98%)",
      border: "hsl(0 0% 14.9%)",
      input: "hsl(0 0% 14.9%)",
      ring: "hsl(0 0% 83.1%)",
      radius: "0.5rem"
    }
  },
  cssVars: {
    light: {
      "--background": "0 0% 100%",
      "--foreground": "0 0% 9%",
      "--primary": "0 0% 9%",
      "--primary-foreground": "0 0% 98%",
      "--secondary": "0 0% 96%",
      "--secondary-foreground": "0 0% 9%",
      "--muted": "0 0% 96%",
      "--muted-foreground": "0 0% 45%",
      "--accent": "0 0% 96%",
      "--accent-foreground": "0 0% 9%",
      "--destructive": "0 72% 51%",
      "--destructive-foreground": "0 0% 98%",
      "--border": "0 0% 89.8%",
      "--input": "0 0% 89.8%",
      "--ring": "0 0% 9%",
      "--radius": "0.5rem"
    },
    dark: {
      "--background": "0 0% 3.9%",
      "--foreground": "0 0% 98%",
      "--primary": "0 0% 98%",
      "--primary-foreground": "0 0% 9%",
      "--secondary": "0 0% 14.9%",
      "--secondary-foreground": "0 0% 98%",
      "--muted": "0 0% 14.9%",
      "--muted-foreground": "0 0% 63.9%",
      "--accent": "0 0% 14.9%",
      "--accent-foreground": "0 0% 98%",
      "--destructive": "0 62.8% 30.6%",
      "--destructive-foreground": "0 0% 98%",
      "--border": "0 0% 14.9%",
      "--input": "0 0% 14.9%",
      "--ring": "0 0% 83.1%",
      "--radius": "0.5rem"
    }
  }
};

// src/themes/index.ts
var themes = {
  default: defaultTheme,
  neutral: neutralTheme
};
var themeNames = Object.keys(themes);
var twMerge2 = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-xs", "display-sm", "display-md", "display-lg", "display-xl", "display-2xl"]
    }
  }
});
var cx = twMerge2;
function sortCx(classes) {
  return classes;
}

// src/utils/is-react-component.ts
var isFunctionComponent = (component) => {
  return typeof component === "function";
};
var isClassComponent = (component) => {
  return typeof component === "function" && component.prototype && (!!component.prototype.isReactComponent || !!component.prototype.render);
};
var isForwardRefComponent = (component) => {
  return typeof component === "object" && component !== null && component.$$typeof.toString() === "Symbol(react.forward_ref)";
};
var isReactComponent = (component) => {
  return isFunctionComponent(component) || isForwardRefComponent(component) || isClassComponent(component);
};
var screens = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
};
var useBreakpoint = (size) => {
  const [matches, setMatches] = useState(typeof window !== "undefined" ? window.matchMedia(`(min-width: ${screens[size]})`).matches : true);
  useEffect(() => {
    const breakpoint = window.matchMedia(`(min-width: ${screens[size]})`);
    setMatches(breakpoint.matches);
    const handleChange = (value) => setMatches(value.matches);
    breakpoint.addEventListener("change", handleChange);
    return () => breakpoint.removeEventListener("change", handleChange);
  }, [size]);
  return matches;
};
var DEFAULT_TIMEOUT = 2e3;
var useClipboard = () => {
  const [copied, setCopied] = useState(false);
  const fallback = (text, id) => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "absolute";
      textArea.style.left = "-99999px";
      document.body.appendChild(textArea);
      textArea.select();
      const success = document.execCommand("copy");
      textArea.remove();
      setCopied(id || true);
      setTimeout(() => setCopied(false), DEFAULT_TIMEOUT);
      return success ? { success: true } : { success: false, error: new Error("execCommand returned false") };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err : new Error("Fallback copy failed")
      };
    }
  };
  const copy = useCallback(async (text, id) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(id || true);
        setTimeout(() => setCopied(false), DEFAULT_TIMEOUT);
        return { success: true };
      } catch {
        return fallback(text, id);
      }
    }
    return fallback(text, id);
  }, []);
  return { copied, copy };
};

export { Avatar, Badge, Button, Checkbox, Dialog, Input, Select, SelectItem, Switch, Tabs, Tooltip, cn, cx, defaultTheme, isClassComponent, isForwardRefComponent, isFunctionComponent, isReactComponent, neutralTheme, sortCx, themeNames, themes, useBreakpoint, useClipboard };
//# sourceMappingURL=index.mjs.map
//# sourceMappingURL=index.mjs.map