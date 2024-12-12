'use strict';

var tailwindMerge = require('tailwind-merge');
var icons = require('@untitledui/icons');
var React3 = require('react');
var reactAriaComponents = require('react-aria-components');
var jsxRuntime = require('react/jsx-runtime');
var utils = require('@react-aria/utils');
var reactHookForm = require('react-hook-form');
var clsx = require('clsx');
var react = require('motion/react');
var QRCodeStyling = require('qr-code-styling');
var ReactCrop = require('react-image-crop');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

var React3__default = /*#__PURE__*/_interopDefault(React3);
var QRCodeStyling__default = /*#__PURE__*/_interopDefault(QRCodeStyling);
var ReactCrop__default = /*#__PURE__*/_interopDefault(ReactCrop);

// src/utils/cx.ts
var twMerge = tailwindMerge.extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-xs", "display-sm", "display-md", "display-lg", "display-xl", "display-2xl"]
    }
  }
});
var cx = twMerge;
function sortCx(classes) {
  return classes;
}
var Tooltip = ({
  title,
  description,
  children,
  arrow = false,
  delay = 300,
  closeDelay = 0,
  trigger,
  isDisabled,
  isOpen,
  defaultOpen,
  offset = 6,
  crossOffset,
  placement = "top",
  onOpenChange,
  ...tooltipProps
}) => {
  const isTopOrBottomLeft = [
    "top left",
    "top end",
    "bottom left",
    "bottom end"
  ].includes(placement);
  const isTopOrBottomRight = [
    "top right",
    "top start",
    "bottom right",
    "bottom start"
  ].includes(placement);
  const calculatedCrossOffset = isTopOrBottomLeft ? -12 : isTopOrBottomRight ? 12 : 0;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    reactAriaComponents.TooltipTrigger,
    {
      ...{
        trigger,
        delay,
        closeDelay,
        isDisabled,
        isOpen,
        defaultOpen,
        onOpenChange
      },
      children: [
        children,
        /* @__PURE__ */ jsxRuntime.jsx(
          reactAriaComponents.Tooltip,
          {
            ...tooltipProps,
            offset,
            placement,
            crossOffset: crossOffset ?? calculatedCrossOffset,
            className: ({ isEntering, isExiting }) => cx(
              isEntering && "ease-out animate-in",
              isExiting && "ease-in animate-out"
            ),
            children: ({ isEntering, isExiting }) => /* @__PURE__ */ jsxRuntime.jsxs(
              "div",
              {
                className: cx(
                  "z-50 flex max-w-xs origin-(--trigger-anchor-point) flex-col items-start gap-1 rounded-lg bg-primary-solid px-3 shadow-lg will-change-transform",
                  description ? "py-3" : "py-2",
                  isEntering && "ease-out animate-in fade-in zoom-in-95 in-placement-left:slide-in-from-right-0.5 in-placement-right:slide-in-from-left-0.5 in-placement-top:slide-in-from-bottom-0.5 in-placement-bottom:slide-in-from-top-0.5",
                  isExiting && "ease-in animate-out fade-out zoom-out-95 in-placement-left:slide-out-to-right-0.5 in-placement-right:slide-out-to-left-0.5 in-placement-top:slide-out-to-bottom-0.5 in-placement-bottom:slide-out-to-top-0.5"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs font-semibold text-white", children: title }),
                  description && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs font-medium text-tooltip-supporting-text", children: description }),
                  arrow && /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.OverlayArrow, { children: /* @__PURE__ */ jsxRuntime.jsx(
                    "svg",
                    {
                      viewBox: "0 0 100 100",
                      className: "size-2.5 fill-bg-primary-solid in-placement-left:-rotate-90 in-placement-right:rotate-90 in-placement-top:rotate-0 in-placement-bottom:rotate-180",
                      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0,0 L35.858,35.858 Q50,50 64.142,35.858 L100,0 Z" })
                    }
                  ) })
                ]
              }
            )
          }
        )
      ]
    }
  );
};
var TooltipTrigger = ({
  children,
  className,
  ...buttonProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Button,
    {
      ...buttonProps,
      className: (values) => cx(
        "h-max w-max outline-hidden",
        typeof className === "function" ? className(values) : className
      ),
      children
    }
  );
};
var sizes = {
  xs: "size-1.5",
  sm: "size-2",
  md: "size-2.5",
  lg: "size-3",
  xl: "size-3.5",
  "2xl": "size-4",
  "3xl": "size-4.5",
  "4xl": "size-5"
};
var AvatarOnlineIndicator = ({ size, status, className }) => /* @__PURE__ */ jsxRuntime.jsx(
  "span",
  {
    className: cx(
      "absolute right-0 bottom-0 flex justify-center rounded-full ring-[1.5px] ring-bg-primary",
      status === "online" ? "bg-fg-success-secondary" : "bg-utility-neutral-300",
      sizes[size],
      className
    ),
    style: {
      backgroundImage: "radial-gradient(43.75% 43.75% at 50% 28.75%, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(50% 50% at 50% 50%, rgba(255, 255, 255, 0.00) 74.66%, rgba(255, 255, 255, 0.18) 100%), radial-gradient(75% 75% at 50% 0%, rgba(255, 255, 255, 0.00) 0%, rgba(255, 255, 255, 0.00) 50%, rgba(255, 255, 255, 0.08) 99%, rgba(255, 255, 255, 0.00) 100%)"
    },
    children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 7.2 2.85", fill: "none", className: "mt-[10%] h-[20%] w-[60%]", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: "M7.2 1.83107C7.2 2.84235 5.58823 2.19729 3.6 2.19729C1.61177 2.19729 0 2.84235 0 1.83107C0 0.8198 1.61177 0 3.6 0C5.58823 0 7.2 0.8198 7.2 1.83107Z",
          fill: "url(#reflection-gradient)",
          fillOpacity: "0.4"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx("defs", { children: /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "reflection-gradient", x1: "3.6", y1: "0", x2: "3.6", y2: "2.4", gradientUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0.1" })
      ] }) })
    ] })
  }
);
var sizes2 = {
  xs: "size-2.5",
  sm: "size-3",
  md: "size-3.5",
  lg: "size-4",
  xl: "size-4.5",
  "2xl": "size-5",
  "3xl": "size-6",
  "4xl": "size-8"
};
var VerifiedTick = ({ size, className }) => /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: cx("z-10 text-utility-blue-500", sizes2[size], className), viewBox: "0 0 10 10", fill: "none", children: [
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M7.72237 1.77098C7.81734 2.00068 7.99965 2.18326 8.2292 2.27858L9.03413 2.61199C9.26384 2.70714 9.44635 2.88965 9.5415 3.11936C9.63665 3.34908 9.63665 3.60718 9.5415 3.83689L9.20833 4.64125C9.11313 4.87106 9.113 5.12943 9.20863 5.35913L9.54122 6.16325C9.58839 6.27702 9.61268 6.39897 9.6127 6.52214C9.61272 6.6453 9.58847 6.76726 9.54134 6.88105C9.4942 6.99484 9.42511 7.09823 9.33801 7.18531C9.2509 7.27238 9.14749 7.34144 9.03369 7.38854L8.22934 7.72171C7.99964 7.81669 7.81706 7.99899 7.72174 8.22855L7.38833 9.03348C7.29318 9.26319 7.11067 9.4457 6.88096 9.54085C6.65124 9.636 6.39314 9.636 6.16343 9.54085L5.35907 9.20767C5.12935 9.11276 4.87134 9.11295 4.64177 9.20821L3.83684 9.54115C3.60725 9.63608 3.34937 9.636 3.11984 9.54092C2.89032 9.44585 2.70791 9.26356 2.6127 9.03409L2.27918 8.22892C2.18421 7.99923 2.0019 7.81665 1.77235 7.72133L0.967421 7.38792C0.737807 7.29281 0.555355 7.11041 0.460169 6.88083C0.364983 6.65125 0.364854 6.39327 0.45981 6.16359L0.792984 5.35924C0.8879 5.12952 0.887707 4.87151 0.792445 4.64193L0.459749 3.83642C0.41258 3.72265 0.388291 3.60069 0.388272 3.47753C0.388252 3.35436 0.412501 3.2324 0.459634 3.11861C0.506767 3.00482 0.57586 2.90144 0.662965 2.81436C0.75007 2.72728 0.853479 2.65822 0.967283 2.61113L1.77164 2.27795C2.00113 2.18306 2.1836 2.00099 2.27899 1.7717L2.6124 0.966768C2.70755 0.737054 2.89006 0.554547 3.11978 0.459397C3.34949 0.364246 3.60759 0.364246 3.83731 0.459397L4.64166 0.792571C4.87138 0.887487 5.12939 0.887293 5.35897 0.792031L6.16424 0.459913C6.39392 0.364816 6.65197 0.364836 6.88164 0.459968C7.11131 0.555099 7.29379 0.737554 7.38895 0.967208L7.72247 1.77238L7.72237 1.77098Z",
      className: "fill-current"
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M6.95829 3.68932C7.02509 3.58439 7.04747 3.45723 7.02051 3.3358C6.99356 3.21437 6.91946 3.10862 6.81454 3.04182C6.70961 2.97502 6.58245 2.95264 6.46102 2.97959C6.33959 3.00655 6.23384 3.08064 6.16704 3.18557L4.33141 6.06995L3.49141 5.01995C3.41375 4.92281 3.30069 4.8605 3.17709 4.84673C3.05349 4.83296 2.92949 4.86885 2.83235 4.94651C2.73522 5.02417 2.67291 5.13723 2.65914 5.26083C2.64536 5.38443 2.68125 5.50843 2.75891 5.60557L4.00891 7.16807C4.0555 7.22638 4.11533 7.27271 4.18344 7.30323C4.25154 7.33375 4.32595 7.34757 4.40047 7.34353C4.47499 7.3395 4.54747 7.31773 4.61188 7.28004C4.67629 7.24234 4.73077 7.18981 4.77079 7.12682L6.95829 3.68932Z",
      fill: "white"
    }
  )
] });
var AvatarCount = ({ count, className }) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("absolute right-0 bottom-0 p-px", className), children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex size-3.5 items-center justify-center rounded-full bg-fg-error-primary text-center text-[10px] leading-[13px] font-bold text-white", children: count }) });
var styles = {
  xs: {
    root: "size-6",
    rootWithBorder: "p-px",
    initials: "text-xs font-semibold",
    icon: "size-4"
  },
  sm: {
    root: "size-8",
    rootWithBorder: "p-px",
    initials: "text-sm font-semibold",
    icon: "size-5"
  },
  md: {
    root: "size-10",
    rootWithBorder: "p-px",
    initials: "text-md font-semibold",
    icon: "size-6"
  },
  lg: {
    root: "size-12",
    rootWithBorder: "p-[1.5px]",
    initials: "text-lg font-semibold",
    icon: "size-7"
  },
  xl: {
    root: "size-14",
    rootWithBorder: "p-0.5",
    initials: "text-xl font-semibold",
    icon: "size-8"
  },
  "2xl": {
    root: "size-16",
    rootWithBorder: "p-0.5",
    initials: "text-display-xs font-semibold",
    icon: "size-8"
  }
};
var Avatar = ({
  size = "md",
  src,
  alt,
  initials,
  placeholder,
  placeholderIcon: PlaceholderIcon,
  border,
  badge,
  status,
  verified,
  count,
  focusable = false,
  rounded = true,
  className,
  contentClassName
}) => {
  const [isFailed, setIsFailed] = React3.useState(false);
  const canShowImage = src && !isFailed;
  const renderMainContent = () => {
    if (canShowImage) {
      return /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          "data-avatar-img": true,
          className: "size-full object-cover",
          src,
          alt,
          onError: () => setIsFailed(true)
        }
      );
    }
    if (initials) {
      return /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("text-quaternary", styles[size].initials), children: initials });
    }
    if (PlaceholderIcon) {
      return /* @__PURE__ */ jsxRuntime.jsx(
        PlaceholderIcon,
        {
          className: cx("text-fg-quaternary", styles[size].icon)
        }
      );
    }
    return placeholder || /* @__PURE__ */ jsxRuntime.jsx(icons.User01, { className: cx("text-fg-quaternary", styles[size].icon) });
  };
  const renderBadgeContent = () => {
    if (status) {
      return /* @__PURE__ */ jsxRuntime.jsx(AvatarOnlineIndicator, { status, size });
    }
    if (verified) {
      return /* @__PURE__ */ jsxRuntime.jsx(
        VerifiedTick,
        {
          size,
          className: cx(
            "absolute right-0 bottom-0",
            size === "xs" && "-right-px -bottom-px"
          )
        }
      );
    }
    if (count) {
      return /* @__PURE__ */ jsxRuntime.jsx(AvatarCount, { count });
    }
    return badge;
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      "data-avatar": true,
      className: cx(
        "relative inline-flex shrink-0 rounded-[7px]",
        rounded && "rounded-full",
        // Focus styles
        focusable && "outline-transparent group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring",
        border && "ring-1 ring-secondary_alt",
        border && styles[size].rootWithBorder,
        styles[size].root,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: cx(
              "relative inline-flex size-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-tertiary outline-[0.5px] -outline-offset-[0.5px] outline-black/16 before:inset-[0.5px]",
              rounded && "rounded-full",
              canShowImage && size !== "xs" && "before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]",
              contentClassName
            ),
            children: renderMainContent()
          }
        ),
        renderBadgeContent()
      ]
    }
  );
};
var styles2 = {
  sm: { title: "text-sm ", subtitle: "text-xs" },
  md: { title: "text-sm ", subtitle: "text-sm" },
  lg: { title: "text-md ", subtitle: "text-md" }
};
var AvatarLabelGroup = ({
  title,
  subtitle,
  className,
  rounded,
  avatarClassName,
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "figure",
    {
      className: cx("group flex min-w-0 flex-1 items-center gap-2", className),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(Avatar, { border: true, rounded, className: avatarClassName, ...props }),
        /* @__PURE__ */ jsxRuntime.jsxs("figcaption", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "p",
            {
              className: cx("font-semibold text-primary", styles2[props.size].title),
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "p",
            {
              className: cx("truncate text-tertiary", styles2[props.size].subtitle),
              children: subtitle
            }
          )
        ] })
      ]
    }
  );
};

// src/themes/agency-os.ts
var agencyOsTheme = {
  name: "agency-os",
  displayName: "Agency OS",
  colors: {
    light: {
      // Teal primary - professional yet distinctive
      primary: "hsl(168 76% 36%)",
      primaryForeground: "hsl(0 0% 100%)",
      // Warm gray secondary for balance
      secondary: "hsl(220 14% 96%)",
      secondaryForeground: "hsl(220 20% 18%)",
      // Clean white background with subtle warm undertone
      background: "hsl(0 0% 100%)",
      foreground: "hsl(220 20% 12%)",
      // Muted grays with slight warmth
      muted: "hsl(220 14% 96%)",
      mutedForeground: "hsl(220 10% 46%)",
      // Accent matches primary but lighter
      accent: "hsl(168 50% 94%)",
      accentForeground: "hsl(168 76% 28%)",
      // Warm destructive red
      destructive: "hsl(0 72% 51%)",
      destructiveForeground: "hsl(0 0% 100%)",
      // Subtle borders
      border: "hsl(220 13% 90%)",
      input: "hsl(220 13% 90%)",
      ring: "hsl(168 76% 36%)",
      radius: "0.625rem"
    },
    dark: {
      // Brighter teal for dark mode visibility
      primary: "hsl(168 70% 45%)",
      primaryForeground: "hsl(220 20% 6%)",
      // Muted dark secondary
      secondary: "hsl(220 18% 18%)",
      secondaryForeground: "hsl(220 14% 96%)",
      // Rich dark background
      background: "hsl(220 20% 6%)",
      foreground: "hsl(220 14% 96%)",
      // Dark muted colors
      muted: "hsl(220 18% 14%)",
      mutedForeground: "hsl(220 10% 56%)",
      // Subtle accent in dark mode
      accent: "hsl(168 30% 14%)",
      accentForeground: "hsl(168 70% 55%)",
      // Softer destructive for dark mode
      destructive: "hsl(0 62% 45%)",
      destructiveForeground: "hsl(0 0% 100%)",
      // Subtle dark borders
      border: "hsl(220 18% 18%)",
      input: "hsl(220 18% 18%)",
      ring: "hsl(168 70% 45%)",
      radius: "0.625rem"
    }
  },
  cssVars: {
    light: {
      "--background": "0 0% 100%",
      "--foreground": "220 20% 12%",
      "--primary": "168 76% 36%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "220 14% 96%",
      "--secondary-foreground": "220 20% 18%",
      "--muted": "220 14% 96%",
      "--muted-foreground": "220 10% 46%",
      "--accent": "168 50% 94%",
      "--accent-foreground": "168 76% 28%",
      "--destructive": "0 72% 51%",
      "--destructive-foreground": "0 0% 100%",
      "--border": "220 13% 90%",
      "--input": "220 13% 90%",
      "--ring": "168 76% 36%",
      "--radius": "0.625rem",
      // Additional semantic colors for proposals
      "--success": "152 76% 36%",
      "--success-foreground": "0 0% 100%",
      "--warning": "38 92% 50%",
      "--warning-foreground": "38 92% 15%",
      "--info": "200 98% 39%",
      "--info-foreground": "0 0% 100%"
    },
    dark: {
      "--background": "220 20% 6%",
      "--foreground": "220 14% 96%",
      "--primary": "168 70% 45%",
      "--primary-foreground": "220 20% 6%",
      "--secondary": "220 18% 18%",
      "--secondary-foreground": "220 14% 96%",
      "--muted": "220 18% 14%",
      "--muted-foreground": "220 10% 56%",
      "--accent": "168 30% 14%",
      "--accent-foreground": "168 70% 55%",
      "--destructive": "0 62% 45%",
      "--destructive-foreground": "0 0% 100%",
      "--border": "220 18% 18%",
      "--input": "220 18% 18%",
      "--ring": "168 70% 45%",
      "--radius": "0.625rem",
      // Additional semantic colors for proposals
      "--success": "152 60% 40%",
      "--success-foreground": "0 0% 100%",
      "--warning": "38 80% 50%",
      "--warning-foreground": "38 80% 10%",
      "--info": "200 80% 50%",
      "--info-foreground": "0 0% 100%"
    }
  }
};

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
  "agency-os": agencyOsTheme,
  default: defaultTheme,
  neutral: neutralTheme
};
var themeNames = Object.keys(themes);
var initialState = {
  theme: themes.default,
  themeId: "default",
  setTheme: () => null,
  colorMode: "system",
  resolvedColorMode: "light",
  setColorMode: () => null,
  availableThemes: themeNames
};
var ThemeProviderContext = React3.createContext(initialState);
function getSystemColorMode() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function applyThemeToDOM(theme, resolvedMode) {
  const root = window.document.documentElement;
  const cssVars = theme.cssVars[resolvedMode];
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.classList.remove("light", "dark-mode", "dark");
  if (resolvedMode === "dark") {
    root.classList.add("dark-mode", "dark");
  } else {
    root.classList.add("light");
  }
  root.dataset.theme = theme.name;
}
function ThemeProvider({
  children,
  name = "default",
  defaultColorMode = "system",
  storageKey = "ui-color-mode"
}) {
  const [themeId, setThemeId] = React3.useState(name);
  const [colorMode, setColorModeState] = React3.useState(() => {
    if (typeof window === "undefined") return defaultColorMode;
    return localStorage.getItem(storageKey) || defaultColorMode;
  });
  const [systemMode, setSystemMode] = React3.useState(
    getSystemColorMode
  );
  const theme = React3.useMemo(() => themes[themeId] ?? themes.default, [themeId]);
  const resolvedColorMode = React3.useMemo(
    () => colorMode === "system" ? systemMode : colorMode,
    [colorMode, systemMode]
  );
  React3.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => {
      setSystemMode(e.matches ? "dark" : "light");
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);
  React3.useEffect(() => {
    applyThemeToDOM(theme, resolvedColorMode);
  }, [theme, resolvedColorMode]);
  React3.useEffect(() => {
    if (name !== themeId) {
      setThemeId(name);
    }
  }, [name]);
  const setTheme = React3.useCallback((newThemeId) => {
    if (themes[newThemeId]) {
      setThemeId(newThemeId);
    } else {
      console.warn(
        `Theme "${newThemeId}" not found. Available themes: ${themeNames.join(", ")}`
      );
    }
  }, []);
  const setColorMode = React3.useCallback(
    (mode) => {
      localStorage.setItem(storageKey, mode);
      setColorModeState(mode);
    },
    [storageKey]
  );
  const value = React3.useMemo(
    () => ({
      theme,
      themeId,
      setTheme,
      colorMode,
      resolvedColorMode,
      setColorMode,
      availableThemes: themeNames
    }),
    [theme, themeId, setTheme, colorMode, resolvedColorMode, setColorMode]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(ThemeProviderContext.Provider, { value, children });
}
function useTheme() {
  const context = React3.useContext(ThemeProviderContext);
  if (context === void 0) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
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
var baseClasses = {
  light: {
    root: "rounded-full ring-1 ring-inset",
    addon: "rounded-full ring-1 ring-inset"
  },
  modern: {
    root: "rounded-[10px] bg-primary text-secondary shadow-xs ring-1 ring-inset ring-primary hover:bg-secondary",
    addon: "flex items-center rounded-md bg-primary shadow-xs ring-1 ring-inset ring-primary",
    icon: "text-utility-neutral-500"
  }
};
var getSizeClasses = (theme, text, icon) => ({
  leading: {
    md: {
      root: cx("py-1 pr-2 pl-1 text-xs font-medium", !text && !icon && "pr-1"),
      addon: cx(
        "px-2 py-0.5",
        theme === "modern" && "gap-1 px-1.5",
        text && "mr-2"
      ),
      icon: "ml-1 size-4"
    },
    lg: {
      root: cx("py-1 pr-2 pl-1 text-sm font-medium", !text && !icon && "pr-1"),
      addon: cx(
        "px-2.5 py-0.5",
        theme === "modern" && "gap-1.5 px-2",
        text && "mr-2"
      ),
      icon: "ml-1 size-4"
    }
  },
  trailing: {
    md: {
      root: cx(
        "py-1 pr-1 pl-3 text-xs font-medium",
        theme === "modern" && "pl-2.5"
      ),
      addon: cx(
        "py-0.5 pr-1.5 pl-2",
        theme === "modern" && "pr-1.5 pl-2",
        text && "ml-2"
      ),
      icon: "ml-0.5 size-3 stroke-[3px]",
      dot: "mr-1.5"
    },
    lg: {
      root: "py-1 pr-1 pl-3 text-sm font-medium",
      addon: cx(
        "py-0.5 pr-2 pl-2.5",
        theme === "modern" && "pr-1.5 pl-2",
        text && "ml-2"
      ),
      icon: "ml-1 size-3 stroke-[3px]",
      dot: "mr-2"
    }
  }
});
var colorClasses = sortCx({
  light: {
    brand: {
      root: "bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200 hover:bg-utility-brand-100",
      addon: "bg-primary text-current ring-utility-brand-200",
      icon: "text-utility-brand-500"
    },
    gray: {
      root: "bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200 hover:bg-utility-neutral-100",
      addon: "bg-primary text-current ring-utility-neutral-200",
      icon: "text-utility-neutral-500"
    },
    error: {
      root: "bg-utility-red-50 text-utility-red-700 ring-utility-red-200 hover:bg-utility-red-100",
      addon: "bg-primary text-current ring-utility-red-200",
      icon: "text-utility-red-500"
    },
    warning: {
      root: "bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200 hover:bg-utility-yellow-100",
      addon: "bg-primary text-current ring-utility-yellow-200",
      icon: "text-utility-yellow-500"
    },
    success: {
      root: "bg-utility-green-50 text-utility-green-700 ring-utility-green-200 hover:bg-utility-green-100",
      addon: "bg-primary text-current ring-utility-green-200",
      icon: "text-utility-green-500"
    }
  },
  modern: {
    brand: {
      dot: "bg-utility-brand-500 outline-3 -outline-offset-1 outline-utility-brand-100"
    },
    gray: {
      dot: "bg-utility-neutral-500 outline-3 -outline-offset-1 outline-utility-neutral-100"
    },
    error: {
      dot: "bg-utility-red-500 outline-3 -outline-offset-1 outline-utility-red-100"
    },
    warning: {
      dot: "bg-utility-yellow-500 outline-3 -outline-offset-1 outline-utility-yellow-100"
    },
    success: {
      dot: "bg-utility-green-500 outline-3 -outline-offset-1 outline-utility-green-100"
    }
  }
});
var BadgeGroup = ({
  children,
  addonText,
  size = "md",
  color = "brand",
  theme = "light",
  align = "leading",
  className,
  iconTrailing: IconTrailing = icons.ArrowRight
}) => {
  const colors = colorClasses[theme][color];
  const sizes13 = getSizeClasses(theme, !!children, !!IconTrailing)[align][size];
  const rootClasses = cx(
    "inline-flex w-max cursor-pointer items-center transition duration-100 ease-linear",
    baseClasses[theme].root,
    sizes13.root,
    colors.root,
    className
  );
  const addonClasses = cx(
    "inline-flex items-center",
    baseClasses[theme].addon,
    sizes13.addon,
    colors.addon
  );
  const dotClasses = cx(
    "inline-block size-2 shrink-0 rounded-full",
    sizes13.dot,
    colors.dot
  );
  const iconClasses = cx(baseClasses[theme].icon, sizes13.icon, colors.icon);
  if (align === "trailing") {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: rootClasses, children: [
      theme === "modern" && /* @__PURE__ */ jsxRuntime.jsx("span", { className: dotClasses }),
      children,
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: addonClasses, children: [
        addonText,
        isReactComponent(IconTrailing) && /* @__PURE__ */ jsxRuntime.jsx(IconTrailing, { className: iconClasses }),
        React3.isValidElement(IconTrailing) && IconTrailing
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: rootClasses, children: [
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: addonClasses, children: [
      theme === "modern" && /* @__PURE__ */ jsxRuntime.jsx("span", { className: dotClasses }),
      addonText
    ] }),
    children,
    isReactComponent(IconTrailing) && /* @__PURE__ */ jsxRuntime.jsx(IconTrailing, { className: iconClasses }),
    React3.isValidElement(IconTrailing) && IconTrailing
  ] });
};
var styles3 = sortCx({
  common: {
    root: [
      "group relative inline-flex h-max cursor-pointer items-center justify-center whitespace-nowrap outline-brand transition duration-100 ease-linear before:absolute focus-visible:outline-2 focus-visible:outline-offset-2",
      // When button is used within `InputGroup`
      "in-data-input-wrapper:shadow-xs in-data-input-wrapper:focus:!z-50 in-data-input-wrapper:in-data-leading:-mr-px in-data-input-wrapper:in-data-leading:rounded-r-none in-data-input-wrapper:in-data-leading:before:rounded-r-none in-data-input-wrapper:in-data-trailing:-ml-px in-data-input-wrapper:in-data-trailing:rounded-l-none in-data-input-wrapper:in-data-trailing:before:rounded-l-none",
      // Disabled styles
      "disabled:cursor-not-allowed disabled:opacity-50 in-data-input-wrapper:disabled:opacity-100",
      // Same as `icon` but for SSR icons that cannot be passed to the client as functions.
      "*:data-icon:pointer-events-none *:data-icon:size-5 *:data-icon:shrink-0 *:data-icon:transition-inherit-all"
    ].join(" "),
    icon: "pointer-events-none size-5 shrink-0 transition-inherit-all"
  },
  sizes: {
    xs: {
      root: [
        "gap-1 rounded-lg px-2.5 py-1.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2",
        "in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5",
        "*:data-icon:size-4 *:data-icon:stroke-[2.25px]"
      ].join(" "),
      linkRoot: "gap-1 *:data-text:underline-offset-3"
    },
    sm: {
      root: [
        "gap-1 rounded-lg px-3 py-2 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2",
        "in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5"
      ].join(" "),
      linkRoot: "gap-1 *:data-text:underline-offset-3"
    },
    md: {
      root: [
        "gap-1 rounded-lg px-3.5 py-2.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2.5",
        "in-data-input-wrapper:gap-1.5 in-data-input-wrapper:px-4 in-data-input-wrapper:text-md in-data-input-wrapper:data-icon-only:p-3"
      ].join(" "),
      linkRoot: "gap-1 *:data-text:underline-offset-4"
    },
    lg: {
      root: "gap-1.5 rounded-lg px-4 py-2.5 text-md font-semibold before:rounded-[7px] data-icon-only:p-3",
      linkRoot: "gap-1.5 *:data-text:underline-offset-4"
    },
    xl: {
      root: "gap-1.5 rounded-lg px-4.5 py-3 text-md font-semibold before:rounded-[7px] data-icon-only:p-3.5",
      linkRoot: "gap-1.5 *:data-text:underline-offset-4"
    }
  },
  colors: {
    primary: {
      root: [
        "bg-brand-solid text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset hover:bg-brand-solid_hover data-loading:bg-brand-solid_hover",
        // Inner border gradient
        "before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%",
        // Icon styles
        "*:data-icon:text-white/60 hover:*:data-icon:text-white/70"
      ].join(" ")
    },
    secondary: {
      root: [
        "bg-primary text-secondary shadow-xs-skeuomorphic ring-1 ring-primary ring-inset hover:bg-primary_hover hover:text-secondary_hover data-loading:bg-primary_hover",
        // Icon styles
        "*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover"
      ].join(" ")
    },
    tertiary: {
      root: [
        "text-tertiary hover:bg-primary_hover hover:text-tertiary_hover data-loading:bg-primary_hover",
        // Icon styles
        "*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover"
      ].join(" ")
    },
    "link-color": {
      root: [
        "justify-normal rounded p-0! text-brand-secondary hover:text-brand-secondary_hover",
        // Inner text underline
        "*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-brand-secondary_alt",
        // Icon styles
        "*:data-icon:text-fg-brand-secondary_alt hover:*:data-icon:text-fg-brand-secondary_hover"
      ].join(" ")
    },
    "link-gray": {
      root: [
        "justify-normal rounded p-0! text-tertiary hover:text-tertiary_hover",
        // Inner text underline
        "*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-quaternary",
        // Icon styles
        "*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover"
      ].join(" ")
    },
    "primary-destructive": {
      root: [
        "bg-error-solid text-white shadow-xs-skeuomorphic ring-1 ring-transparent outline-error ring-inset hover:bg-error-solid_hover data-loading:bg-error-solid_hover",
        // Inner border gradient
        "before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%",
        // Icon styles
        "*:data-icon:text-white/60 hover:*:data-icon:text-white/70"
      ].join(" ")
    },
    "secondary-destructive": {
      root: [
        "bg-primary text-error-primary shadow-xs-skeuomorphic ring-1 ring-error_subtle outline-error ring-inset hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary",
        // Icon styles
        "*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary"
      ].join(" ")
    },
    "tertiary-destructive": {
      root: [
        "text-error-primary outline-error hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary",
        // Icon styles
        "*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary"
      ].join(" ")
    },
    "link-destructive": {
      root: [
        "justify-normal rounded p-0! text-error-primary outline-error hover:text-error-primary_hover",
        // Inner text underline
        "*:data-text:underline *:data-text:decoration-transparent *:data-text:underline-offset-2 hover:*:data-text:decoration-current",
        // Icon styles
        "*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary"
      ].join(" ")
    }
  }
});
var Button = ({
  size = "sm",
  color = "primary",
  children,
  className,
  noTextPadding,
  iconLeading: IconLeading,
  iconTrailing: IconTrailing,
  isDisabled: disabled,
  isLoading: loading,
  showTextWhileLoading,
  ...otherProps
}) => {
  const href = "href" in otherProps ? otherProps.href : void 0;
  const Component = href ? reactAriaComponents.Link : reactAriaComponents.Button;
  const isIcon = (IconLeading || IconTrailing) && !children;
  const isLinkType = ["link-gray", "link-color", "link-destructive"].includes(color);
  noTextPadding = isLinkType || noTextPadding;
  let props = {};
  if (href) {
    props = {
      ...otherProps,
      href: disabled ? void 0 : href
    };
  } else {
    props = {
      ...otherProps,
      type: otherProps.type || "button",
      isPending: loading
    };
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Component,
    {
      "data-loading": loading ? true : void 0,
      "data-icon-only": isIcon ? true : void 0,
      ...props,
      isDisabled: disabled,
      className: cx(
        styles3.common.root,
        styles3.sizes[size].root,
        styles3.colors[color].root,
        isLinkType && styles3.sizes[size].linkRoot,
        (loading || href && (disabled || loading)) && "pointer-events-none",
        // If in `loading` state, hide everything except the loading icon (and text if `showTextWhileLoading` is true).
        loading && (showTextWhileLoading ? "[&>*:not([data-icon=loading]):not([data-text])]:hidden" : "[&>*:not([data-icon=loading])]:invisible"),
        className
      ),
      children: [
        React3.isValidElement(IconLeading) && IconLeading,
        isReactComponent(IconLeading) && /* @__PURE__ */ jsxRuntime.jsx(IconLeading, { "data-icon": "leading", className: styles3.common.icon }),
        loading && /* @__PURE__ */ jsxRuntime.jsxs(
          "svg",
          {
            fill: "none",
            "data-icon": "loading",
            viewBox: "0 0 20 20",
            className: cx(styles3.common.icon, !showTextWhileLoading && "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("circle", { className: "stroke-current opacity-30", cx: "10", cy: "10", r: "8", fill: "none", strokeWidth: "2" }),
              /* @__PURE__ */ jsxRuntime.jsx(
                "circle",
                {
                  className: "origin-center animate-spin stroke-current",
                  cx: "10",
                  cy: "10",
                  r: "8",
                  fill: "none",
                  strokeWidth: "2",
                  strokeDasharray: "12.5 50",
                  strokeLinecap: "round"
                }
              )
            ]
          }
        ),
        children && /* @__PURE__ */ jsxRuntime.jsx("span", { "data-text": true, className: cx("transition-inherit-all", !noTextPadding && "px-0.5"), children }),
        React3.isValidElement(IconTrailing) && IconTrailing,
        isReactComponent(IconTrailing) && /* @__PURE__ */ jsxRuntime.jsx(IconTrailing, { "data-icon": "trailing", className: styles3.common.icon })
      ]
    }
  );
};
var styles4 = sortCx({
  common: {
    root: [
      "group/button-group inline-flex h-max cursor-pointer items-center bg-primary font-semibold whitespace-nowrap text-secondary shadow-skeuomorphic ring-1 ring-primary outline-brand transition duration-100 ease-linear ring-inset",
      // Hover and focus styles
      "hover:bg-primary_hover hover:text-secondary_hover focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
      // Disabled styles
      "disabled:cursor-not-allowed disabled:text-secondary/50 disabled:*:opacity-50",
      // Selected styles
      "selected:bg-primary_hover selected:text-secondary_hover"
    ].join(" "),
    icon: "pointer-events-none text-fg-quaternary transition-[inherit] group-hover/button-group:text-fg-quaternary_hover group-selected/button-group:text-fg-quaternary_hover"
  },
  sizes: {
    sm: {
      root: "gap-1.5 px-3.5 py-2 text-sm not-last:pr-[calc(calc(var(--spacing)*3.5)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-3 data-icon-only:px-2.5",
      icon: "size-5"
    },
    md: {
      root: "gap-1.5 px-4 py-2.5 text-sm not-last:pr-[calc(calc(var(--spacing)*4)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-3.5 data-icon-only:px-3",
      icon: "size-5"
    },
    lg: {
      root: "gap-2 px-4.5 py-2.5 text-md not-last:pr-[calc(calc(var(--spacing)*4.5)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-4 data-icon-only:px-3.5",
      icon: "size-5"
    }
  }
});
var ButtonGroupContext = React3.createContext({ size: "md" });
var ButtonGroupItem = ({
  iconLeading: IconLeading,
  iconTrailing: IconTrailing,
  children,
  className,
  ...otherProps
}) => {
  const context = React3.useContext(ButtonGroupContext);
  if (!context) {
    throw new Error("ButtonGroupItem must be used within a ButtonGroup component");
  }
  const { size } = context;
  const isIcon = (IconLeading || IconTrailing) && !children;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    reactAriaComponents.ToggleButton,
    {
      ...otherProps,
      "data-icon-only": isIcon ? true : void 0,
      "data-icon-leading": IconLeading ? true : void 0,
      className: cx(styles4.common.root, styles4.sizes[size].root, className),
      children: [
        isReactComponent(IconLeading) && /* @__PURE__ */ jsxRuntime.jsx(IconLeading, { className: cx(styles4.common.icon, styles4.sizes[size].icon) }),
        React3.isValidElement(IconLeading) && IconLeading,
        children,
        isReactComponent(IconTrailing) && /* @__PURE__ */ jsxRuntime.jsx(IconTrailing, { className: cx(styles4.common.icon, styles4.sizes[size].icon) }),
        React3.isValidElement(IconTrailing) && IconTrailing
      ]
    }
  );
};
var ButtonGroup = ({ children, size = "md", className, ...otherProps }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(ButtonGroupContext.Provider, { value: { size }, children: /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.ToggleButtonGroup,
    {
      selectionMode: "single",
      className: cx("relative z-0 inline-flex w-max -space-x-px rounded-lg shadow-xs", className),
      ...otherProps,
      children
    }
  ) });
};
var GooglePlayButton = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "a",
    {
      "aria-label": "Get it on Google Play",
      href: "#",
      ...props,
      className: cx(
        "rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: size === "md" ? 135 : 149, height: size === "md" ? 40 : 44, viewBox: "0 0 135 40", fill: "none", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M68.136 21.7511C65.784 21.7511 63.867 23.5401 63.867 26.0041C63.867 28.4531 65.784 30.2571 68.136 30.2571C70.489 30.2571 72.406 28.4531 72.406 26.0041C72.405 23.5401 70.488 21.7511 68.136 21.7511ZM68.136 28.5831C66.847 28.5831 65.736 27.5201 65.736 26.0051C65.736 24.4741 66.848 23.4271 68.136 23.4271C69.425 23.4271 70.536 24.4741 70.536 26.0051C70.536 27.5191 69.425 28.5831 68.136 28.5831ZM58.822 21.7511C56.47 21.7511 54.553 23.5401 54.553 26.0041C54.553 28.4531 56.47 30.2571 58.822 30.2571C61.175 30.2571 63.092 28.4531 63.092 26.0041C63.092 23.5401 61.175 21.7511 58.822 21.7511ZM58.822 28.5831C57.533 28.5831 56.422 27.5201 56.422 26.0051C56.422 24.4741 57.534 23.4271 58.822 23.4271C60.111 23.4271 61.222 24.4741 61.222 26.0051C61.223 27.5191 60.111 28.5831 58.822 28.5831ZM47.744 23.0571V24.8611H52.062C51.933 25.8761 51.595 26.6171 51.079 27.1321C50.451 27.7601 49.468 28.4531 47.744 28.4531C45.086 28.4531 43.008 26.3101 43.008 23.6521C43.008 20.9941 45.086 18.8511 47.744 18.8511C49.178 18.8511 50.225 19.4151 50.998 20.1401L52.271 18.8671C51.191 17.8361 49.758 17.0471 47.744 17.0471C44.103 17.0471 41.042 20.0111 41.042 23.6521C41.042 27.2931 44.103 30.2571 47.744 30.2571C49.709 30.2571 51.192 29.6121 52.351 28.4041C53.543 27.2121 53.914 25.5361 53.914 24.1831C53.914 23.7651 53.882 23.3781 53.817 23.0561H47.744V23.0571ZM93.052 24.4581C92.698 23.5081 91.618 21.7511 89.411 21.7511C87.22 21.7511 85.399 23.4751 85.399 26.0041C85.399 28.3881 87.204 30.2571 89.62 30.2571C91.569 30.2571 92.697 29.0651 93.165 28.3721L91.715 27.4051C91.232 28.1141 90.571 28.5811 89.62 28.5811C88.67 28.5811 87.993 28.1461 87.558 27.2921L93.245 24.9401L93.052 24.4581ZM87.252 25.8761C87.204 24.2321 88.525 23.3951 89.476 23.3951C90.217 23.3951 90.845 23.7661 91.055 24.2971L87.252 25.8761ZM82.629 30.0001H84.497V17.4991H82.629V30.0001ZM79.567 22.7021H79.503C79.084 22.2021 78.278 21.7511 77.264 21.7511C75.137 21.7511 73.188 23.6201 73.188 26.0211C73.188 28.4051 75.137 30.2581 77.264 30.2581C78.279 30.2581 79.084 29.8071 79.503 29.2921H79.567V29.9041C79.567 31.5311 78.697 32.4011 77.296 32.4011C76.152 32.4011 75.443 31.5801 75.153 30.8871L73.526 31.5641C73.993 32.6911 75.233 34.0771 77.296 34.0771C79.487 34.0771 81.34 32.7881 81.34 29.6461V22.0101H79.568V22.7021H79.567ZM77.425 28.5831C76.136 28.5831 75.057 27.5031 75.057 26.0211C75.057 24.5221 76.136 23.4271 77.425 23.4271C78.697 23.4271 79.696 24.5221 79.696 26.0211C79.696 27.5031 78.697 28.5831 77.425 28.5831ZM101.806 17.4991H97.335V30.0001H99.2V25.2641H101.805C103.873 25.2641 105.907 23.7671 105.907 21.3821C105.907 18.9971 103.874 17.4991 101.806 17.4991ZM101.854 23.5241H99.2V19.2391H101.854C103.249 19.2391 104.041 20.3941 104.041 21.3821C104.041 22.3501 103.249 23.5241 101.854 23.5241ZM113.386 21.7291C112.035 21.7291 110.636 22.3241 110.057 23.6431L111.713 24.3341C112.067 23.6431 112.727 23.4171 113.418 23.4171C114.383 23.4171 115.364 23.9961 115.38 25.0251V25.1541C115.042 24.9611 114.318 24.6721 113.434 24.6721C111.649 24.6721 109.831 25.6531 109.831 27.4861C109.831 29.1591 111.295 30.2361 112.935 30.2361C114.189 30.2361 114.881 29.6731 115.315 29.0131H115.379V29.9781H117.181V25.1851C117.182 22.9671 115.524 21.7291 113.386 21.7291ZM113.16 28.5801C112.55 28.5801 111.697 28.2741 111.697 27.5181C111.697 26.5531 112.759 26.1831 113.676 26.1831C114.495 26.1831 114.882 26.3601 115.38 26.6011C115.235 27.7601 114.238 28.5801 113.16 28.5801ZM123.743 22.0021L121.604 27.4221H121.54L119.32 22.0021H117.31L120.639 29.5771L118.741 33.7911H120.687L125.818 22.0021H123.743ZM106.937 30.0001H108.802V17.4991H106.937V30.0001Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M47.418 10.2429C47.418 11.0809 47.1701 11.7479 46.673 12.2459C46.109 12.8379 45.3731 13.1339 44.4691 13.1339C43.6031 13.1339 42.8661 12.8339 42.2611 12.2339C41.6551 11.6329 41.3521 10.8889 41.3521 10.0009C41.3521 9.11194 41.6551 8.36794 42.2611 7.76794C42.8661 7.16694 43.6031 6.86694 44.4691 6.86694C44.8991 6.86694 45.3101 6.95094 45.7001 7.11794C46.0911 7.28594 46.404 7.50894 46.6381 7.78794L46.111 8.31594C45.714 7.84094 45.167 7.60394 44.468 7.60394C43.836 7.60394 43.29 7.82594 42.829 8.26994C42.368 8.71394 42.1381 9.29094 42.1381 9.99994C42.1381 10.7089 42.368 11.2859 42.829 11.7299C43.29 12.1739 43.836 12.3959 44.468 12.3959C45.138 12.3959 45.6971 12.1729 46.1441 11.7259C46.4341 11.4349 46.602 11.0299 46.647 10.5109H44.468V9.78994H47.375C47.405 9.94694 47.418 10.0979 47.418 10.2429Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M52.0281 7.737H49.2961V9.639H51.7601V10.36H49.2961V12.262H52.0281V13H48.5251V7H52.0281V7.737Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M55.279 13H54.508V7.737H52.832V7H56.955V7.737H55.279V13Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M59.938 13V7H60.709V13H59.938Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64.1281 13H63.3572V7.737H61.6812V7H65.8042V7.737H64.1281V13Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M73.6089 12.225C73.0189 12.831 72.2859 13.134 71.4089 13.134C70.5319 13.134 69.7989 12.831 69.2099 12.225C68.6199 11.619 68.3259 10.877 68.3259 9.99999C68.3259 9.12299 68.6199 8.38099 69.2099 7.77499C69.7989 7.16899 70.5319 6.86499 71.4089 6.86499C72.2809 6.86499 73.0129 7.16999 73.6049 7.77899C74.1969 8.38799 74.4929 9.12799 74.4929 9.99999C74.4929 10.877 74.1979 11.619 73.6089 12.225ZM69.7789 11.722C70.2229 12.172 70.7659 12.396 71.4089 12.396C72.0519 12.396 72.5959 12.171 73.0389 11.722C73.4829 11.272 73.7059 10.698 73.7059 9.99999C73.7059 9.30199 73.4829 8.72799 73.0389 8.27799C72.5959 7.82799 72.0519 7.60399 71.4089 7.60399C70.7659 7.60399 70.2229 7.82899 69.7789 8.27799C69.3359 8.72799 69.1129 9.30199 69.1129 9.99999C69.1129 10.698 69.3359 11.272 69.7789 11.722Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M75.5749 13V7H76.513L79.429 11.667H79.4619L79.429 10.511V7H80.1999V13H79.3949L76.344 8.106H76.3109L76.344 9.262V13H75.5749Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M47.418 10.2429C47.418 11.0809 47.1701 11.7479 46.673 12.2459C46.109 12.8379 45.3731 13.1339 44.4691 13.1339C43.6031 13.1339 42.8661 12.8339 42.2611 12.2339C41.6551 11.6329 41.3521 10.8889 41.3521 10.0009C41.3521 9.11194 41.6551 8.36794 42.2611 7.76794C42.8661 7.16694 43.6031 6.86694 44.4691 6.86694C44.8991 6.86694 45.3101 6.95094 45.7001 7.11794C46.0911 7.28594 46.404 7.50894 46.6381 7.78794L46.111 8.31594C45.714 7.84094 45.167 7.60394 44.468 7.60394C43.836 7.60394 43.29 7.82594 42.829 8.26994C42.368 8.71394 42.1381 9.29094 42.1381 9.99994C42.1381 10.7089 42.368 11.2859 42.829 11.7299C43.29 12.1739 43.836 12.3959 44.468 12.3959C45.138 12.3959 45.6971 12.1729 46.1441 11.7259C46.4341 11.4349 46.602 11.0299 46.647 10.5109H44.468V9.78994H47.375C47.405 9.94694 47.418 10.0979 47.418 10.2429Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M52.0281 7.737H49.2961V9.639H51.7601V10.36H49.2961V12.262H52.0281V13H48.5251V7H52.0281V7.737Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M55.279 13H54.508V7.737H52.832V7H56.955V7.737H55.279V13Z", stroke: "white", strokeWidth: "0.2", strokeMiterlimit: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M59.938 13V7H60.709V13H59.938Z", stroke: "white", strokeWidth: "0.2", strokeMiterlimit: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64.1281 13H63.3572V7.737H61.6812V7H65.8042V7.737H64.1281V13Z", stroke: "white", strokeWidth: "0.2", strokeMiterlimit: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M73.6089 12.225C73.0189 12.831 72.2859 13.134 71.4089 13.134C70.5319 13.134 69.7989 12.831 69.2099 12.225C68.6199 11.619 68.3259 10.877 68.3259 9.99999C68.3259 9.12299 68.6199 8.38099 69.2099 7.77499C69.7989 7.16899 70.5319 6.86499 71.4089 6.86499C72.2809 6.86499 73.0129 7.16999 73.6049 7.77899C74.1969 8.38799 74.4929 9.12799 74.4929 9.99999C74.4929 10.877 74.1979 11.619 73.6089 12.225ZM69.7789 11.722C70.2229 12.172 70.7659 12.396 71.4089 12.396C72.0519 12.396 72.5959 12.171 73.0389 11.722C73.4829 11.272 73.7059 10.698 73.7059 9.99999C73.7059 9.30199 73.4829 8.72799 73.0389 8.27799C72.5959 7.82799 72.0519 7.60399 71.4089 7.60399C70.7659 7.60399 70.2229 7.82899 69.7789 8.27799C69.3359 8.72799 69.1129 9.30199 69.1129 9.99999C69.1129 10.698 69.3359 11.272 69.7789 11.722Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M75.5749 13V7H76.513L79.429 11.667H79.4619L79.429 10.511V7H80.1999V13H79.3949L76.344 8.106H76.3109L76.344 9.262V13H75.5749Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#filter0_ii_1303_2188)", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M10.4361 7.53803C10.1451 7.84603 9.97314 8.32403 9.97314 8.94303V31.059C9.97314 31.679 10.1451 32.156 10.4361 32.464L10.5101 32.536L22.8991 20.147V20.001V19.855L10.5101 7.46503L10.4361 7.53803Z",
              fill: "url(#paint0_linear_1303_2188)"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M27.0279 24.278L22.8989 20.147V20.001V19.855L27.0289 15.725L27.1219 15.778L32.0149 18.558C33.4119 19.352 33.4119 20.651 32.0149 21.446L27.1219 24.226L27.0279 24.278Z",
              fill: "url(#paint1_linear_1303_2188)"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("g", { filter: "url(#filter1_i_1303_2188)", children: /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M27.122 24.225L22.898 20.001L10.436 32.464C10.896 32.952 11.657 33.012 12.514 32.526L27.122 24.225Z",
              fill: "url(#paint2_linear_1303_2188)"
            }
          ) }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M27.122 15.777L12.514 7.47701C11.657 6.99001 10.896 7.05101 10.436 7.53901L22.899 20.002L27.122 15.777Z",
              fill: "url(#paint3_linear_1303_2188)"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntime.jsxs(
            "filter",
            {
              id: "filter0_ii_1303_2188",
              x: "9.97314",
              y: "7.14093",
              width: "23.0894",
              height: "25.7207",
              filterUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "BackgroundImageFix", result: "shape" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
                /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "-0.15" }),
                /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "hardAlpha", operator: "arithmetic", k2: "-1", k3: "1" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" }),
                /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "shape", result: "effect1_innerShadow_1303_2188" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
                /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "0.15" }),
                /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "hardAlpha", operator: "arithmetic", k2: "-1", k3: "1" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" }),
                /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect1_innerShadow_1303_2188", result: "effect2_innerShadow_1303_2188" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs(
            "filter",
            {
              id: "filter1_i_1303_2188",
              x: "10.436",
              y: "20.001",
              width: "16.686",
              height: "12.8607",
              filterUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "BackgroundImageFix", result: "shape" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
                /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "-0.15" }),
                /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "hardAlpha", operator: "arithmetic", k2: "-1", k3: "1" }),
                /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" }),
                /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "shape", result: "effect1_innerShadow_1303_2188" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint0_linear_1303_2188", x1: "21.8009", y1: "8.70903", x2: "5.01895", y2: "25.491", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "#00A0FF" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.0066", stopColor: "#00A1FF" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.2601", stopColor: "#00BEFF" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.5122", stopColor: "#00D2FF" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.7604", stopColor: "#00DFFF" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#00E3FF" })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint1_linear_1303_2188", x1: "33.8334", y1: "20.001", x2: "9.63753", y2: "20.001", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "#FFE000" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.4087", stopColor: "#FFBD00" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.7754", stopColor: "#FFA500" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#FF9C00" })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint2_linear_1303_2188", x1: "24.8281", y1: "22.2949", x2: "2.06964", y2: "45.0534", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "#FF3A44" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#C31162" })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint3_linear_1303_2188", x1: "7.29743", y1: "0.176806", x2: "17.4597", y2: "10.3391", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "#32A071" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.0685", stopColor: "#2DA771" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.4762", stopColor: "#15CF74" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.8009", stopColor: "#06E775" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#00F076" })
          ] })
        ] })
      ] })
    }
  );
};
var GooglePlayWhiteButton = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "a",
    {
      "aria-label": "Get it on Google Play",
      href: "#",
      ...props,
      className: cx(
        "rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: size === "md" ? 135 : 149, height: size === "md" ? 40 : 44, viewBox: "0 0 135 40", fill: "none", children: [
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "0.5", y: "0.5", width: "134", height: "39", rx: "6.5", stroke: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M68.136 21.7509C65.784 21.7509 63.867 23.5399 63.867 26.0039C63.867 28.4529 65.784 30.2569 68.136 30.2569C70.489 30.2569 72.406 28.4529 72.406 26.0039C72.405 23.5399 70.488 21.7509 68.136 21.7509ZM68.136 28.5829C66.847 28.5829 65.736 27.5199 65.736 26.0049C65.736 24.4739 66.848 23.4269 68.136 23.4269C69.425 23.4269 70.536 24.4739 70.536 26.0049C70.536 27.5189 69.425 28.5829 68.136 28.5829ZM58.822 21.7509C56.47 21.7509 54.553 23.5399 54.553 26.0039C54.553 28.4529 56.47 30.2569 58.822 30.2569C61.175 30.2569 63.092 28.4529 63.092 26.0039C63.092 23.5399 61.175 21.7509 58.822 21.7509ZM58.822 28.5829C57.533 28.5829 56.422 27.5199 56.422 26.0049C56.422 24.4739 57.534 23.4269 58.822 23.4269C60.111 23.4269 61.222 24.4739 61.222 26.0049C61.223 27.5189 60.111 28.5829 58.822 28.5829ZM47.744 23.0569V24.8609H52.062C51.933 25.8759 51.595 26.6169 51.079 27.1319C50.451 27.7599 49.468 28.4529 47.744 28.4529C45.086 28.4529 43.008 26.3099 43.008 23.6519C43.008 20.9939 45.086 18.8509 47.744 18.8509C49.178 18.8509 50.225 19.4149 50.998 20.1399L52.271 18.8669C51.191 17.8359 49.758 17.0469 47.744 17.0469C44.103 17.0469 41.042 20.0109 41.042 23.6519C41.042 27.2929 44.103 30.2569 47.744 30.2569C49.709 30.2569 51.192 29.6119 52.351 28.4039C53.543 27.2119 53.914 25.5359 53.914 24.1829C53.914 23.7649 53.882 23.3779 53.817 23.0559H47.744V23.0569ZM93.052 24.4579C92.698 23.5079 91.618 21.7509 89.411 21.7509C87.22 21.7509 85.399 23.4749 85.399 26.0039C85.399 28.3879 87.204 30.2569 89.62 30.2569C91.569 30.2569 92.697 29.0649 93.165 28.3719L91.715 27.4049C91.232 28.1139 90.571 28.5809 89.62 28.5809C88.67 28.5809 87.993 28.1459 87.558 27.2919L93.245 24.9399L93.052 24.4579ZM87.252 25.8759C87.204 24.2319 88.525 23.3949 89.476 23.3949C90.217 23.3949 90.845 23.7659 91.055 24.2969L87.252 25.8759ZM82.629 29.9999H84.497V17.4989H82.629V29.9999ZM79.567 22.7019H79.503C79.084 22.2019 78.278 21.7509 77.264 21.7509C75.137 21.7509 73.188 23.6199 73.188 26.0209C73.188 28.4049 75.137 30.2579 77.264 30.2579C78.279 30.2579 79.084 29.8069 79.503 29.2919H79.567V29.9039C79.567 31.5309 78.697 32.4009 77.296 32.4009C76.152 32.4009 75.443 31.5799 75.153 30.8869L73.526 31.5639C73.993 32.6909 75.233 34.0769 77.296 34.0769C79.487 34.0769 81.34 32.7879 81.34 29.6459V22.0099H79.568V22.7019H79.567ZM77.425 28.5829C76.136 28.5829 75.057 27.5029 75.057 26.0209C75.057 24.5219 76.136 23.4269 77.425 23.4269C78.697 23.4269 79.696 24.5219 79.696 26.0209C79.696 27.5029 78.697 28.5829 77.425 28.5829ZM101.806 17.4989H97.335V29.9999H99.2V25.2639H101.805C103.873 25.2639 105.907 23.7669 105.907 21.3819C105.907 18.9969 103.874 17.4989 101.806 17.4989ZM101.854 23.5239H99.2V19.2389H101.854C103.249 19.2389 104.041 20.3939 104.041 21.3819C104.041 22.3499 103.249 23.5239 101.854 23.5239ZM113.386 21.7289C112.035 21.7289 110.636 22.3239 110.057 23.6429L111.713 24.3339C112.067 23.6429 112.727 23.4169 113.418 23.4169C114.383 23.4169 115.364 23.9959 115.38 25.0249V25.1539C115.042 24.9609 114.318 24.6719 113.434 24.6719C111.649 24.6719 109.831 25.6529 109.831 27.4859C109.831 29.1589 111.295 30.2359 112.935 30.2359C114.189 30.2359 114.881 29.6729 115.315 29.0129H115.379V29.9779H117.181V25.1849C117.182 22.9669 115.524 21.7289 113.386 21.7289ZM113.16 28.5799C112.55 28.5799 111.697 28.2739 111.697 27.5179C111.697 26.5529 112.759 26.1829 113.676 26.1829C114.495 26.1829 114.882 26.3599 115.38 26.6009C115.235 27.7599 114.238 28.5799 113.16 28.5799ZM123.743 22.0019L121.604 27.4219H121.54L119.32 22.0019H117.31L120.639 29.5769L118.741 33.7909H120.687L125.818 22.0019H123.743ZM106.937 29.9999H108.802V17.4989H106.937V29.9999Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M47.418 10.2432C47.418 11.0812 47.1701 11.7482 46.673 12.2462C46.109 12.8382 45.3731 13.1342 44.4691 13.1342C43.6031 13.1342 42.8661 12.8342 42.2611 12.2342C41.6551 11.6332 41.3521 10.8892 41.3521 10.0012C41.3521 9.11219 41.6551 8.36819 42.2611 7.76819C42.8661 7.16719 43.6031 6.86719 44.4691 6.86719C44.8991 6.86719 45.3101 6.95119 45.7001 7.11819C46.0911 7.28619 46.404 7.50919 46.6381 7.78819L46.111 8.31619C45.714 7.84119 45.167 7.60419 44.468 7.60419C43.836 7.60419 43.29 7.82619 42.829 8.27019C42.368 8.71419 42.1381 9.29119 42.1381 10.0002C42.1381 10.7092 42.368 11.2862 42.829 11.7302C43.29 12.1742 43.836 12.3962 44.468 12.3962C45.138 12.3962 45.6971 12.1732 46.1441 11.7262C46.4341 11.4352 46.602 11.0302 46.647 10.5112H44.468V9.79019H47.375C47.405 9.94719 47.418 10.0982 47.418 10.2432Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M52.0281 7.73724H49.2961V9.63924H51.7601V10.3602H49.2961V12.2622H52.0281V13.0002H48.5251V7.00024H52.0281V7.73724Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M55.279 13.0002H54.508V7.73724H52.832V7.00024H56.955V7.73724H55.279V13.0002Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M59.938 13.0002V7.00024H60.709V13.0002H59.938Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64.1281 13.0002H63.3572V7.73724H61.6812V7.00024H65.8042V7.73724H64.1281V13.0002Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M73.6089 12.2252C73.0189 12.8312 72.2859 13.1342 71.4089 13.1342C70.5319 13.1342 69.7989 12.8312 69.2099 12.2252C68.6199 11.6192 68.3259 10.8772 68.3259 10.0002C68.3259 9.12323 68.6199 8.38123 69.2099 7.77523C69.7989 7.16923 70.5319 6.86523 71.4089 6.86523C72.2809 6.86523 73.0129 7.17023 73.6049 7.77923C74.1969 8.38823 74.4929 9.12823 74.4929 10.0002C74.4929 10.8772 74.1979 11.6192 73.6089 12.2252ZM69.7789 11.7222C70.2229 12.1722 70.7659 12.3962 71.4089 12.3962C72.0519 12.3962 72.5959 12.1712 73.0389 11.7222C73.4829 11.2722 73.7059 10.6982 73.7059 10.0002C73.7059 9.30223 73.4829 8.72823 73.0389 8.27823C72.5959 7.82823 72.0519 7.60423 71.4089 7.60423C70.7659 7.60423 70.2229 7.82923 69.7789 8.27823C69.3359 8.72823 69.1129 9.30223 69.1129 10.0002C69.1129 10.6982 69.3359 11.2722 69.7789 11.7222Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M75.5749 13.0002V7.00024H76.513L79.429 11.6672H79.4619L79.429 10.5112V7.00024H80.1999V13.0002H79.3949L76.344 8.10625H76.3109L76.344 9.26224V13.0002H75.5749Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M47.418 10.2432C47.418 11.0812 47.1701 11.7482 46.673 12.2462C46.109 12.8382 45.3731 13.1342 44.4691 13.1342C43.6031 13.1342 42.8661 12.8342 42.2611 12.2342C41.6551 11.6332 41.3521 10.8892 41.3521 10.0012C41.3521 9.11219 41.6551 8.36819 42.2611 7.76819C42.8661 7.16719 43.6031 6.86719 44.4691 6.86719C44.8991 6.86719 45.3101 6.95119 45.7001 7.11819C46.0911 7.28619 46.404 7.50919 46.6381 7.78819L46.111 8.31619C45.714 7.84119 45.167 7.60419 44.468 7.60419C43.836 7.60419 43.29 7.82619 42.829 8.27019C42.368 8.71419 42.1381 9.29119 42.1381 10.0002C42.1381 10.7092 42.368 11.2862 42.829 11.7302C43.29 12.1742 43.836 12.3962 44.468 12.3962C45.138 12.3962 45.6971 12.1732 46.1441 11.7262C46.4341 11.4352 46.602 11.0302 46.647 10.5112H44.468V9.79019H47.375C47.405 9.94719 47.418 10.0982 47.418 10.2432Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M52.0281 7.73724H49.2961V9.63924H51.7601V10.3602H49.2961V12.2622H52.0281V13.0002H48.5251V7.00024H52.0281V7.73724Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M55.279 13.0002H54.508V7.73724H52.832V7.00024H56.955V7.73724H55.279V13.0002Z", stroke: "white", strokeWidth: "0.2", strokeMiterlimit: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M59.938 13.0002V7.00024H60.709V13.0002H59.938Z", stroke: "white", strokeWidth: "0.2", strokeMiterlimit: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M64.1281 13.0002H63.3572V7.73724H61.6812V7.00024H65.8042V7.73724H64.1281V13.0002Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M73.6089 12.2252C73.0189 12.8312 72.2859 13.1342 71.4089 13.1342C70.5319 13.1342 69.7989 12.8312 69.2099 12.2252C68.6199 11.6192 68.3259 10.8772 68.3259 10.0002C68.3259 9.12323 68.6199 8.38123 69.2099 7.77523C69.7989 7.16923 70.5319 6.86523 71.4089 6.86523C72.2809 6.86523 73.0129 7.17023 73.6049 7.77923C74.1969 8.38823 74.4929 9.12823 74.4929 10.0002C74.4929 10.8772 74.1979 11.6192 73.6089 12.2252ZM69.7789 11.7222C70.2229 12.1722 70.7659 12.3962 71.4089 12.3962C72.0519 12.3962 72.5959 12.1712 73.0389 11.7222C73.4829 11.2722 73.7059 10.6982 73.7059 10.0002C73.7059 9.30223 73.4829 8.72823 73.0389 8.27823C72.5959 7.82823 72.0519 7.60423 71.4089 7.60423C70.7659 7.60423 70.2229 7.82923 69.7789 8.27823C69.3359 8.72823 69.1129 9.30223 69.1129 10.0002C69.1129 10.6982 69.3359 11.2722 69.7789 11.7222Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M75.5749 13.0002V7.00024H76.513L79.429 11.6672H79.4619L79.429 10.5112V7.00024H80.1999V13.0002H79.3949L76.344 8.10625H76.3109L76.344 9.26224V13.0002H75.5749Z",
            stroke: "white",
            strokeWidth: "0.2",
            strokeMiterlimit: "10"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M10.1565 7.96617C10.0384 8.23367 9.97314 8.56144 9.97314 8.94269V31.0587C9.97314 31.4408 10.0385 31.7686 10.1567 32.036L22.1907 20.0003L10.1565 7.96617ZM10.8517 32.7552C11.2978 32.9461 11.8797 32.8855 12.5141 32.5257L26.6712 24.4809L22.8978 20.7074L10.8517 32.7552ZM27.5737 23.9691L32.0151 21.4457C33.4121 20.6507 33.4121 19.3517 32.0151 18.5577L27.5717 16.0328L23.6048 20.0003L27.5737 23.9691ZM26.6699 15.5204L12.5141 7.4767C11.8796 7.11612 11.2977 7.05596 10.8516 7.2471L22.8977 19.2932L26.6699 15.5204Z",
            fill: "white"
          }
        )
      ] })
    }
  );
};
var AppStoreButton = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "a",
    {
      "aria-label": "Download on the App Store",
      href: "#",
      ...props,
      className: cx(
        "rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: size === "md" ? 120 : 132, height: size === "md" ? 40 : 44, viewBox: "0 0 120 40", fill: "none", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M81.5257 19.2009V21.4919H80.0896V22.9944H81.5257V28.0994C81.5257 29.8425 82.3143 30.5398 84.2981 30.5398C84.6468 30.5398 84.9788 30.4983 85.2693 30.4485V28.9626C85.0203 28.9875 84.8626 29.0041 84.5887 29.0041C83.7005 29.0041 83.3104 28.5891 83.3104 27.6428V22.9944H85.2693V21.4919H83.3104V19.2009H81.5257Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M90.3232 30.6643C92.9628 30.6643 94.5815 28.8962 94.5815 25.9661C94.5815 23.0525 92.9545 21.2761 90.3232 21.2761C87.6835 21.2761 86.0566 23.0525 86.0566 25.9661C86.0566 28.8962 87.6752 30.6643 90.3232 30.6643ZM90.3232 29.0789C88.7709 29.0789 87.8994 27.9416 87.8994 25.9661C87.8994 24.0071 88.7709 22.8616 90.3232 22.8616C91.8671 22.8616 92.747 24.0071 92.747 25.9661C92.747 27.9333 91.8671 29.0789 90.3232 29.0789Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M95.9664 30.49H97.7511V25.1526C97.7511 23.8826 98.7056 23.0276 100.059 23.0276C100.374 23.0276 100.905 23.0857 101.055 23.1355V21.3757C100.864 21.3259 100.524 21.301 100.258 21.301C99.0792 21.301 98.0748 21.9485 97.8175 22.8367H97.6846V21.4504H95.9664V30.49Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M105.486 22.7952C106.806 22.7952 107.669 23.7165 107.711 25.136H103.145C103.245 23.7248 104.166 22.7952 105.486 22.7952ZM107.702 28.0496C107.37 28.7551 106.632 29.1453 105.552 29.1453C104.125 29.1453 103.203 28.1409 103.145 26.5554V26.4558H109.529V25.8332C109.529 22.9944 108.009 21.2761 105.494 21.2761C102.946 21.2761 101.327 23.1106 101.327 25.9993C101.327 28.8879 102.913 30.6643 105.503 30.6643C107.57 30.6643 109.014 29.6682 109.421 28.0496H107.702Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M69.8221 27.1518C69.9598 29.3715 71.8095 30.7911 74.5626 30.7911C77.505 30.7911 79.3462 29.3027 79.3462 26.9281C79.3462 25.0612 78.2966 24.0287 75.7499 23.4351L74.382 23.0996C72.7645 22.721 72.1106 22.2134 72.1106 21.3272C72.1106 20.2088 73.1259 19.4775 74.6487 19.4775C76.0941 19.4775 77.0921 20.1916 77.2727 21.3358H79.1483C79.0365 19.2452 77.1953 17.774 74.6745 17.774C71.9644 17.774 70.1576 19.2452 70.1576 21.4563C70.1576 23.2802 71.1815 24.3643 73.427 24.8891L75.0272 25.2763C76.6705 25.6634 77.3932 26.2312 77.3932 27.1776C77.3932 28.2789 76.2575 29.079 74.7089 29.079C73.0484 29.079 71.8955 28.3305 71.7321 27.1518H69.8221Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M51.3348 21.301C50.1063 21.301 49.0437 21.9153 48.4959 22.9446H48.3631V21.4504H46.6448V33.4949H48.4295V29.1204H48.5706C49.0437 30.0749 50.0647 30.6394 51.3514 30.6394C53.6341 30.6394 55.0867 28.8381 55.0867 25.9661C55.0867 23.094 53.6341 21.301 51.3348 21.301ZM50.8284 29.0373C49.3343 29.0373 48.3963 27.8586 48.3963 25.9744C48.3963 24.0818 49.3343 22.9031 50.8367 22.9031C52.3475 22.9031 53.2522 24.0569 53.2522 25.9661C53.2522 27.8835 52.3475 29.0373 50.8284 29.0373Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M61.3316 21.301C60.103 21.301 59.0405 21.9153 58.4927 22.9446H58.3599V21.4504H56.6416V33.4949H58.4263V29.1204H58.5674C59.0405 30.0749 60.0615 30.6394 61.3482 30.6394C63.6309 30.6394 65.0835 28.8381 65.0835 25.9661C65.0835 23.094 63.6309 21.301 61.3316 21.301ZM60.8252 29.0373C59.3311 29.0373 58.3931 27.8586 58.3931 25.9744C58.3931 24.0818 59.3311 22.9031 60.8335 22.9031C62.3443 22.9031 63.249 24.0569 63.249 25.9661C63.249 27.8835 62.3443 29.0373 60.8252 29.0373Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M43.4428 30.49H45.4905L41.008 18.0751H38.9346L34.4521 30.49H36.431L37.5752 27.1948H42.3072L43.4428 30.49ZM39.8724 20.3292H40.0186L41.8168 25.5774H38.0656L39.8724 20.3292Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M35.6514 8.71094V14.7H37.8137C39.5984 14.7 40.6318 13.6001 40.6318 11.6868C40.6318 9.80249 39.5901 8.71094 37.8137 8.71094H35.6514ZM36.5811 9.55762H37.71C38.9509 9.55762 39.6855 10.3462 39.6855 11.6992C39.6855 13.073 38.9634 13.8533 37.71 13.8533H36.5811V9.55762Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M43.7969 14.7871C45.1167 14.7871 45.9261 13.9031 45.9261 12.438C45.9261 10.9812 45.1126 10.093 43.7969 10.093C42.4771 10.093 41.6636 10.9812 41.6636 12.438C41.6636 13.9031 42.4729 14.7871 43.7969 14.7871ZM43.7969 13.9944C43.0208 13.9944 42.585 13.4258 42.585 12.438C42.585 11.4585 43.0208 10.8857 43.7969 10.8857C44.5689 10.8857 45.0088 11.4585 45.0088 12.438C45.0088 13.4216 44.5689 13.9944 43.7969 13.9944Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M52.8182 10.1802H51.9259L51.1207 13.6292H51.0501L50.1205 10.1802H49.2655L48.3358 13.6292H48.2694L47.4601 10.1802H46.5553L47.8004 14.7H48.7176L49.6473 11.3713H49.7179L50.6517 14.7H51.5772L52.8182 10.1802Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M53.8458 14.7H54.7382V12.0562C54.7382 11.3506 55.1574 10.9106 55.8173 10.9106C56.4772 10.9106 56.7926 11.2717 56.7926 11.998V14.7H57.685V11.7739C57.685 10.699 57.1288 10.093 56.1203 10.093C55.4396 10.093 54.9914 10.396 54.7714 10.8982H54.705V10.1802H53.8458V14.7Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M59.0903 14.7H59.9826V8.41626H59.0903V14.7Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M63.3386 14.7871C64.6584 14.7871 65.4678 13.9031 65.4678 12.438C65.4678 10.9812 64.6543 10.093 63.3386 10.093C62.0188 10.093 61.2053 10.9812 61.2053 12.438C61.2053 13.9031 62.0146 14.7871 63.3386 14.7871ZM63.3386 13.9944C62.5625 13.9944 62.1267 13.4258 62.1267 12.438C62.1267 11.4585 62.5625 10.8857 63.3386 10.8857C64.1106 10.8857 64.5505 11.4585 64.5505 12.438C64.5505 13.4216 64.1106 13.9944 63.3386 13.9944Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M68.1265 14.0234C67.6409 14.0234 67.2881 13.7869 67.2881 13.3801C67.2881 12.9817 67.5704 12.77 68.1929 12.7285L69.2969 12.658V13.0356C69.2969 13.5959 68.7989 14.0234 68.1265 14.0234ZM67.8982 14.7747C68.4917 14.7747 68.9856 14.5173 69.2554 14.0649H69.326V14.7H70.1851V11.6121C70.1851 10.6575 69.5459 10.093 68.4129 10.093C67.3877 10.093 66.6573 10.5911 66.566 11.3672H67.4292C67.5289 11.0476 67.8733 10.865 68.3714 10.865C68.9815 10.865 69.2969 11.1348 69.2969 11.6121V12.0022L68.0726 12.0728C66.9976 12.1392 66.3916 12.6082 66.3916 13.4216C66.3916 14.2476 67.0267 14.7747 67.8982 14.7747Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M73.2132 14.7747C73.8358 14.7747 74.3629 14.48 74.6327 13.9861H74.7032V14.7H75.5582V8.41626H74.6659V10.8982H74.5995C74.3546 10.4001 73.8316 10.1055 73.2132 10.1055C72.0719 10.1055 71.3373 11.0103 71.3373 12.438C71.3373 13.8699 72.0636 14.7747 73.2132 14.7747ZM73.4664 10.9065C74.2135 10.9065 74.6825 11.5 74.6825 12.4421C74.6825 13.3884 74.2176 13.9736 73.4664 13.9736C72.711 13.9736 72.2586 13.3967 72.2586 12.438C72.2586 11.4875 72.7152 10.9065 73.4664 10.9065Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M81.3447 14.7871C82.6645 14.7871 83.4738 13.9031 83.4738 12.438C83.4738 10.9812 82.6604 10.093 81.3447 10.093C80.0249 10.093 79.2114 10.9812 79.2114 12.438C79.2114 13.9031 80.0207 14.7871 81.3447 14.7871ZM81.3447 13.9944C80.5686 13.9944 80.1328 13.4258 80.1328 12.438C80.1328 11.4585 80.5686 10.8857 81.3447 10.8857C82.1166 10.8857 82.5566 11.4585 82.5566 12.438C82.5566 13.4216 82.1166 13.9944 81.3447 13.9944Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M84.655 14.7H85.5474V12.0562C85.5474 11.3506 85.9666 10.9106 86.6265 10.9106C87.2864 10.9106 87.6018 11.2717 87.6018 11.998V14.7H88.4941V11.7739C88.4941 10.699 87.938 10.093 86.9294 10.093C86.2488 10.093 85.8005 10.396 85.5806 10.8982H85.5142V10.1802H84.655V14.7Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M92.6039 9.05542V10.2009H91.8858V10.9521H92.6039V13.5046C92.6039 14.3762 92.9981 14.7249 93.9901 14.7249C94.1644 14.7249 94.3304 14.7041 94.4757 14.6792V13.9363C94.3512 13.9487 94.2723 13.957 94.1353 13.957C93.6913 13.957 93.4962 13.7495 93.4962 13.2764V10.9521H94.4757V10.2009H93.4962V9.05542H92.6039Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M95.6735 14.7H96.5658V12.0603C96.5658 11.3755 96.9726 10.9148 97.703 10.9148C98.3339 10.9148 98.6701 11.28 98.6701 12.0022V14.7H99.5624V11.7822C99.5624 10.7073 98.9689 10.0972 98.006 10.0972C97.3253 10.0972 96.848 10.4001 96.6281 10.9065H96.5575V8.41626H95.6735V14.7Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M102.781 10.8525C103.441 10.8525 103.873 11.3132 103.894 12.0229H101.611C101.661 11.3174 102.122 10.8525 102.781 10.8525ZM103.89 13.4797C103.724 13.8325 103.354 14.0276 102.815 14.0276C102.101 14.0276 101.64 13.5254 101.611 12.7327V12.6829H104.803V12.3716C104.803 10.9521 104.043 10.093 102.786 10.093C101.511 10.093 100.702 11.0103 100.702 12.4546C100.702 13.8989 101.495 14.7871 102.79 14.7871C103.823 14.7871 104.545 14.2891 104.749 13.4797H103.89Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M24.769 20.3008C24.7907 18.6198 25.6934 17.0292 27.1256 16.1488C26.2221 14.8584 24.7088 14.0403 23.1344 13.9911C21.4552 13.8148 19.8272 14.9959 18.9715 14.9959C18.0992 14.9959 16.7817 14.0086 15.363 14.0378C13.5137 14.0975 11.7898 15.1489 10.8901 16.7656C8.95607 20.1141 10.3987 25.0351 12.2513 27.7417C13.1782 29.0671 14.2615 30.5475 15.6789 30.495C17.066 30.4375 17.584 29.6105 19.2583 29.6105C20.9171 29.6105 21.4031 30.495 22.8493 30.4616C24.3377 30.4375 25.2754 29.1304 26.1698 27.7925C26.8358 26.8481 27.3483 25.8044 27.6882 24.7C25.9391 23.9602 24.771 22.2 24.769 20.3008Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M22.0373 12.2111C22.8489 11.2369 23.2487 9.98469 23.1518 8.72046C21.912 8.85068 20.7668 9.44324 19.9443 10.3801C19.14 11.2954 18.7214 12.5255 18.8006 13.7415C20.0408 13.7542 21.2601 13.1777 22.0373 12.2111Z",
            fill: "white"
          }
        )
      ] })
    }
  );
};
var GalaxyStoreButton = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "a",
    {
      "aria-label": "Available on Galaxy Store",
      href: "#",
      ...props,
      className: cx(
        "rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: size === "md" ? 147 : 162, height: size === "md" ? 40 : 44, viewBox: "0 0 147 40", fill: "none", children: [
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64.7516 20.3987H66.7715V31.3885H64.7516V20.3987Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M42.5 25.9699C42.5 22.8811 44.8314 20.4009 48.039 20.4009C50.2816 20.4009 52.0489 21.5444 52.9695 23.1779L51.1875 24.2473C50.5193 23.0146 49.4799 22.3611 48.054 22.3611C46.0343 22.3611 44.5047 23.9946 44.5047 25.9699C44.5047 27.9745 46.0196 29.5786 48.1281 29.5786C49.7469 29.5786 50.8757 28.6578 51.2616 27.2322H47.8017V25.3017H53.4298V26.1037C53.4298 29.0289 51.3657 31.5392 48.1281 31.5392C44.7423 31.5392 42.5 28.9695 42.5 25.9699Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M54.3525 27.0543C54.3525 24.1732 56.4613 22.525 58.6592 22.525C59.8027 22.525 60.8274 22.9999 61.4512 23.7426V22.7032H63.4558V31.3907H61.4512V30.2616C60.8124 31.0636 59.773 31.5689 58.6295 31.5689C56.5354 31.5689 54.3525 29.8904 54.3525 27.0543ZM61.555 27.0246C61.555 25.5543 60.4412 24.3514 58.9562 24.3514C57.4713 24.3514 56.3278 25.5249 56.3278 27.0246C56.3278 28.539 57.4713 29.7272 58.9562 29.7272C60.4412 29.7272 61.555 28.5243 61.555 27.0246Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M67.7938 27.0543C67.7938 24.1732 69.9026 22.525 72.1005 22.525C73.244 22.525 74.2686 22.9999 74.8925 23.7426V22.7032H76.8971V31.3907H74.8925V30.2616C74.2539 31.0636 73.2146 31.5689 72.0707 31.5689C69.977 31.5689 67.7938 29.8904 67.7938 27.0543ZM74.9966 27.0246C74.9966 25.5543 73.8828 24.3514 72.3981 24.3514C70.9128 24.3514 69.7693 25.5249 69.7693 27.0246C69.7693 28.539 70.9128 29.7272 72.3981 29.7272C73.8825 29.7272 74.9966 28.5243 74.9966 27.0246Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M80.8048 26.9652L77.6566 22.7032H80.1072L82.0818 25.4652L84.0424 22.7032H86.4182L83.2994 26.9949L86.6261 31.3907H84.1759L82.0524 28.4949L79.988 31.3907H77.5375L80.8048 26.9652Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M90.3846 30.9598L86.8206 22.7029H88.9588L91.3796 28.554L93.6663 22.7029H95.7757L90.5926 35.4H88.5582L90.3846 30.9598Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M99.8907 29.5936L101.732 28.1384C102.282 29.074 103.128 29.6083 104.108 29.6083C105.178 29.6083 105.757 28.911 105.757 28.1531C105.757 27.2325 104.658 26.9505 103.499 26.594C102.044 26.1334 100.426 25.5693 100.426 23.5049C100.426 21.7676 101.94 20.4012 104.019 20.4012C105.772 20.4012 106.781 21.0697 107.658 21.9756L105.994 23.2376C105.534 22.5547 104.895 22.1982 104.034 22.1982C103.054 22.1982 102.519 22.7329 102.519 23.4305C102.519 24.292 103.559 24.5743 104.732 24.9605C106.203 25.4355 107.866 26.089 107.866 28.1681C107.866 29.8757 106.499 31.5395 104.123 31.5395C102.163 31.5392 100.871 30.7071 99.8907 29.5936Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M108.03 22.7029H109.515V21.3812L111.535 20V22.7029H113.302V24.4999H111.535V27.7519C111.535 29.2669 111.743 29.5045 113.302 29.5045V31.3904H113.02C110.332 31.3904 109.515 30.5292 109.515 27.7672V24.4999H108.03L108.03 22.7029Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M113.838 27.0543C113.838 24.5296 115.827 22.5247 118.337 22.5247C120.832 22.5247 122.837 24.5296 122.837 27.0543C122.837 29.5639 120.832 31.5689 118.337 31.5689C115.827 31.5689 113.838 29.5639 113.838 27.0543ZM120.862 27.0543C120.862 25.599 119.747 24.4108 118.337 24.4108C116.896 24.4108 115.812 25.599 115.812 27.0543C115.812 28.4949 116.896 29.6828 118.337 29.6828C119.747 29.6828 120.862 28.4949 120.862 27.0543Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M125.853 22.7029V23.9949C126.254 23.1335 126.981 22.7029 128.08 22.7029C128.704 22.7029 129.223 22.8514 129.61 23.0741L128.852 24.9749C128.555 24.782 128.214 24.6334 127.649 24.6334C126.491 24.6334 125.867 25.2573 125.867 26.7569V31.3904H123.862V22.7029H125.853Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M129.834 27.069C129.834 24.5296 131.808 22.5247 134.348 22.5247C136.932 22.5247 138.818 24.4255 138.818 26.9949V27.7519H131.749C132.017 28.9701 132.997 29.8016 134.423 29.8016C135.536 29.8016 136.413 29.1928 136.828 28.2719L138.477 29.2222C137.719 30.6186 136.353 31.5686 134.423 31.5686C131.69 31.5686 129.834 29.5786 129.834 27.069ZM131.853 26.074H136.784C136.487 24.9158 135.596 24.292 134.348 24.292C133.145 24.292 132.21 25.0196 131.853 26.074Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M46.6986 13.974H43.9018L43.3866 15.4H42.5034L44.8218 9.0244H45.7878L48.097 15.4H47.2138L46.6986 13.974ZM46.4594 13.2932L45.3002 10.0548L44.141 13.2932H46.4594Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M50.4322 14.6272L51.9962 10.3584H52.8886L50.9106 15.4H49.9354L47.9574 10.3584H48.859L50.4322 14.6272Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M53.4917 12.8608C53.4917 12.3456 53.5959 11.8948 53.8045 11.5084C54.013 11.1159 54.2982 10.8123 54.6601 10.5976C55.0281 10.3829 55.4359 10.2756 55.8837 10.2756C56.3253 10.2756 56.7086 10.3707 57.0337 10.5608C57.3587 10.7509 57.601 10.9901 57.7605 11.2784V10.3584H58.6069V15.4H57.7605V14.4616C57.5949 14.756 57.3465 15.0013 57.0153 15.1976C56.6902 15.3877 56.3099 15.4828 55.8745 15.4828C55.4267 15.4828 55.0219 15.3724 54.6601 15.1516C54.2982 14.9308 54.013 14.6211 53.8045 14.2224C53.5959 13.8237 53.4917 13.3699 53.4917 12.8608ZM57.7605 12.87C57.7605 12.4897 57.6838 12.1585 57.5305 11.8764C57.3771 11.5943 57.1686 11.3796 56.9049 11.2324C56.6473 11.0791 56.3621 11.0024 56.0493 11.0024C55.7365 11.0024 55.4513 11.076 55.1937 11.2232C54.9361 11.3704 54.7306 11.5851 54.5773 11.8672C54.4239 12.1493 54.3473 12.4805 54.3473 12.8608C54.3473 13.2472 54.4239 13.5845 54.5773 13.8728C54.7306 14.1549 54.9361 14.3727 55.1937 14.526C55.4513 14.6732 55.7365 14.7468 56.0493 14.7468C56.3621 14.7468 56.6473 14.6732 56.9049 14.526C57.1686 14.3727 57.3771 14.1549 57.5305 13.8728C57.6838 13.5845 57.7605 13.2503 57.7605 12.87Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M60.2701 9.5396C60.1106 9.5396 59.9757 9.4844 59.8653 9.374C59.7549 9.2636 59.6997 9.12867 59.6997 8.9692C59.6997 8.80974 59.7549 8.6748 59.8653 8.5644C59.9757 8.454 60.1106 8.3988 60.2701 8.3988C60.4234 8.3988 60.5522 8.454 60.6565 8.5644C60.7669 8.6748 60.8221 8.80974 60.8221 8.9692C60.8221 9.12867 60.7669 9.2636 60.6565 9.374C60.5522 9.4844 60.4234 9.5396 60.2701 9.5396ZM60.6749 10.3584V15.4H59.8377V10.3584H60.6749Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M62.7549 8.592V15.4H61.9177V8.592H62.7549Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M63.869 12.8608C63.869 12.3456 63.9732 11.8948 64.1818 11.5084C64.3903 11.1159 64.6755 10.8123 65.0374 10.5976C65.4054 10.3829 65.8132 10.2756 66.261 10.2756C66.7026 10.2756 67.0859 10.3707 67.411 10.5608C67.736 10.7509 67.9783 10.9901 68.1378 11.2784V10.3584H68.9842V15.4H68.1378V14.4616C67.9722 14.756 67.7238 15.0013 67.3926 15.1976C67.0675 15.3877 66.6872 15.4828 66.2518 15.4828C65.804 15.4828 65.3992 15.3724 65.0374 15.1516C64.6755 14.9308 64.3903 14.6211 64.1818 14.2224C63.9732 13.8237 63.869 13.3699 63.869 12.8608ZM68.1378 12.87C68.1378 12.4897 68.0611 12.1585 67.9078 11.8764C67.7544 11.5943 67.5459 11.3796 67.2822 11.2324C67.0246 11.0791 66.7394 11.0024 66.4266 11.0024C66.1138 11.0024 65.8286 11.076 65.571 11.2232C65.3134 11.3704 65.1079 11.5851 64.9546 11.8672C64.8012 12.1493 64.7246 12.4805 64.7246 12.8608C64.7246 13.2472 64.8012 13.5845 64.9546 13.8728C65.1079 14.1549 65.3134 14.3727 65.571 14.526C65.8286 14.6732 66.1138 14.7468 66.4266 14.7468C66.7394 14.7468 67.0246 14.6732 67.2822 14.526C67.5459 14.3727 67.7544 14.1549 67.9078 13.8728C68.0611 13.5845 68.1378 13.2503 68.1378 12.87Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M71.3282 11.2968C71.4999 10.9963 71.7514 10.7509 72.0826 10.5608C72.4138 10.3707 72.791 10.2756 73.2142 10.2756C73.668 10.2756 74.0759 10.3829 74.4378 10.5976C74.7996 10.8123 75.0848 11.1159 75.2934 11.5084C75.5019 11.8948 75.6062 12.3456 75.6062 12.8608C75.6062 13.3699 75.5019 13.8237 75.2934 14.2224C75.0848 14.6211 74.7966 14.9308 74.4286 15.1516C74.0667 15.3724 73.6619 15.4828 73.2142 15.4828C72.7787 15.4828 72.3954 15.3877 72.0642 15.1976C71.7391 15.0075 71.4938 14.7652 71.3282 14.4708V15.4H70.491V8.592H71.3282V11.2968ZM74.7506 12.8608C74.7506 12.4805 74.6739 12.1493 74.5206 11.8672C74.3672 11.5851 74.1587 11.3704 73.895 11.2232C73.6374 11.076 73.3522 11.0024 73.0394 11.0024C72.7327 11.0024 72.4475 11.0791 72.1838 11.2324C71.9262 11.3796 71.7176 11.5973 71.5582 11.8856C71.4048 12.1677 71.3282 12.4959 71.3282 12.87C71.3282 13.2503 71.4048 13.5845 71.5582 13.8728C71.7176 14.1549 71.9262 14.3727 72.1838 14.526C72.4475 14.6732 72.7327 14.7468 73.0394 14.7468C73.3522 14.7468 73.6374 14.6732 73.895 14.526C74.1587 14.3727 74.3672 14.1549 74.5206 13.8728C74.6739 13.5845 74.7506 13.2472 74.7506 12.8608Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M77.5454 8.592V15.4H76.7082V8.592H77.5454Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M83.6642 12.686C83.6642 12.8455 83.655 13.0141 83.6366 13.192H79.607C79.6377 13.6888 79.8064 14.0783 80.113 14.3604C80.4258 14.6364 80.803 14.7744 81.2446 14.7744C81.6065 14.7744 81.907 14.6916 82.1462 14.526C82.3916 14.3543 82.5633 14.1273 82.6614 13.8452H83.563C83.4281 14.3297 83.1582 14.7253 82.7534 15.032C82.3486 15.3325 81.8457 15.4828 81.2446 15.4828C80.7662 15.4828 80.3369 15.3755 79.9566 15.1608C79.5825 14.9461 79.2881 14.6425 79.0734 14.25C78.8587 13.8513 78.7514 13.3913 78.7514 12.87C78.7514 12.3487 78.8557 11.8917 79.0642 11.4992C79.2728 11.1067 79.5641 10.8061 79.9382 10.5976C80.3185 10.3829 80.754 10.2756 81.2446 10.2756C81.723 10.2756 82.1462 10.3799 82.5142 10.5884C82.8822 10.7969 83.1643 11.0852 83.3606 11.4532C83.563 11.8151 83.6642 12.226 83.6642 12.686ZM82.7994 12.5112C82.7994 12.1923 82.7289 11.9193 82.5878 11.6924C82.4467 11.4593 82.2536 11.2845 82.0082 11.168C81.769 11.0453 81.5022 10.984 81.2078 10.984C80.7846 10.984 80.4227 11.1189 80.1222 11.3888C79.8278 11.6587 79.6591 12.0328 79.6162 12.5112H82.7994Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M89.6048 15.4828C89.1326 15.4828 88.7032 15.3755 88.3168 15.1608C87.9366 14.9461 87.636 14.6425 87.4152 14.25C87.2006 13.8513 87.0932 13.3913 87.0932 12.87C87.0932 12.3548 87.2036 11.9009 87.4244 11.5084C87.6514 11.1097 87.958 10.8061 88.3444 10.5976C88.7308 10.3829 89.1632 10.2756 89.6416 10.2756C90.12 10.2756 90.5524 10.3829 90.9388 10.5976C91.3252 10.8061 91.6288 11.1067 91.8496 11.4992C92.0766 11.8917 92.19 12.3487 92.19 12.87C92.19 13.3913 92.0735 13.8513 91.8404 14.25C91.6135 14.6425 91.3038 14.9461 90.9112 15.1608C90.5187 15.3755 90.0832 15.4828 89.6048 15.4828ZM89.6048 14.7468C89.9054 14.7468 90.1875 14.6763 90.4512 14.5352C90.715 14.3941 90.9266 14.1825 91.086 13.9004C91.2516 13.6183 91.3344 13.2748 91.3344 12.87C91.3344 12.4652 91.2547 12.1217 91.0952 11.8396C90.9358 11.5575 90.7272 11.3489 90.4696 11.214C90.212 11.0729 89.933 11.0024 89.6324 11.0024C89.3258 11.0024 89.0436 11.0729 88.786 11.214C88.5346 11.3489 88.3322 11.5575 88.1788 11.8396C88.0255 12.1217 87.9488 12.4652 87.9488 12.87C87.9488 13.2809 88.0224 13.6275 88.1696 13.9096C88.323 14.1917 88.5254 14.4033 88.7768 14.5444C89.0283 14.6793 89.3043 14.7468 89.6048 14.7468Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M95.9312 10.2664C96.5445 10.2664 97.0413 10.4535 97.4216 10.8276C97.8019 11.1956 97.992 11.7292 97.992 12.4284V15.4H97.164V12.548C97.164 12.0451 97.0383 11.6617 96.7868 11.398C96.5353 11.1281 96.1919 10.9932 95.7564 10.9932C95.3148 10.9932 94.9621 11.1312 94.6984 11.4072C94.4408 11.6832 94.312 12.0849 94.312 12.6124V15.4H93.4748V10.3584H94.312V11.076C94.4776 10.8184 94.7015 10.6191 94.9836 10.478C95.2719 10.3369 95.5877 10.2664 95.9312 10.2664Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "9", y: "7", width: "26", height: "26", rx: "10", fill: "url(#paint0_angular_1303_2200)" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M25.7914 16.5695L25.738 16.3341C25.738 14.2733 24.0609 12.5968 21.9997 12.5968C19.9385 12.5968 18.2617 14.2733 18.2617 16.3341L18.2081 16.5695H15.1387L15.966 24.2826C16.1318 25.8515 17.4549 27.0421 19.0326 27.0421H24.9669C26.5446 27.0421 27.8677 25.8515 28.0334 24.2828L28.8609 16.5695H25.7914ZM19.8331 16.5695L19.8934 16.3341C19.8934 15.1729 20.8383 14.2281 21.9997 14.2281C23.1613 14.2281 24.1063 15.1729 24.1063 16.3341L24.1664 16.5695H19.8331Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("defs", { children: /* @__PURE__ */ jsxRuntime.jsxs(
          "radialGradient",
          {
            id: "paint0_angular_1303_2200",
            cx: "0",
            cy: "0",
            r: "1",
            gradientUnits: "userSpaceOnUse",
            gradientTransform: "translate(22 20) rotate(88.8309) scale(13.0027)",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.000415415", stopColor: "#F4605E" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.0642377", stopColor: "#E94B80" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.128396", stopColor: "#DE33A4" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.186654", stopColor: "#D41AC8" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.250949", stopColor: "#CB06E5" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.281719", stopColor: "#C902EC" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.316858", stopColor: "#CB04E5" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.371347", stopColor: "#D108D3" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.43351", stopColor: "#D80DBA" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.504024", stopColor: "#E1139E" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.59576", stopColor: "#EC1E7B" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.673288", stopColor: "#F22A65" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.713795", stopColor: "#F5355B" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.754495", stopColor: "#F74452" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.818581", stopColor: "#F75651" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.878478", stopColor: "#F76051" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.938046", stopColor: "#F76551" })
            ]
          }
        ) })
      ] })
    }
  );
};
var AppGalleryButton = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "a",
    {
      "aria-label": "Explore it on AppGallery",
      href: "#",
      ...props,
      className: cx(
        "rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: size === "md" ? 133 : 147, height: size === "md" ? 40 : 44, viewBox: "0 0 133 40", fill: "none", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M45.3962 25.4116H48.8919L47.6404 22.0615C47.4682 21.5986 47.2989 21.0875 47.1319 20.5276C46.9813 21.0229 46.817 21.5286 46.6394 22.0453L45.3962 25.4116ZM49.4893 27.0021H44.8068L43.6607 30.1344H41.6021L46.1874 18.4368H48.133L52.8234 30.1344H50.6599L49.4893 27.0021Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M58.8962 28.0072C59.3026 27.461 59.5058 26.663 59.5058 25.6135C59.5058 24.6396 59.3375 23.933 59.0013 23.4942C58.6647 23.0557 58.2167 22.8364 57.657 22.8364C57.2695 22.8364 56.9117 22.9281 56.5834 23.1109C56.2551 23.2939 55.9429 23.5387 55.6469 23.8455V28.5117C55.8461 28.6085 56.0775 28.6853 56.3413 28.7416C56.605 28.7984 56.8661 28.8266 57.1242 28.8266C57.8994 28.8266 58.4898 28.5533 58.8962 28.0072ZM53.653 23.555C53.653 22.9092 53.6314 22.1986 53.5885 21.4237H55.4613C55.5311 21.7844 55.5797 22.1531 55.6066 22.5297C56.3815 21.6849 57.2695 21.2622 58.2706 21.2622C58.8519 21.2622 59.3901 21.4088 59.8853 21.7021C60.3802 21.9955 60.7799 22.4583 61.0839 23.0906C61.3882 23.7231 61.5402 24.5265 61.5402 25.5005C61.5402 26.5177 61.3666 27.387 61.0194 28.108C60.6722 28.8294 60.1866 29.3754 59.5623 29.747C58.9381 30.1181 58.2167 30.3039 57.3989 30.3039C56.8066 30.3039 56.2226 30.2042 55.6469 30.0053V33.6056L53.653 33.7752V23.555Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M67.9935 28.0072C68.3999 27.461 68.6031 26.663 68.6031 25.6135C68.6031 24.6396 68.4349 23.933 68.0986 23.4942C67.7621 23.0557 67.3141 22.8364 66.7543 22.8364C66.3669 22.8364 66.009 22.9281 65.6807 23.1109C65.3522 23.2939 65.0402 23.5387 64.7442 23.8455V28.5117C64.9434 28.6085 65.1746 28.6853 65.4386 28.7416C65.7021 28.7984 65.9631 28.8266 66.2215 28.8266C66.9964 28.8266 67.5871 28.5533 67.9935 28.0072ZM62.7501 23.555C62.7501 22.9092 62.7285 22.1986 62.6855 21.4237H64.5586C64.6285 21.7844 64.677 22.1531 64.7039 22.5297C65.4789 21.6849 66.3669 21.2622 67.3679 21.2622C67.9493 21.2622 68.4871 21.4088 68.9826 21.7021C69.4775 21.9955 69.8772 22.4583 70.1815 23.0906C70.4852 23.7231 70.6375 24.5265 70.6375 25.5005C70.6375 26.5177 70.4637 27.387 70.1167 28.108C69.7695 28.8294 69.2837 29.3754 68.6597 29.747C68.0351 30.1181 67.314 30.3039 66.4959 30.3039C65.9039 30.3039 65.3199 30.2042 64.7442 30.0053V33.6056L62.7501 33.7752V23.555Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M74.3005 29.5813C73.4391 29.1053 72.7773 28.4229 72.3146 27.5349C71.8514 26.6469 71.6202 25.5974 71.6202 24.3864C71.6202 23.0734 71.8866 21.9578 72.4194 21.0401C72.9522 20.1227 73.6775 19.4337 74.5949 18.9735C75.5127 18.5134 76.5418 18.2833 77.6831 18.2833C78.3557 18.2833 78.9975 18.3574 79.6085 18.5053C80.2191 18.6534 80.7882 18.8564 81.3159 19.1149L80.8071 20.6486C79.7469 20.1428 78.7351 19.8898 77.7719 19.8898C76.9591 19.8898 76.2474 20.0634 75.6367 20.4106C75.0258 20.7578 74.5506 21.2677 74.2117 21.9404C73.8725 22.6132 73.7031 23.4258 73.7031 24.3783C73.7031 25.2128 73.8335 25.9526 74.0943 26.5984C74.3557 27.2442 74.7674 27.7557 75.3298 28.1323C75.8922 28.509 76.6013 28.6973 77.457 28.6973C77.8445 28.6973 78.2319 28.6651 78.6194 28.6005C79.0069 28.536 79.3703 28.4418 79.7093 28.3179V25.9526H77.005V24.4026H81.6469V29.3272C80.9794 29.6392 80.2783 29.8789 79.5439 30.0456C78.809 30.2123 78.0786 30.2957 77.3519 30.2957C76.1786 30.2957 75.1613 30.0579 74.3005 29.5813Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M87.5381 28.5197C87.9522 28.3208 88.2914 28.073 88.5551 27.7771V26.1625C88.0114 26.1034 87.5674 26.0737 87.2231 26.0737C86.3997 26.0737 85.8303 26.2068 85.5159 26.4734C85.2007 26.7394 85.0434 27.0989 85.0434 27.5509C85.0434 27.9818 85.1578 28.3005 85.3866 28.5077C85.6154 28.7149 85.9261 28.8184 86.3189 28.8184C86.717 28.8184 87.1234 28.7189 87.5381 28.5197ZM88.7327 30.1344C88.6626 29.7952 88.6167 29.4106 88.5954 28.98C88.2887 29.3461 87.8893 29.6568 87.3965 29.9125C86.9045 30.168 86.3485 30.2957 85.7295 30.2957C85.229 30.2957 84.773 30.1976 84.361 30.001C83.9498 29.8048 83.6226 29.5087 83.3805 29.113C83.1383 28.7176 83.017 28.2347 83.017 27.6639C83.017 26.8192 83.321 26.145 83.9293 25.6416C84.5375 25.1385 85.5519 24.887 86.9727 24.887C87.5055 24.887 88.033 24.9248 88.5551 25V24.8305C88.5551 24.0609 88.3909 23.5187 88.0626 23.2036C87.7343 22.889 87.2634 22.7316 86.6501 22.7316C86.2247 22.7316 85.7701 22.7935 85.2855 22.9172C84.8013 23.0411 84.3759 23.189 84.0101 23.3612L83.6951 21.9081C84.0503 21.7465 84.5186 21.5986 85.0999 21.464C85.6813 21.3297 86.2946 21.2622 86.9405 21.2622C87.6941 21.2622 88.3343 21.3765 88.8618 21.6052C89.3893 21.834 89.801 22.2271 90.097 22.7838C90.393 23.3411 90.541 24.0906 90.541 25.0323V28.4954C90.541 28.8562 90.5623 29.4027 90.6055 30.1344H88.7327Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M92.0709 28.0434V17.7505L94.0567 17.5891V27.6882C94.0567 28.0597 94.1199 28.3218 94.2463 28.4754C94.3727 28.6285 94.5732 28.7056 94.8479 28.7056C94.9716 28.7056 95.1466 28.676 95.3724 28.6168L95.6066 30.0456C95.418 30.121 95.1882 30.1816 94.9167 30.2272C94.6447 30.2728 94.3876 30.2957 94.1455 30.2957C92.762 30.2957 92.0709 29.5451 92.0709 28.0434Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M97.0356 28.0434V17.7505L99.0215 17.5891V27.6882C99.0215 28.0597 99.0847 28.3218 99.2111 28.4754C99.3378 28.6285 99.5383 28.7056 99.8127 28.7056C99.9365 28.7056 100.111 28.676 100.338 28.6168L100.572 30.0456C100.383 30.121 100.153 30.1816 99.8815 30.2272C99.6095 30.2728 99.3524 30.2957 99.1103 30.2957C97.7271 30.2957 97.0356 29.5451 97.0356 28.0434Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M106.795 24.7659C106.755 24.0716 106.581 23.551 106.269 23.2036C105.957 22.8568 105.539 22.683 105.019 22.683C104.512 22.683 104.091 22.8581 103.755 23.2078C103.419 23.5578 103.197 24.0771 103.096 24.7659H106.795ZM108.739 26.0333H103.04C103.131 27.8579 104 28.7701 105.648 28.7701C106.056 28.7701 106.475 28.7203 106.904 28.6208C107.331 28.521 107.741 28.388 108.133 28.221L108.571 29.5853C107.595 30.0592 106.501 30.2957 105.285 30.2957C104.357 30.2957 103.579 30.121 102.944 29.7711C102.307 29.4213 101.829 28.9181 101.509 28.2613C101.19 27.6051 101.03 26.8138 101.03 25.888C101.03 24.9248 101.199 24.0958 101.539 23.4016C101.877 22.7073 102.349 22.1773 102.955 21.8112C103.56 21.4453 104.259 21.2622 105.051 21.2622C105.875 21.2622 106.56 21.4547 107.112 21.8396C107.664 22.2241 108.072 22.737 108.339 23.3773C108.605 24.018 108.739 24.7255 108.739 25.5005V26.0333Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M110.248 23.6115C110.248 23.1326 110.224 22.4034 110.181 21.4237H112.048C112.08 21.6659 112.109 21.9552 112.141 22.2916C112.171 22.6279 112.189 22.901 112.2 23.1109C112.432 22.7288 112.659 22.4073 112.883 22.1463C113.107 21.8851 113.368 21.6727 113.667 21.5083C113.965 21.3443 114.304 21.2622 114.688 21.2622C114.995 21.2622 115.256 21.2946 115.477 21.3592L115.227 23.0868C115.035 23.0276 114.819 22.9979 114.581 22.9979C114.115 22.9979 113.704 23.1177 113.355 23.3573C113.005 23.5965 112.632 23.9908 112.232 24.5398V30.1344H110.248V23.6115Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M116.597 33.6984C116.307 33.6475 116.067 33.5896 115.88 33.5251L116.243 32.072C116.376 32.1094 116.547 32.1458 116.752 32.1808C116.955 32.216 117.149 32.2333 117.333 32.2333C118.216 32.2333 118.877 31.6653 119.317 30.5299L119.448 30.207L116.235 21.4237H118.373L119.989 26.332C120.251 27.1717 120.421 27.8149 120.496 28.2613C120.648 27.6317 120.824 27.0021 121.029 26.3724L122.669 21.4237H124.677L121.475 30.2475C121.173 31.0816 120.845 31.7541 120.496 32.2656C120.147 32.7768 119.733 33.1562 119.259 33.4039C118.781 33.6512 118.208 33.7752 117.533 33.7752C117.2 33.7752 116.888 33.7499 116.597 33.6984Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M41.5933 7.30106H45.1474L45.0474 8.15946H42.6349V9.82186H44.9098V10.6261H42.6349V12.4677H45.1765L45.089 13.3344H41.5933V7.30106Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M47.5973 10.2552L45.7223 7.30106H46.9055L48.1765 9.472L49.514 7.30106H50.6639L48.8055 10.2176L50.8181 13.3344H49.6181L48.1807 10.9595L46.7181 13.3344H45.5682L47.5973 10.2552Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M54.1973 9.99466C54.4194 9.7936 54.5306 9.50933 54.5306 9.14266C54.5306 8.7704 54.4172 8.50266 54.1911 8.33866C53.9647 8.17466 53.6319 8.0928 53.1932 8.0928H52.6266V10.2344C52.8876 10.276 53.0876 10.2968 53.2266 10.2968C53.6514 10.2968 53.9751 10.1963 54.1973 9.99466ZM51.5847 7.30106H53.2098C53.9735 7.30106 54.5583 7.4568 54.9639 7.76773C55.3695 8.07893 55.5722 8.5288 55.5722 9.1176C55.5722 9.5176 55.4813 9.8672 55.2994 10.1656C55.1173 10.4643 54.8639 10.6936 54.5388 10.8531C54.214 11.0131 53.8402 11.0928 53.418 11.0928C53.1876 11.0928 52.9236 11.0651 52.6266 11.0093V13.3344H51.5847V7.30106Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M56.6015 7.30106H57.6431V12.4427H60.1389L60.0514 13.3344H56.6015V7.30106Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M64.4223 12.2989C64.714 12.1032 64.9319 11.8339 65.0764 11.4907C65.221 11.1477 65.2932 10.7552 65.2932 10.3136C65.2932 9.88026 65.2292 9.49439 65.1015 9.15519C64.9735 8.81625 64.7695 8.54639 64.489 8.34479C64.2084 8.14346 63.8474 8.04266 63.4055 8.04266C62.9834 8.04266 62.625 8.14479 62.3306 8.34906C62.0362 8.55306 61.8154 8.82692 61.6682 9.16986C61.521 9.51306 61.4474 9.89145 61.4474 10.3053C61.4474 10.7413 61.5167 11.1317 61.6556 11.476C61.7943 11.8205 62.0068 12.0928 62.2932 12.2928C62.5791 12.4928 62.9332 12.5928 63.3556 12.5928C63.7751 12.5928 64.1306 12.4947 64.4223 12.2989ZM61.7223 13.0387C61.2807 12.7859 60.9431 12.4309 60.7098 11.9739C60.4764 11.5171 60.3599 10.9859 60.3599 10.3803C60.3599 9.74426 60.4839 9.18799 60.7327 8.71146C60.9813 8.23519 61.3396 7.86719 61.8076 7.60719C62.2756 7.34772 62.8277 7.21759 63.4639 7.21759C64.0722 7.21759 64.5959 7.34346 65.0348 7.59466C65.4735 7.84639 65.8084 8.19972 66.0388 8.65519C66.2695 9.11092 66.3847 9.63865 66.3847 10.2387C66.3847 10.8859 66.2591 11.4485 66.0076 11.9261C65.7562 12.4037 65.3981 12.772 64.9327 13.0301C64.4674 13.2885 63.921 13.4177 63.2932 13.4177C62.6876 13.4177 62.1639 13.2915 61.7223 13.0387Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M69.1807 10.1552C69.4333 10.1552 69.657 10.1061 69.8514 10.0072C70.0458 9.9088 70.1973 9.76986 70.3055 9.59066C70.4141 9.41146 70.4682 9.20373 70.4682 8.96773C70.4682 8.66506 70.3722 8.44346 70.1807 8.3032C69.989 8.16293 69.7098 8.0928 69.3431 8.0928H68.589V10.1552H69.1807ZM67.5474 7.30106H69.4349C70.1237 7.30106 70.6453 7.43866 70.9994 7.7136C71.3536 7.98853 71.5306 8.38186 71.5306 8.8928C71.5306 9.21226 71.4666 9.4936 71.3389 9.73653C71.2111 9.97973 71.0528 10.1776 70.864 10.3301C70.6749 10.4829 70.4807 10.5968 70.2807 10.672L72.1349 13.3344H70.9266L69.3557 10.9427H68.589V13.3344H67.5474V7.30106Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M72.9599 7.30106H76.5141L76.4141 8.15946H74.0015V9.82186H76.2765V10.6261H74.0015V12.4677H76.5431L76.4556 13.3344H72.9599V7.30106Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M80.3807 7.30106H81.4223V13.3344H80.3807V7.30106Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M84.1765 8.172H82.3055L82.3973 7.30106H87.0933L86.9973 8.172H85.218V13.3344H84.1765V8.172Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M94.3141 12.2989C94.6055 12.1032 94.8237 11.8339 94.9682 11.4907C95.1125 11.1477 95.1847 10.7552 95.1847 10.3136C95.1847 9.88026 95.1207 9.49439 94.9933 9.15519C94.8653 8.81625 94.661 8.54639 94.3807 8.34479C94.0999 8.14346 93.7389 8.04266 93.2973 8.04266C92.8749 8.04266 92.5167 8.14479 92.2223 8.34906C91.9277 8.55306 91.7069 8.82692 91.5599 9.16986C91.4125 9.51306 91.3389 9.89145 91.3389 10.3053C91.3389 10.7413 91.4082 11.1317 91.5474 11.476C91.6861 11.8205 91.8986 12.0928 92.1847 12.2928C92.4709 12.4928 92.825 12.5928 93.2474 12.5928C93.6666 12.5928 94.0223 12.4947 94.3141 12.2989ZM91.6141 13.0387C91.1722 12.7859 90.8349 12.4309 90.6015 11.9739C90.3682 11.5171 90.2514 10.9859 90.2514 10.3803C90.2514 9.74426 90.3757 9.18799 90.6245 8.71146C90.8727 8.23519 91.2311 7.86719 91.6994 7.60719C92.1674 7.34772 92.7194 7.21759 93.3557 7.21759C93.9639 7.21759 94.4874 7.34346 94.9266 7.59466C95.3653 7.84639 95.6999 8.19972 95.9306 8.65519C96.161 9.11092 96.2765 9.63865 96.2765 10.2387C96.2765 10.8859 96.1506 11.4485 95.8994 11.9261C95.6479 12.4037 95.2895 12.772 94.8245 13.0301C94.3591 13.2885 93.8125 13.4177 93.1847 13.4177C92.5791 13.4177 92.0557 13.2915 91.6141 13.0387Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M97.4389 7.30106H98.6349L101.619 11.976C101.592 11.5317 101.581 11.1219 101.581 10.7469V7.30106H102.547V13.3344H101.389L98.3599 8.58426C98.3903 9.12346 98.4055 9.60106 98.4055 10.0176V13.3344H97.4389V7.30106Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M26.9417 7.33329H15.8633C10.6446 7.33329 8.73584 9.24209 8.73584 14.4608V25.5393C8.73584 30.7579 10.6446 32.6666 15.8633 32.6666H26.9382C32.1569 32.6666 34.0692 30.7579 34.0692 25.5393V14.4608C34.0692 9.24209 32.1604 7.33329 26.9417 7.33329",
            fill: "#C91C2E"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M19.7881 22.0255H20.8041L20.2944 20.8404L19.7881 22.0255ZM19.5379 22.6229L19.2366 23.3125H18.5504L20.0097 20.0021H20.6025L22.0558 23.3125H21.3513L21.0537 22.6229H19.5379ZM30.5787 23.3102H31.2419V20.0021H30.5787V23.3102ZM27.9395 21.8887H29.1616V21.2859H27.9395V20.6078H29.7137V20.0042H27.2766V23.3121H29.7777V22.7088H27.9395V21.8887ZM25.3046 22.2796L24.5526 20.002H24.0043L23.2523 22.2796L22.5206 20.0036H21.8054L22.9598 23.314H23.516L24.2691 21.1395L25.0219 23.314H25.5832L26.7347 20.0036H26.0379L25.3046 22.2796ZM17.5382 21.8979C17.5382 22.4364 17.2707 22.7241 16.7851 22.7241C16.2969 22.7241 16.0281 22.4283 16.0281 21.875V20.004H15.356V21.8979C15.356 22.8296 15.8736 23.3638 16.776 23.3638C17.6872 23.3638 18.2099 22.8194 18.2099 21.8705V20.002H17.5382V21.8979ZM13.7526 20.0021H14.4243V23.3142H13.7526V21.9692H12.235V23.3142H11.563V20.0021H12.235V21.3383H13.7526V20.0021Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M21.4023 15.7851C19.0773 15.7851 17.1855 13.8933 17.1855 11.5683H17.7813C17.7813 13.5649 19.4055 15.1894 21.4023 15.1894C23.3991 15.1894 25.0234 13.5649 25.0234 11.5683H25.6191C25.6191 13.8933 23.7274 15.7851 21.4023 15.7851",
            fill: "white"
          }
        )
      ] })
    }
  );
};
var CheckboxBase = ({
  className,
  isSelected,
  isDisabled,
  isIndeterminate,
  size = "sm",
  isFocusVisible = false
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: cx(
        "relative flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset",
        size === "md" && "size-5 rounded-md",
        (isSelected || isIndeterminate) && "bg-brand-solid ring-brand-solid",
        isDisabled && "cursor-not-allowed opacity-50",
        isDisabled && !(isSelected || isIndeterminate) && "bg-tertiary",
        isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "svg",
          {
            "aria-hidden": "true",
            viewBox: "0 0 14 14",
            fill: "none",
            className: cx(
              "pointer-events-none absolute h-3 w-2.5 text-fg-white opacity-0 transition-inherit-all",
              size === "md" && "size-3.5",
              isIndeterminate && "opacity-100"
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M2.91675 7H11.0834",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "svg",
          {
            "aria-hidden": "true",
            viewBox: "0 0 14 14",
            fill: "none",
            className: cx(
              "pointer-events-none absolute size-3 text-fg-white opacity-0 transition-inherit-all",
              size === "md" && "size-3.5",
              isSelected && !isIndeterminate && "opacity-100"
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M11.6666 3.5L5.24992 9.91667L2.33325 7",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          }
        )
      ]
    }
  );
};
CheckboxBase.displayName = "CheckboxBase";
var Checkbox = ({
  label,
  hint,
  size = "sm",
  className,
  ...ariaCheckboxProps
}) => {
  const sizes13 = {
    sm: {
      root: "gap-2",
      textWrapper: "",
      label: "text-sm font-medium",
      hint: "text-sm"
    },
    md: {
      root: "gap-3",
      textWrapper: "gap-0.5",
      label: "text-md font-medium",
      hint: "text-md"
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Checkbox,
    {
      ...ariaCheckboxProps,
      className: (state) => cx(
        "flex items-start",
        state.isDisabled && "cursor-not-allowed",
        sizes13[size].root,
        typeof className === "function" ? className(state) : className
      ),
      children: ({ isSelected, isIndeterminate, isDisabled, isFocusVisible }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          CheckboxBase,
          {
            size,
            isSelected,
            isIndeterminate,
            isDisabled,
            isFocusVisible,
            className: label || hint ? "mt-0.5" : ""
          }
        ),
        (label || hint) && /* @__PURE__ */ jsxRuntime.jsxs(
          "div",
          {
            className: cx("inline-flex flex-col", sizes13[size].textWrapper),
            children: [
              label && /* @__PURE__ */ jsxRuntime.jsx(
                "p",
                {
                  className: cx(
                    "text-secondary select-none",
                    sizes13[size].label
                  ),
                  children: label
                }
              ),
              hint && /* @__PURE__ */ jsxRuntime.jsx(
                "span",
                {
                  className: cx("text-tertiary", sizes13[size].hint),
                  onClick: (event) => event.stopPropagation(),
                  children: hint
                }
              )
            ]
          }
        )
      ] })
    }
  );
};
Checkbox.displayName = "Checkbox";
var RadioGroupContext = React3.createContext(null);
var RadioButtonBase = ({ className, isFocusVisible, isSelected, isDisabled, size = "sm" }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full bg-primary ring-1 ring-primary ring-inset",
        size === "md" && "size-5",
        isSelected && "bg-brand-solid ring-brand-solid",
        isDisabled && "cursor-not-allowed opacity-50",
        isDisabled && !isSelected && "bg-tertiary",
        isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring",
        className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("size-1.5 rounded-full bg-fg-white opacity-0 transition-inherit-all", size === "md" && "size-2", isSelected && "opacity-100") })
    }
  );
};
RadioButtonBase.displayName = "RadioButtonBase";
var RadioButton = ({ label, hint, className, size = "sm", ...ariaRadioProps }) => {
  const context = React3.useContext(RadioGroupContext);
  size = context?.size ?? size;
  const sizes13 = {
    sm: {
      root: "gap-2",
      textWrapper: "",
      label: "text-sm font-medium",
      hint: "text-sm"
    },
    md: {
      root: "gap-3",
      textWrapper: "gap-0.5",
      label: "text-md font-medium",
      hint: "text-md"
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Radio,
    {
      ...ariaRadioProps,
      className: (state) => cx(
        "flex items-start",
        state.isDisabled && "cursor-not-allowed",
        sizes13[size].root,
        typeof className === "function" ? className(state) : className
      ),
      children: ({ isSelected, isDisabled, isFocusVisible }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          RadioButtonBase,
          {
            size,
            isSelected,
            isDisabled,
            isFocusVisible,
            className: label || hint ? "mt-0.5" : ""
          }
        ),
        (label || hint) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("inline-flex flex-col", sizes13[size].textWrapper), children: [
          label && /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("text-secondary select-none", sizes13[size].label), children: label }),
          hint && /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("text-tertiary", sizes13[size].hint), onClick: (event) => event.stopPropagation(), children: hint })
        ] })
      ] })
    }
  );
};
RadioButton.displayName = "RadioButton";
var RadioGroup = ({ children, className, size = "sm", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(RadioGroupContext.Provider, { value: { size }, children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.RadioGroup, { ...props, className: cx("flex flex-col gap-4", className), children }) });
};
var ToggleBase = ({ className, isHovered, isDisabled, isFocusVisible, isSelected, slim, size = "sm" }) => {
  const styles14 = {
    default: {
      sm: {
        root: "h-5 w-9 p-0.5",
        switch: cx("size-4", isSelected && "translate-x-4")
      },
      md: {
        root: "h-6 w-11 p-0.5",
        switch: cx("size-5", isSelected && "translate-x-5")
      }
    },
    slim: {
      sm: {
        root: "h-4 w-8",
        switch: cx("size-4", isSelected && "translate-x-4")
      },
      md: {
        root: "h-5 w-10",
        switch: cx("size-5", isSelected && "translate-x-5")
      }
    }
  };
  const classes = slim ? styles14.slim[size] : styles14.default[size];
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "cursor-pointer rounded-full bg-tertiary ring-[0.5px] ring-secondary outline-focus-ring transition duration-150 ease-linear ring-inset",
        isSelected && "bg-brand-solid",
        isSelected && isHovered && "bg-brand-solid_hover",
        isDisabled && "cursor-not-allowed opacity-50",
        isFocusVisible && "outline-2 outline-offset-2",
        slim && "ring-1",
        slim && isSelected && "ring-transparent",
        classes.root,
        className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx(
        "div",
        {
          style: {
            transition: "transform 0.15s ease-in-out, translate 0.15s ease-in-out, border-color 0.1s linear, background-color 0.1s linear"
          },
          className: cx(
            "rounded-full bg-fg-white shadow-sm",
            slim && "shadow-xs",
            slim && "border border-toggle-border",
            slim && isSelected && "border-toggle-slim-border_pressed",
            slim && isSelected && isHovered && "border-toggle-slim-border_pressed-hover",
            classes.switch
          )
        }
      )
    }
  );
};
var styles5 = {
  sm: {
    root: "gap-2",
    textWrapper: "",
    label: "text-sm font-medium",
    hint: "text-sm"
  },
  md: {
    root: "gap-3",
    textWrapper: "gap-0.5",
    label: "text-md font-medium",
    hint: "text-md"
  }
};
var Toggle = ({ label, hint, className, size = "sm", slim, ...ariaSwitchProps }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Switch,
    {
      ...ariaSwitchProps,
      className: (state) => cx(
        "flex w-max items-start",
        state.isDisabled && "cursor-not-allowed",
        styles5[size].root,
        typeof className === "function" ? className(state) : className
      ),
      children: ({ isSelected, isDisabled, isFocusVisible, isHovered }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          ToggleBase,
          {
            slim,
            size,
            isHovered,
            isDisabled,
            isFocusVisible,
            isSelected,
            className: slim ? "mt-0.5" : ""
          }
        ),
        (label || hint) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("flex flex-col", styles5[size].textWrapper), children: [
          label && /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("text-secondary select-none", styles5[size].label), children: label }),
          hint && /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("text-tertiary", styles5[size].hint), onClick: (event) => event.stopPropagation(), children: hint })
        ] })
      ] })
    }
  );
};
var DropdownMenu = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Menu,
    {
      ...props,
      className: (state) => cx(
        "h-min overflow-y-auto py-1 outline-hidden select-none",
        typeof props.className === "function" ? props.className(state) : props.className
      )
    }
  );
};
var DropdownPopover = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Popover,
    {
      placement: "bottom right",
      ...props,
      className: (state) => cx(
        "w-62 origin-(--trigger-anchor-point) overflow-auto rounded-lg bg-primary shadow-lg ring-1 ring-secondary_alt will-change-transform",
        state.isEntering && "duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5",
        state.isExiting && "duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5",
        typeof props.className === "function" ? props.className(state) : props.className
      ),
      children: props.children
    }
  );
};
var Dropdown = {
  Root: reactAriaComponents.MenuTrigger,
  Popover: DropdownPopover,
  Menu: DropdownMenu};
var accounts = [
  {
    id: "caitlyn",
    name: "Caitlyn King",
    email: "caitlyn@untitledui.com",
    avatar: "https://www.untitledui.com/images/avatars/caitlyn-king?fm=webp&q=80",
    status: "online"
  },
  {
    id: "sienna",
    name: "Sienna Hewitt",
    email: "sienna@untitledui.com",
    avatar: "https://www.untitledui.com/images/avatars/transparent/sienna-hewitt?bg=%23E0E0E0",
    status: "online"
  }
];
var DropdownAccountBreadcrumb = () => {
  const [selectedAccountKey, setSelectedAccountKey] = React3.useState("caitlyn");
  const selectedAccount = accounts.find(
    (account) => account.id === selectedAccountKey
  );
  return /* @__PURE__ */ jsxRuntime.jsxs(Dropdown.Root, { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      reactAriaComponents.Button,
      {
        className: ({ isPressed, isFocusVisible }) => cx(
          "flex cursor-pointer items-center gap-1.5 rounded-lg outline-0 outline-offset-2 outline-focus-ring",
          (isPressed || isFocusVisible) && "outline-2"
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex rounded-lg bg-primary p-0.5 ring-[0.5px] ring-secondary ring-inset", children: /* @__PURE__ */ jsxRuntime.jsx(
            Avatar,
            {
              size: "xs",
              src: selectedAccount?.avatar,
              className: "shadow-md",
              contentClassName: "rounded-md before:hidden"
            }
          ) }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-primary", children: selectedAccount?.name }),
          /* @__PURE__ */ jsxRuntime.jsx(icons.ChevronSelectorVertical, { className: "size-3 shrink-0 stroke-3 text-fg-quaternary" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(Dropdown.Popover, { className: "w-62", placement: "bottom left", children: /* @__PURE__ */ jsxRuntime.jsx(
      Dropdown.Menu,
      {
        disallowEmptySelection: true,
        selectionMode: "single",
        selectedKeys: [selectedAccountKey],
        onSelectionChange: (keys) => setSelectedAccountKey(Array.from(keys).join()),
        className: "flex flex-col gap-1 px-1.5 py-1.5",
        children: accounts.map((account) => /* @__PURE__ */ jsxRuntime.jsx(
          reactAriaComponents.MenuItem,
          {
            id: account.id,
            textValue: account.name,
            className: (state) => cx(
              "relative w-full cursor-pointer rounded-md px-2 py-2 text-left outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
              state.isSelected && "bg-primary_hover"
            ),
            children: ({ isSelected }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
              /* @__PURE__ */ jsxRuntime.jsxs("figure", { className: "group flex min-w-0 flex-1 items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex rounded-[10px] bg-primary p-0.5 ring-[0.5px] ring-secondary ring-inset", children: /* @__PURE__ */ jsxRuntime.jsx(
                  Avatar,
                  {
                    size: "sm",
                    src: account.avatar,
                    className: "shadow-md",
                    contentClassName: "rounded-lg before:hidden"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntime.jsxs("figcaption", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm font-semibold text-primary", children: account.name }),
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "truncate text-sm text-tertiary", children: account.email })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx(
                RadioButtonBase,
                {
                  isSelected,
                  className: "absolute top-2 right-2"
                }
              )
            ] })
          },
          account.name
        ))
      }
    ) })
  ] });
};
var FileTrigger = (props) => {
  const { children, onSelect, acceptedFileTypes, allowsMultiple, defaultCamera, acceptDirectory, ...rest } = props;
  const inputRef = React3.useRef(null);
  const domProps = utils.filterDOMProps(rest);
  const clonableElement = React3__default.default.Children.only(children);
  const mainElement = React3.cloneElement(clonableElement, {
    onClick: () => {
      if (inputRef.current?.value) {
        inputRef.current.value = "";
      }
      inputRef.current?.click();
    }
  });
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    mainElement,
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        ...domProps,
        type: "file",
        ref: inputRef,
        style: { display: "none" },
        accept: acceptedFileTypes?.toString(),
        onChange: (e) => onSelect?.(e.target.files),
        capture: defaultCamera,
        multiple: allowsMultiple,
        webkitdirectory: acceptDirectory ? "" : void 0
      }
    )
  ] });
};
var FormFieldContext = React3.createContext({});
var HookForm = ({ form, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(reactHookForm.FormProvider, { ...form, children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.Form, { ...props }) });
};
HookForm.displayName = "HookForm";
var FormField = ({
  children,
  ...props
}) => {
  const id = "form-item-" + React3.useId();
  const control = reactHookForm.useController(props);
  const withValidationBehavior = {
    ...control,
    field: {
      ...control.field,
      validationBehavior: "aria"
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    FormFieldContext.Provider,
    {
      value: {
        id,
        name: props.name,
        control
      },
      children: children && (typeof children === "function" ? children(withValidationBehavior) : children)
    }
  );
};
FormField.displayName = "FormField";
var HintText = ({ isInvalid, className, size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Text,
    {
      ...props,
      slot: isInvalid ? "errorMessage" : "description",
      className: cx(
        "text-sm text-tertiary",
        // Size
        size === "sm" && "text-xs",
        "in-data-[input-size=sm]:text-xs",
        // Invalid state
        isInvalid && "text-error-primary",
        "group-invalid:text-error-primary",
        className
      )
    }
  );
};
HintText.displayName = "HintText";
var Label = ({
  isInvalid,
  isRequired,
  tooltip,
  tooltipDescription,
  className,
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    reactAriaComponents.Label,
    {
      "data-label": "true",
      ...props,
      className: cx(
        "flex cursor-default items-center gap-0.5 text-sm font-medium text-secondary",
        className
      ),
      children: [
        props.children,
        /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            className: cx(
              "hidden text-brand-tertiary",
              isRequired && "block",
              typeof isRequired === "undefined" && "group-required:block",
              isInvalid && "text-error-primary",
              typeof isInvalid === "undefined" && "group-invalid:text-error-primary"
            ),
            children: "*"
          }
        ),
        tooltip && /* @__PURE__ */ jsxRuntime.jsx(
          Tooltip,
          {
            title: tooltip,
            description: tooltipDescription,
            placement: "top",
            children: /* @__PURE__ */ jsxRuntime.jsx(
              TooltipTrigger,
              {
                isDisabled: false,
                className: "cursor-pointer text-fg-quaternary transition duration-200 hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover",
                children: /* @__PURE__ */ jsxRuntime.jsx(icons.HelpCircle, { className: "size-4" })
              }
            )
          }
        )
      ]
    }
  );
};
Label.displayName = "Label";
var InputBase = ({
  ref,
  tooltip,
  shortcut,
  groupRef,
  size = "md",
  isInvalid,
  isDisabled,
  isRequired,
  icon: Icon,
  placeholder,
  wrapperClassName,
  tooltipClassName,
  inputClassName,
  iconClassName,
  type = "text",
  ...inputProps
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = React3.useState(false);
  const hasTrailingIcon = tooltip || isInvalid;
  const hasLeadingIcon = Icon;
  const context = React3.useContext(TextFieldContext);
  const inputSize = context?.size || size;
  const sizes13 = sortCx({
    sm: {
      root: cx(
        "px-3 py-2 text-sm",
        hasLeadingIcon && "pl-9",
        hasTrailingIcon && "pr-9"
      ),
      iconLeading: "left-3 size-4 stroke-[2.25px]",
      iconTrailing: "right-3",
      shortcut: "pr-1.5"
    },
    md: {
      root: cx(
        "px-3 py-2 text-md",
        hasLeadingIcon && "pl-10",
        hasTrailingIcon && "pr-9"
      ),
      iconLeading: "left-3 size-5",
      iconTrailing: "right-3",
      shortcut: "pr-2"
    },
    lg: {
      root: cx(
        "px-3.5 py-2.5 text-md",
        hasLeadingIcon && "pl-10.5",
        hasTrailingIcon && "pr-9.5"
      ),
      iconLeading: "left-3.5 size-5",
      iconTrailing: "right-3.5",
      shortcut: "pr-2.5"
    }
  });
  return /* @__PURE__ */ jsxRuntime.jsxs(
    reactAriaComponents.Group,
    {
      ...{ isDisabled, isInvalid },
      ref: groupRef,
      className: ({ isFocusWithin, isDisabled: isDisabled2, isInvalid: isInvalid2 }) => cx(
        "group/input relative flex w-full flex-row place-content-center place-items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary transition-shadow duration-100 ease-linear ring-inset",
        isFocusWithin && !isDisabled2 && "ring-2 ring-brand",
        // Disabled state styles
        isDisabled2 && "cursor-not-allowed opacity-50",
        "group-disabled:cursor-not-allowed group-disabled:opacity-50",
        // Invalid state styles
        isInvalid2 && "ring-error_subtle",
        "group-invalid:ring-error_subtle",
        // Invalid state with focus-within styles
        isInvalid2 && isFocusWithin && "ring-2 ring-error",
        isFocusWithin && "group-invalid:ring-2 group-invalid:ring-error",
        context?.wrapperClassName,
        wrapperClassName
      ),
      children: [
        Icon && /* @__PURE__ */ jsxRuntime.jsx(
          Icon,
          {
            className: cx(
              "pointer-events-none absolute text-fg-quaternary",
              sizes13[inputSize].iconLeading,
              context?.iconClassName,
              iconClassName
            )
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          reactAriaComponents.Input,
          {
            ...inputProps,
            ref,
            required: isRequired,
            type: type === "password" && isPasswordVisible ? "text" : type,
            placeholder,
            className: cx(
              "m-0 w-full bg-transparent text-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-lg autofill:text-primary disabled:cursor-not-allowed",
              sizes13[inputSize].root,
              context?.inputClassName,
              inputClassName
            )
          }
        ),
        tooltip && type !== "password" && /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: tooltip, placement: "top", children: /* @__PURE__ */ jsxRuntime.jsx(
          TooltipTrigger,
          {
            className: cx(
              "absolute cursor-pointer text-fg-quaternary transition duration-100 ease-linear group-invalid/input:hidden hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover",
              sizes13[inputSize].iconTrailing,
              context?.tooltipClassName,
              tooltipClassName
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(icons.HelpCircle, { className: "size-4 stroke-[2.25px]" })
          }
        ) }),
        type !== "password" && /* @__PURE__ */ jsxRuntime.jsx(
          icons.InfoCircle,
          {
            className: cx(
              "pointer-events-none absolute hidden size-4 stroke-[2.25px] text-fg-error-secondary group-invalid/input:block",
              sizes13[inputSize].iconTrailing,
              context?.tooltipClassName,
              tooltipClassName
            )
          }
        ),
        type === "password" && /* @__PURE__ */ jsxRuntime.jsx(
          reactAriaComponents.Button,
          {
            "aria-label": "Toggle password visibility",
            onClick: () => setIsPasswordVisible(!isPasswordVisible),
            className: cx(
              "absolute flex cursor-pointer items-center justify-center text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover focus:outline-hidden",
              sizes13[inputSize].iconTrailing
            ),
            children: isPasswordVisible ? /* @__PURE__ */ jsxRuntime.jsx(icons.EyeOff, { className: "size-4 stroke-[2.25px]" }) : /* @__PURE__ */ jsxRuntime.jsx(icons.Eye, { className: "size-4 stroke-[2.25px]" })
          }
        ),
        shortcut && /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: cx(
              "pointer-events-none absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex",
              sizes13[inputSize].shortcut
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "span",
              {
                "aria-hidden": "true",
                className: "pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset",
                children: typeof shortcut === "string" ? shortcut : "\u2318K"
              }
            )
          }
        )
      ]
    }
  );
};
InputBase.displayName = "InputBase";
var TextFieldContext = React3.createContext({});
var TextField = ({
  className,
  size = "md",
  inputClassName,
  wrapperClassName,
  iconClassName,
  tooltipClassName,
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    TextFieldContext.Provider,
    {
      value: {
        inputClassName,
        wrapperClassName,
        iconClassName,
        tooltipClassName,
        size
      },
      children: /* @__PURE__ */ jsxRuntime.jsx(
        reactAriaComponents.TextField,
        {
          ...props,
          "data-input-wrapper": true,
          "data-input-size": size,
          className: (state) => cx(
            "group flex h-max w-full flex-col items-start justify-start gap-1.5",
            typeof className === "function" ? className(state) : className
          )
        }
      )
    }
  );
};
TextField.displayName = "TextField";
var Input = ({
  size = "md",
  placeholder,
  icon: Icon,
  label,
  hint,
  shortcut,
  hideRequiredIndicator,
  className,
  ref,
  groupRef,
  tooltip,
  iconClassName,
  inputClassName,
  wrapperClassName,
  tooltipClassName,
  type = "text",
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    TextField,
    {
      "aria-label": !label ? placeholder : void 0,
      ...props,
      size,
      className,
      children: ({ isRequired, isInvalid }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        label && /* @__PURE__ */ jsxRuntime.jsx(
          Label,
          {
            isRequired: hideRequiredIndicator ? !hideRequiredIndicator : isRequired,
            isInvalid,
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          InputBase,
          {
            ...{
              ref,
              groupRef,
              size,
              placeholder,
              icon: Icon,
              shortcut,
              iconClassName,
              inputClassName,
              wrapperClassName,
              tooltipClassName,
              tooltip,
              type
            }
          }
        ),
        hint && /* @__PURE__ */ jsxRuntime.jsx(HintText, { isInvalid, children: hint })
      ] })
    }
  );
};
Input.displayName = "Input";
var sizes3 = sortCx({
  xxs: {
    strokeWidth: 6,
    radius: 29,
    valueClass: "text-sm font-semibold text-primary",
    labelClass: "text-xs font-medium text-tertiary",
    halfCircleTextPosition: "absolute bottom-0.5 text-center"
  },
  xs: {
    strokeWidth: 16,
    radius: 72,
    valueClass: "text-display-xs font-semibold text-primary",
    labelClass: "text-xs font-medium text-tertiary",
    halfCircleTextPosition: "absolute bottom-0.5 text-center"
  },
  sm: {
    strokeWidth: 20,
    radius: 90,
    valueClass: "text-display-sm font-semibold text-primary",
    labelClass: "text-xs font-medium text-tertiary",
    halfCircleTextPosition: "absolute bottom-2 text-center"
  },
  md: {
    strokeWidth: 24,
    radius: 108,
    valueClass: "text-display-md font-semibold text-primary",
    labelClass: "text-sm font-medium text-tertiary",
    halfCircleTextPosition: "absolute bottom-1 text-center"
  },
  lg: {
    strokeWidth: 28,
    radius: 126,
    valueClass: "text-display-lg font-semibold text-primary",
    labelClass: "text-sm font-medium text-tertiary",
    halfCircleTextPosition: "absolute bottom-0 text-center"
  }
});
var ProgressBarCircle = ({ value, min = 0, max = 100, size, label, valueFormatter }) => {
  const percentage = Math.round((value - min) * 100 / (max - min));
  const sizeConfig = sizes3[size];
  const { strokeWidth, radius, valueClass, labelClass } = sizeConfig;
  const diameter = 2 * (radius + strokeWidth / 2);
  const width = diameter;
  const height = diameter;
  const viewBox = `0 0 ${width} ${height}`;
  const cx2 = diameter / 2;
  const cy = diameter / 2;
  const textPosition = label ? "absolute text-center" : "absolute text-primary";
  const strokeDashoffset = 100 - percentage;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { role: "progressbar", "aria-valuenow": value, "aria-valuemin": min, "aria-valuemax": max, className: "relative flex w-max items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "-rotate-90", width, height, viewBox, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            className: "stroke-bg-quaternary",
            cx: cx2,
            cy,
            r: radius,
            fill: "none",
            strokeWidth,
            pathLength: "100",
            strokeDasharray: "100",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            className: "stroke-fg-brand-primary",
            cx: cx2,
            cy,
            r: radius,
            fill: "none",
            strokeWidth,
            pathLength: "100",
            strokeDasharray: "100",
            strokeLinecap: "round",
            strokeDashoffset
          }
        )
      ] }),
      label && size !== "xxs" ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "absolute text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: labelClass, children: label }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: valueClass, children: valueFormatter ? valueFormatter(value, percentage) : `${percentage}%` })
      ] }) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx(textPosition, valueClass), children: valueFormatter ? valueFormatter(value, percentage) : `${percentage}%` })
    ] }),
    label && size === "xxs" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: labelClass, children: label })
  ] });
};
var ProgressBarHalfCircle = ({ value, min = 0, max = 100, size, label, valueFormatter }) => {
  const percentage = Math.round((value - min) * 100 / (max - min));
  const sizeConfig = sizes3[size];
  const { strokeWidth, radius, valueClass, labelClass, halfCircleTextPosition } = sizeConfig;
  const width = 2 * (radius + strokeWidth / 2);
  const height = radius + strokeWidth;
  const viewBox = `0 0 ${width} ${height}`;
  const cx2 = "50%";
  const cy = radius + strokeWidth / 2;
  const strokeDashoffset = -50 - (100 - percentage) / 2;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { role: "progressbar", "aria-valuenow": value, "aria-valuemin": min, "aria-valuemax": max, className: "relative flex w-max items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("svg", { width, height, viewBox, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            className: "stroke-bg-quaternary",
            cx: cx2,
            cy,
            r: radius,
            fill: "none",
            strokeWidth,
            pathLength: "100",
            strokeDasharray: "100",
            strokeDashoffset: "-50",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            className: "origin-center -scale-x-100 stroke-fg-brand-primary",
            cx: cx2,
            cy,
            r: radius,
            fill: "none",
            strokeWidth,
            pathLength: "100",
            strokeDasharray: "100",
            strokeDashoffset,
            strokeLinecap: "round"
          }
        )
      ] }),
      label && size !== "xxs" ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: halfCircleTextPosition, children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: labelClass, children: label }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: valueClass, children: valueFormatter ? valueFormatter(value, percentage) : `${percentage}%` })
      ] }) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx(halfCircleTextPosition, valueClass), children: valueFormatter ? valueFormatter(value, percentage) : `${percentage}%` })
    ] }),
    label && size === "xxs" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: labelClass, children: label })
  ] });
};
var styles6 = sortCx({
  default: "hidden",
  bottom: "absolute top-2 left-1/2 -translate-x-1/2 translate-y-full text-md font-medium text-primary",
  "top-floating": "absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg bg-primary px-2 py-1.5 text-xs font-semibold text-secondary shadow-lg ring-1 ring-secondary_alt"
});
var Slider = ({ labelPosition = "default", minValue = 0, maxValue = 100, labelFormatter, formatOptions, ...rest }) => {
  const defaultFormatOptions = {
    style: "percent",
    maximumFractionDigits: 0
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(reactAriaComponents.Slider, { ...rest, ...{ minValue, maxValue }, formatOptions: formatOptions ?? defaultFormatOptions, children: [
    /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.Label, {}),
    /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.SliderTrack, { className: "relative h-6 w-full", children: ({ state: { values, getThumbValue, getThumbPercent, getFormattedValue } }) => {
      const left = values.length === 1 ? 0 : getThumbPercent(0);
      const width = values.length === 1 ? getThumbPercent(0) : getThumbPercent(1) - left;
      return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-quaternary" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            className: "absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-brand-solid",
            style: {
              left: `${left * 100}%`,
              width: `${width * 100}%`
            }
          }
        ),
        values.map((_, index) => {
          return /* @__PURE__ */ jsxRuntime.jsx(
            reactAriaComponents.SliderThumb,
            {
              index,
              className: ({ isFocusVisible, isDragging }) => cx(
                "top-1/2 box-border size-6 cursor-grab rounded-full bg-slider-handle-bg shadow-md ring-2 ring-slider-handle-border ring-inset",
                isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring",
                isDragging && "cursor-grabbing"
              ),
              children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.SliderOutput, { className: cx("whitespace-nowrap", styles6[labelPosition]), children: labelFormatter ? labelFormatter(getThumbValue(index)) : getFormattedValue(getThumbValue(index) / 100) })
            },
            index
          );
        })
      ] });
    } })
  ] });
};
var Popover = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Popover,
    {
      placement: "bottom",
      containerPadding: 0,
      offset: 4,
      ...props,
      className: (state) => cx(
        "w-(--trigger-width) origin-(--trigger-anchor-point) overflow-x-hidden overflow-y-auto rounded-lg bg-primary py-1 shadow-lg ring-1 ring-secondary_alt outline-hidden will-change-transform",
        state.isEntering && "duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5",
        state.isExiting && "duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5",
        props.size === "sm" && "max-h-56!",
        props.size === "md" && "max-h-64!",
        props.size === "lg" && "max-h-80!",
        typeof props.className === "function" ? props.className(state) : props.className
      )
    }
  );
};
var sizes4 = {
  sm: {
    root: "py-2 pl-3 pr-2.5 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]",
    withIcon: "",
    text: "text-sm",
    textContainer: "gap-x-1.5",
    shortcut: "pr-2.5"
  },
  md: { root: "py-2 px-3 gap-2 *:data-icon:size-5", withIcon: "", text: "text-md", textContainer: "gap-x-1.5", shortcut: "pr-2.5" },
  lg: { root: "py-2.5 px-3.5 gap-2 *:data-icon:size-5", withIcon: "", text: "text-md", textContainer: "gap-x-1.5", shortcut: "pr-3" }
};
var SelectContext = React3.createContext({ size: "md" });
function hasResizeObserver() {
  return typeof window.ResizeObserver !== "undefined";
}
function useResizeObserver(options) {
  const { ref, box, onResize } = options;
  React3.useEffect(() => {
    const element = ref?.current;
    if (!element) {
      return;
    }
    if (!hasResizeObserver()) {
      window.addEventListener("resize", onResize, false);
      return () => {
        window.removeEventListener("resize", onResize, false);
      };
    } else {
      const resizeObserverInstance = new window.ResizeObserver((entries) => {
        if (!entries.length) {
          return;
        }
        onResize();
      });
      resizeObserverInstance.observe(element, { box });
      return () => {
        if (element) {
          resizeObserverInstance.unobserve(element);
        }
      };
    }
  }, [onResize, ref, box]);
}
var ComboBoxValue = ({
  size,
  shortcut,
  placeholder,
  shortcutClassName,
  icon: IconProp,
  ...otherProps
}) => {
  const state = React3.useContext(reactAriaComponents.ComboBoxStateContext);
  const value = state?.selectedItem?.value || null;
  const inputValue = state?.inputValue || null;
  const first = inputValue?.split(value?.supportingText)?.[0] || "";
  const last = inputValue?.split(first)[1];
  return /* @__PURE__ */ jsxRuntime.jsxs(
    reactAriaComponents.Group,
    {
      ...otherProps,
      className: ({ isFocusWithin, isDisabled }) => cx(
        "relative flex w-full items-center gap-2 rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition-shadow duration-100 ease-linear ring-inset",
        isDisabled && "cursor-not-allowed opacity-50",
        isFocusWithin && "ring-2 ring-brand",
        // Icon styles
        "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary",
        sizes4[size].root
      ),
      children: [
        isReactComponent(IconProp) ? /* @__PURE__ */ jsxRuntime.jsx(
          IconProp,
          {
            "data-icon": true,
            className: "pointer-events-none",
            "aria-hidden": "true"
          }
        ) : React3.isValidElement(IconProp) ? IconProp : /* @__PURE__ */ jsxRuntime.jsx(
          icons.SearchLg,
          {
            "data-icon": true,
            className: "pointer-events-none",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative flex w-full items-center", children: [
          inputValue && /* @__PURE__ */ jsxRuntime.jsxs(
            "span",
            {
              className: cx(
                "absolute top-1/2 z-0 inline-flex w-full -translate-y-1/2 truncate",
                sizes4[size].textContainer
              ),
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("font-medium text-primary", sizes4[size].text), children: first }),
                last && /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("-ml-0.75 text-tertiary", sizes4[size].text), children: last })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            reactAriaComponents.Input,
            {
              placeholder,
              className: cx(
                "z-10 w-full appearance-none bg-transparent text-transparent caret-alpha-black/90 placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed",
                sizes4[size].text
              )
            }
          )
        ] }),
        shortcut && /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: cx(
              "absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex",
              sizes4[size].shortcut,
              shortcutClassName
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "span",
              {
                className: "pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset",
                "aria-hidden": "true",
                children: "\u2318K"
              }
            )
          }
        )
      ]
    }
  );
};
var ComboBox = ({
  placeholder = "Search",
  shortcut = true,
  size = "md",
  children,
  items: items2,
  shortcutClassName,
  icon,
  hideRequiredIndicator,
  ...otherProps
}) => {
  const placeholderRef = React3.useRef(null);
  const [popoverWidth, setPopoverWidth] = React3.useState("");
  const onResize = React3.useCallback(() => {
    if (!placeholderRef.current) return;
    const divRect = placeholderRef.current?.getBoundingClientRect();
    setPopoverWidth(divRect.width + "px");
  }, [placeholderRef, setPopoverWidth]);
  useResizeObserver({
    ref: placeholderRef,
    box: "border-box",
    onResize
  });
  return /* @__PURE__ */ jsxRuntime.jsx(SelectContext.Provider, { value: { size }, children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.ComboBox, { menuTrigger: "focus", ...otherProps, children: (state) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    otherProps.label && /* @__PURE__ */ jsxRuntime.jsx(
      Label,
      {
        isRequired: hideRequiredIndicator ? false : state.isRequired,
        tooltip: otherProps.tooltip,
        children: otherProps.label
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      ComboBoxValue,
      {
        ref: placeholderRef,
        placeholder,
        shortcut,
        shortcutClassName,
        icon,
        size,
        onFocus: onResize,
        onPointerEnter: onResize
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      Popover,
      {
        size,
        triggerRef: placeholderRef,
        style: { width: popoverWidth },
        className: otherProps.popoverClassName,
        children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.ListBox, { items: items2, className: "size-full outline-hidden", children })
      }
    ),
    otherProps.hint && /* @__PURE__ */ jsxRuntime.jsx(
      HintText,
      {
        isInvalid: state.isInvalid,
        className: cx(size === "sm" && "text-xs"),
        children: otherProps.hint
      }
    )
  ] }) }) });
};
var sizes5 = {
  sm: {
    root: "p-2 pr-2.5 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]",
    text: "text-sm",
    textContainer: "gap-x-1.5",
    check: "size-4 stroke-[2.25px]",
    checkbox: "sm"
  },
  md: {
    root: "p-2 pr-2.5 gap-2 *:data-icon:size-5",
    text: "text-md",
    textContainer: "gap-x-2",
    check: "size-5",
    checkbox: "sm"
  },
  lg: {
    root: "p-2.5 pl-2 gap-2 *:data-icon:size-5",
    text: "text-md",
    textContainer: "gap-x-2",
    check: "size-5",
    checkbox: "md"
  }
};
var SelectItem = ({
  label,
  id,
  value,
  avatarUrl,
  supportingText,
  isDisabled,
  icon: Icon,
  className,
  children,
  selectionIndicator = "checkmark",
  selectionIndicatorAlign = "right",
  ...props
}) => {
  const { size } = React3.useContext(SelectContext);
  const labelOrChildren = label || (typeof children === "string" ? children : "");
  const textValue = supportingText ? labelOrChildren + " " + supportingText : labelOrChildren;
  const isLeft = selectionIndicatorAlign === "left";
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.ListBoxItem,
    {
      id,
      value: value ?? {
        id,
        label: labelOrChildren,
        avatarUrl,
        supportingText,
        isDisabled,
        icon: Icon
      },
      textValue,
      isDisabled,
      ...props,
      className: (state) => cx(
        "w-full py-px outline-hidden",
        size === "sm" ? "px-1" : "px-1.5",
        typeof className === "function" ? className(state) : className
      ),
      children: (state) => /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          className: cx(
            "flex cursor-pointer items-center rounded-md outline-hidden select-none",
            (state.isFocused || state.isHovered || state.isSelected && selectionIndicator !== "checkbox") && "bg-primary_hover",
            state.isDisabled && "cursor-not-allowed opacity-50",
            state.isFocusVisible && "ring-2 ring-focus-ring ring-inset",
            // Icon styles
            "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary",
            sizes5[size].root
          ),
          children: [
            isLeft && selectionIndicator === "checkbox" && /* @__PURE__ */ jsxRuntime.jsx(
              CheckboxBase,
              {
                size: sizes5[size].checkbox,
                isSelected: state.isSelected,
                isDisabled: state.isDisabled
              }
            ),
            avatarUrl ? /* @__PURE__ */ jsxRuntime.jsx(
              Avatar,
              {
                "aria-hidden": "true",
                size: "xs",
                src: avatarUrl,
                alt: label,
                className: cx(size === "sm" && "size-5")
              }
            ) : isReactComponent(Icon) ? /* @__PURE__ */ jsxRuntime.jsx(Icon, { "data-icon": true, "aria-hidden": "true" }) : React3.isValidElement(Icon) ? Icon : null,
            /* @__PURE__ */ jsxRuntime.jsxs(
              "div",
              {
                className: cx(
                  "flex w-full min-w-0 flex-1 flex-wrap",
                  sizes5[size].textContainer
                ),
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    reactAriaComponents.Text,
                    {
                      slot: "label",
                      className: cx(
                        "truncate font-medium whitespace-nowrap text-primary",
                        sizes5[size].text
                      ),
                      children: label || (typeof children === "function" ? children(state) : children)
                    }
                  ),
                  supportingText && /* @__PURE__ */ jsxRuntime.jsx(
                    reactAriaComponents.Text,
                    {
                      slot: "description",
                      className: cx(
                        "whitespace-nowrap text-tertiary",
                        sizes5[size].text
                      ),
                      children: supportingText
                    }
                  )
                ]
              }
            ),
            state.isSelected && selectionIndicator === "checkmark" && /* @__PURE__ */ jsxRuntime.jsx(
              icons.Check,
              {
                "aria-hidden": "true",
                className: cx("ml-auto text-fg-brand-primary", sizes5[size].check)
              }
            ),
            !isLeft && selectionIndicator === "checkbox" && /* @__PURE__ */ jsxRuntime.jsx(
              CheckboxBase,
              {
                size: sizes5[size].checkbox,
                isSelected: state.isSelected,
                isDisabled: state.isDisabled,
                className: "ml-auto"
              }
            )
          ]
        }
      )
    }
  );
};
var SelectValue = ({
  isOpen,
  isFocused,
  isDisabled,
  size,
  placeholder,
  icon,
  ref
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Button,
    {
      ref,
      className: cx(
        "relative flex w-full cursor-pointer items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition duration-100 ease-linear ring-inset",
        (isFocused || isOpen) && "ring-2 ring-brand",
        isDisabled && "cursor-not-allowed opacity-50"
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx(
        reactAriaComponents.SelectValue,
        {
          className: (state) => cx(
            "flex h-max w-full items-center justify-start truncate text-left align-middle",
            sizes4[size].root,
            // With icon
            (state.selectedItems[0]?.icon || icon) && sizes4[size].withIcon,
            // Icon styles
            "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary"
          ),
          children: (state) => {
            const selectedItem = state.selectedItems[0];
            const Icon = selectedItem?.icon || icon;
            return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
              selectedItem?.avatarUrl ? /* @__PURE__ */ jsxRuntime.jsx(
                Avatar,
                {
                  size: "xs",
                  src: selectedItem.avatarUrl,
                  alt: selectedItem.label,
                  className: cx(size === "sm" && "size-5")
                }
              ) : isReactComponent(Icon) ? /* @__PURE__ */ jsxRuntime.jsx(Icon, { "data-icon": true, "aria-hidden": "true" }) : React3.isValidElement(Icon) ? Icon : null,
              selectedItem ? /* @__PURE__ */ jsxRuntime.jsxs(
                "section",
                {
                  className: cx(
                    "flex w-full truncate",
                    sizes4[size].textContainer
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntime.jsx(
                      "p",
                      {
                        className: cx(
                          "truncate font-medium text-primary",
                          sizes4[size].text
                        ),
                        children: selectedItem?.label
                      }
                    ),
                    selectedItem?.supportingText && /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("text-tertiary", sizes4[size].text), children: selectedItem?.supportingText })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntime.jsx("p", { className: cx("text-placeholder", sizes4[size].text), children: placeholder }),
              /* @__PURE__ */ jsxRuntime.jsx(
                icons.ChevronDown,
                {
                  "aria-hidden": "true",
                  className: cx(
                    "ml-auto shrink-0 text-fg-quaternary",
                    size === "lg" ? "size-5" : "size-4 stroke-[2.25px]"
                  )
                }
              )
            ] });
          }
        }
      )
    }
  );
};
var Select = ({
  placeholder = "Select",
  icon,
  size = "md",
  children,
  items: items2,
  label,
  hint,
  tooltip,
  hideRequiredIndicator,
  className,
  ...rest
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(SelectContext.Provider, { value: { size }, children: /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Select,
    {
      ...rest,
      className: (state) => cx(
        "flex flex-col gap-1.5",
        typeof className === "function" ? className(state) : className
      ),
      children: (state) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        label && /* @__PURE__ */ jsxRuntime.jsx(
          Label,
          {
            isRequired: hideRequiredIndicator ? false : state.isRequired,
            tooltip,
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(SelectValue, { ...state, ...{ size, placeholder }, icon }),
        /* @__PURE__ */ jsxRuntime.jsx(Popover, { size, className: rest.popoverClassName, children: /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.ListBox, { items: items2, className: "size-full outline-hidden", children }) }),
        hint && /* @__PURE__ */ jsxRuntime.jsx(
          HintText,
          {
            isInvalid: state.isInvalid,
            className: cx(size === "sm" && "text-xs"),
            children: hint
          }
        )
      ] })
    }
  ) });
};
var _Select = Select;
_Select.ComboBox = ComboBox;
_Select.Item = SelectItem;
var sizes6 = {
  sm: {
    wh: 8,
    c: 4,
    r: 2.5
  },
  md: {
    wh: 10,
    c: 5,
    r: 4
  }
};
var Dot = ({ size = "md", ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: sizes6[size].wh, height: sizes6[size].wh, viewBox: `0 0 ${sizes6[size].wh} ${sizes6[size].wh}`, fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: sizes6[size].c, cy: sizes6[size].c, r: sizes6[size].r, fill: "currentColor", stroke: "currentColor" }) });
};
var TagCheckbox = ({ className, isFocused, isSelected, isDisabled, size = "sm" }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "flex cursor-pointer appearance-none items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset",
        size === "sm" && "size-3.5",
        size === "md" && "size-4",
        size === "lg" && "size-4.5",
        isSelected && "bg-brand-solid ring-brand-solid",
        isDisabled && "cursor-not-allowed opacity-50",
        isDisabled && !isSelected && "bg-tertiary",
        isFocused && "outline-2 outline-offset-2 outline-focus-ring",
        className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx(
        "svg",
        {
          "aria-hidden": "true",
          viewBox: "0 0 14 14",
          fill: "none",
          className: cx(
            "pointer-events-none absolute text-fg-white opacity-0 transition-inherit-all",
            size === "sm" && "size-2.5",
            size === "md" && "size-3",
            size === "lg" && "size-3.5",
            isSelected && "opacity-100"
          ),
          children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M11.6666 3.5L5.24992 9.91667L2.33325 7", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
        }
      )
    }
  );
};
TagCheckbox.displayName = "TagCheckbox";
var styles7 = {
  sm: { root: "p-0.5", icon: "size-2.5 stroke-[3.6px]" },
  md: { root: "p-0.5", icon: "size-3 stroke-[2.86px]" },
  lg: { root: "p-0.75", icon: "size-3.5 stroke-3" }
};
var TagCloseX = ({ size = "md", className, ...otherProps }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Button,
    {
      slot: "remove",
      "aria-label": "Remove this tag",
      className: cx(
        "flex cursor-pointer rounded-[3px] text-fg-quaternary outline-transparent transition duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed",
        styles7[size].root,
        className
      ),
      ...otherProps,
      children: /* @__PURE__ */ jsxRuntime.jsx(icons.XClose, { className: cx("transition-inherit-all", styles7[size].icon) })
    }
  );
};
var TagAvatar = ({
  src,
  alt,
  contrastBorder = true,
  className
}) => {
  const [isFailed, setIsFailed] = React3.useState(false);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tertiary",
        contrastBorder && "outline-[0.5px] -outline-offset-[0.5px] outline-black/16",
        className
      ),
      children: src && !isFailed ? /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          "data-avatar-img": true,
          className: "size-full object-cover",
          src,
          alt,
          onError: () => setIsFailed(true)
        }
      ) : /* @__PURE__ */ jsxRuntime.jsx(icons.User01, { className: "size-3 stroke-[2.25px] text-fg-quaternary" })
    }
  );
};
var TagGroupContext = React3.createContext({
  selectionMode: "none",
  size: "sm"
});
var TagGroup = ({
  label,
  selectionMode = "none",
  size = "sm",
  children,
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(TagGroupContext.Provider, { value: { selectionMode, size }, children: /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.TagGroup,
    {
      "aria-label": label,
      selectionMode,
      disallowEmptySelection: selectionMode === "single",
      ...otherProps,
      children
    }
  ) });
};
var TagList = reactAriaComponents.TagList;
var styles8 = {
  sm: {
    root: {
      base: "px-2 py-0.75 text-xs font-medium",
      withCheckbox: "pl-1.25",
      withAvatar: "pl-1",
      withDot: "pl-1.5",
      withCount: "pr-1",
      withClose: "pr-1"
    },
    content: "gap-1",
    count: "px-1 text-xs font-medium"
  },
  md: {
    root: {
      base: "px-2.25 py-0.5 text-sm font-medium",
      withCheckbox: "pl-1",
      withAvatar: "pl-1.25",
      withDot: "pl-1.75",
      withCount: "pr-0.75",
      withClose: "pr-1"
    },
    content: "gap-1.25",
    count: "px-1.25 text-xs font-medium"
  },
  lg: {
    root: {
      base: "px-2.5 py-1 text-sm font-medium",
      withCheckbox: "pl-1.25",
      withAvatar: "pl-1.75",
      withDot: "pl-2.25",
      withCount: "pr-1",
      withClose: "pr-1"
    },
    content: "gap-1.5",
    count: "px-1.5 text-sm font-medium"
  }
};
var Tag = ({
  id,
  avatarSrc,
  avatarContrastBorder = true,
  dot,
  dotClassName,
  isDisabled,
  count,
  className,
  children,
  onClose
}) => {
  const context = React3.useContext(TagGroupContext);
  const leadingContent = avatarSrc ? /* @__PURE__ */ jsxRuntime.jsx(
    TagAvatar,
    {
      src: avatarSrc,
      alt: "Avatar",
      contrastBorder: avatarContrastBorder
    }
  ) : dot ? /* @__PURE__ */ jsxRuntime.jsx(Dot, { className: cx("text-fg-success-secondary", dotClassName), size: "sm" }) : null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Tag,
    {
      id,
      isDisabled,
      textValue: typeof children === "string" ? children : void 0,
      className: (state) => cx(
        "flex cursor-default items-center gap-0.75 rounded-md bg-primary text-secondary ring-1 ring-primary outline-focus-ring transition duration-50 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2",
        styles8[context.size].root.base,
        // With avatar
        avatarSrc && styles8[context.size].root.withAvatar,
        // With X button
        (onClose || state.allowsRemoving) && styles8[context.size].root.withClose,
        // With dot
        dot && styles8[context.size].root.withDot,
        // With count
        typeof count === "number" && styles8[context.size].root.withCount,
        // With checkbox
        context.selectionMode !== "none" && styles8[context.size].root.withCheckbox,
        // Disabled
        isDisabled && "cursor-not-allowed",
        typeof className === "function" ? className(state) : className
      ),
      children: ({ isSelected, isDisabled: isDisabled2, allowsRemoving }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(
          "div",
          {
            className: cx(
              "flex items-center gap-1",
              styles8[context.size].content
            ),
            children: [
              context.selectionMode !== "none" && /* @__PURE__ */ jsxRuntime.jsx(
                TagCheckbox,
                {
                  size: context.size,
                  isSelected,
                  isDisabled: isDisabled2
                }
              ),
              leadingContent,
              children,
              typeof count === "number" && /* @__PURE__ */ jsxRuntime.jsx(
                "span",
                {
                  className: cx(
                    "flex items-center justify-center rounded-[3px] bg-tertiary text-center",
                    styles8[context.size].count
                  ),
                  children: count
                }
              )
            ]
          }
        ),
        (onClose || allowsRemoving) && /* @__PURE__ */ jsxRuntime.jsx(
          TagCloseX,
          {
            size: context.size,
            excludeFromTabOrder: allowsRemoving,
            onPress: () => id && onClose?.(id.toString())
          }
        )
      ] })
    }
  );
};
var getResizeHandleBg = (color) => {
  return `url(data:image/svg+xml;base64,${btoa(`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L2 10" stroke="${color}" stroke-linecap="round"/><path d="M11 7L7 11" stroke="${color}" stroke-linecap="round"/></svg>`)})`;
};
var TextAreaBase = ({
  className,
  size = "md",
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.TextArea,
    {
      ...props,
      style: {
        "--resize-handle-bg": getResizeHandleBg("#D5D7DA"),
        "--resize-handle-bg-dark": getResizeHandleBg("#373A41")
      },
      className: (state) => cx(
        "w-full scroll-py-3 rounded-lg bg-primary text-primary shadow-xs ring-1 ring-primary transition duration-100 ease-linear ring-inset placeholder:text-placeholder autofill:rounded-lg autofill:text-primary focus:outline-hidden",
        size === "sm" && "p-3 text-sm",
        size === "md" && "px-3.5 py-3 text-md",
        // Resize handle
        "[&::-webkit-resizer]:bg-(image:--resize-handle-bg) [&::-webkit-resizer]:bg-contain dark:[&::-webkit-resizer]:bg-(image:--resize-handle-bg-dark)",
        state.isFocused && !state.isDisabled && "ring-2 ring-brand",
        state.isDisabled && "cursor-not-allowed opacity-50",
        state.isInvalid && "ring-error_subtle",
        state.isInvalid && state.isFocused && "ring-2 ring-error",
        typeof className === "function" ? className(state) : className
      )
    }
  );
};
TextAreaBase.displayName = "TextAreaBase";
var TextArea = ({
  label,
  hint,
  tooltip,
  textAreaRef,
  hideRequiredIndicator,
  textAreaClassName,
  placeholder,
  className,
  rows,
  cols,
  size = "md",
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.TextField,
    {
      ...props,
      className: (state) => cx(
        "group flex h-max w-full flex-col items-start justify-start gap-1.5",
        typeof className === "function" ? className(state) : className
      ),
      children: ({ isInvalid, isRequired }) => /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        label && /* @__PURE__ */ jsxRuntime.jsx(
          Label,
          {
            isRequired: hideRequiredIndicator ? !hideRequiredIndicator : isRequired,
            tooltip,
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          TextAreaBase,
          {
            placeholder,
            className: textAreaClassName,
            ref: textAreaRef,
            rows,
            cols,
            size
          }
        ),
        hint && /* @__PURE__ */ jsxRuntime.jsx(HintText, { isInvalid, size, children: hint })
      ] })
    }
  );
};
TextArea.displayName = "TextArea";
var PlayIcon = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M2.19995 2.86327C2.19995 1.61155 3.57248 0.844595 4.63851 1.50061L12.9856 6.63731C14.0009 7.26209 14.0009 8.73784 12.9856 9.36262L4.63851 14.4993C3.57247 15.1553 2.19995 14.3884 2.19995 13.1367V2.86327Z",
      fill: "currentColor"
    }
  ) });
};
var PlayButtonIcon = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ...props,
      className: cx(
        "flex size-20 items-center justify-center rounded-full bg-alpha-white/30 backdrop-blur transition duration-100 ease-linear group-hover:bg-alpha-white/50 hover:bg-alpha-white/50",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx(PlayIcon, { className: "size-5 text-white" })
    }
  );
};
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cn(
        "rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cn("flex flex-col space-y-1.5 p-6", className),
      ...props
    }
  );
}
function CardTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "h3",
    {
      className: cn(
        "text-lg font-semibold leading-none tracking-tight",
        className
      ),
      ...props
    }
  );
}
function CardContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("p-6 pt-0", className), ...props });
}
Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardTitle.displayName = "CardTitle";
CardContent.displayName = "CardContent";
var iconsSizes = {
  sm: "*:data-icon:size-4 *:data-icon:stroke-[2.25px]",
  md: "*:data-icon:size-5",
  lg: "*:data-icon:size-6",
  xl: "*:data-icon:size-7"
};
var styles9 = sortCx({
  light: {
    base: "rounded-full",
    sizes: {
      sm: "size-8",
      md: "size-10",
      lg: "size-12",
      xl: "size-14"
    },
    colors: {
      brand: "bg-brand-secondary text-featured-icon-light-fg-brand",
      gray: "bg-tertiary text-featured-icon-light-fg-gray",
      error: "bg-error-secondary text-featured-icon-light-fg-error",
      warning: "bg-warning-secondary text-featured-icon-light-fg-warning",
      success: "bg-success-secondary text-featured-icon-light-fg-success"
    }
  },
  gradient: {
    base: "rounded-full text-fg-white before:absolute before:inset-0 before:size-full before:rounded-full before:border before:mask-b-from-0% after:absolute after:block after:rounded-full",
    sizes: {
      sm: "size-8 after:size-6 *:data-icon:size-4",
      md: "size-10 after:size-7 *:data-icon:size-4",
      lg: "size-12 after:size-8 *:data-icon:size-5",
      xl: "size-14 after:size-10 *:data-icon:size-5"
    },
    colors: {
      brand: "before:border-utility-brand-200 before:bg-utility-brand-50 after:bg-brand-solid",
      gray: "before:border-utility-neutral-200 before:bg-utility-neutral-50 after:bg-secondary-solid",
      error: "before:border-utility-red-200 before:bg-utility-red-50 after:bg-error-solid",
      warning: "before:border-utility-yellow-200 before:bg-utility-yellow-50 after:bg-warning-solid",
      success: "before:border-utility-green-200 before:bg-utility-green-50 after:bg-success-solid"
    }
  },
  dark: {
    base: "text-fg-white shadow-xs-skeuomorphic before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%",
    sizes: {
      sm: "size-8 rounded-md before:rounded-[5px]",
      md: "size-10 rounded-lg before:rounded-[7px]",
      lg: "size-12 rounded-[10px] before:rounded-[9px]",
      xl: "size-14 rounded-xl before:rounded-[11px]"
    },
    colors: {
      brand: "bg-brand-solid before:border-utility-brand-200/12",
      gray: "bg-secondary-solid before:border-utility-neutral-200/12",
      error: "bg-error-solid before:border-utility-red-200/12",
      warning: "bg-warning-solid before:border-utility-yellow-200/12",
      success: "bg-success-solid before:border-utility-green-200/12"
    }
  },
  modern: {
    base: "bg-primary shadow-xs-skeuomorphic ring-1 ring-primary ring-inset",
    sizes: {
      sm: "size-8 rounded-md",
      md: "size-10 rounded-lg",
      lg: "size-12 rounded-[10px]",
      xl: "size-14 rounded-xl"
    },
    colors: {
      brand: "text-fg-brand-primary",
      gray: "text-fg-secondary",
      error: "text-fg-error-primary",
      warning: "text-fg-warning-primary",
      success: "text-fg-success-primary"
    }
  },
  "modern-neue": {
    base: [
      "bg-primary_alt ring-1 ring-inset before:absolute before:inset-1",
      // Shadow
      "before:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_3px_3px_0px_rgba(0,0,0,0.09),1px_8px_5px_0px_rgba(0,0,0,0.05),2px_21px_6px_0px_rgba(0,0,0,0),0px_0px_0px_1px_rgba(0,0,0,0.08),1px_13px_5px_0px_rgba(0,0,0,0.01),0px_-2px_2px_0px_rgba(0,0,0,0.13)_inset] before:ring-1 before:ring-secondary_alt"
    ].join(" "),
    sizes: {
      sm: "size-8 rounded-[8px] before:rounded-[4px]",
      md: "size-10 rounded-[10px] before:rounded-[6px]",
      lg: "size-12 rounded-[12px] before:rounded-[8px]",
      xl: "size-14 rounded-[14px] before:rounded-[10px]"
    },
    colors: {
      brand: "",
      gray: "text-fg-secondary ring-primary",
      error: "",
      warning: "",
      success: ""
    }
  },
  outline: {
    base: "before:absolute before:rounded-full before:border-2 after:absolute after:rounded-full after:border-2",
    sizes: {
      sm: "size-4 before:size-6 after:size-8.5",
      md: "size-5 before:size-7 after:size-9.5",
      lg: "size-6 before:size-8 after:size-10.5",
      xl: "size-7 before:size-9 after:size-11.5"
    },
    colors: {
      brand: "text-fg-brand-primary before:border-fg-brand-primary/30 after:border-fg-brand-primary/10",
      gray: "text-fg-tertiary before:border-fg-tertiary/30 after:border-fg-tertiary/10",
      error: "text-fg-error-primary before:border-fg-error-primary/30 after:border-fg-error-primary/10",
      warning: "text-fg-warning-primary before:border-fg-warning-primary/30 after:border-fg-warning-primary/10",
      success: "text-fg-success-primary before:border-fg-success-primary/30 after:border-fg-success-primary/10"
    }
  }
});
var FeaturedIcon = (props) => {
  const { size = "sm", theme: variant = "light", color = "brand", icon: Icon, ...otherProps } = props;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ...otherProps,
      "data-featured-icon": true,
      className: cx(
        "relative flex shrink-0 items-center justify-center",
        iconsSizes[size],
        styles9[variant].base,
        styles9[variant].sizes[size],
        styles9[variant].colors[color],
        props.className
      ),
      children: [
        isReactComponent(Icon) && /* @__PURE__ */ jsxRuntime.jsx(Icon, { "data-icon": true, className: "z-1" }),
        React3.isValidElement(Icon) && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "z-1", children: Icon }),
        props.children
      ]
    }
  );
};
var styles10 = {
  brand: {
    back: "fill-brand-700",
    front: "fill-brand-600"
  },
  gray: {
    back: "fill-neutral-700",
    front: "fill-neutral-600"
  }
};
var FolderIcon = ({ type = "open", ...props }) => {
  const Icon = type === "open" ? Open : Closed;
  return /* @__PURE__ */ jsxRuntime.jsx(Icon, { ...props });
};
var Open = ({ color, ...props }) => /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "54", height: "48", viewBox: "0 0 54 48", fill: "none", ...props, children: [
  /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-1-inside-1_7585_9253", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M8 3C3.58172 3 0 6.58172 0 11V19.8V19.954V32.2C0 36.6804 0 38.9206 0.871948 40.6319C1.63893 42.1372 2.86278 43.3611 4.36808 44.1281C6.07937 45 8.31958 45 12.8 45H33.6C38.6405 45 41.1607 45 43.0859 44.0191C44.7794 43.1562 46.1562 41.7794 47.0191 40.0859C48 38.1607 48 35.6405 48 30.6V19.8C48 15.3196 48 13.0794 47.1281 11.3681C46.3611 9.86278 45.1372 8.63893 43.6319 7.87195C41.9206 7 39.6804 7 35.2 7H26.5719C22.7981 7 19.2047 3 15.431 3H8Z"
    }
  ) }),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M8 3C3.58172 3 0 6.58172 0 11V19.8V19.954V32.2C0 36.6804 0 38.9206 0.871948 40.6319C1.63893 42.1372 2.86278 43.3611 4.36808 44.1281C6.07937 45 8.31958 45 12.8 45H33.6C38.6405 45 41.1607 45 43.0859 44.0191C44.7794 43.1562 46.1562 41.7794 47.0191 40.0859C48 38.1607 48 35.6405 48 30.6V19.8C48 15.3196 48 13.0794 47.1281 11.3681C46.3611 9.86278 45.1372 8.63893 43.6319 7.87195C41.9206 7 39.6804 7 35.2 7H26.5719C22.7981 7 19.2047 3 15.431 3H8Z",
      className: styles10[color].back
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M0.871948 40.6319L1.76295 40.1779H1.76295L0.871948 40.6319ZM4.36808 44.1281L4.82207 43.237L4.36808 44.1281ZM43.0859 44.0191L43.5399 44.9101L43.0859 44.0191ZM47.0191 40.0859L47.9101 40.5399L47.0191 40.0859ZM47.1281 11.3681L46.237 11.8221V11.8221L47.1281 11.3681ZM43.6319 7.87195L43.1779 8.76295V8.76295L43.6319 7.87195ZM1 11C1 7.13401 4.13401 4 8 4V2C3.02944 2 -1 6.02944 -1 11H1ZM1 19.8V11H-1V19.8H1ZM1 19.954V19.8H-1V19.954H1ZM1 32.2V19.954H-1V32.2H1ZM1.76295 40.1779C1.41078 39.4868 1.20961 38.6451 1.10567 37.373C1.00078 36.0891 1 34.4567 1 32.2H-1C-1 34.4237 -1.00078 36.1516 -0.887685 37.5358C-0.773639 38.9317 -0.538833 40.0658 -0.0190584 41.0859L1.76295 40.1779ZM4.82207 43.237C3.50493 42.5659 2.43407 41.4951 1.76295 40.1779L-0.0190589 41.0859C0.843802 42.7794 2.22063 44.1562 3.91409 45.0191L4.82207 43.237ZM12.8 44C10.5433 44 8.9109 43.9992 7.62705 43.8943C6.35487 43.7904 5.51325 43.5892 4.82207 43.237L3.91409 45.0191C4.9342 45.5388 6.06833 45.7736 7.46418 45.8877C8.84837 46.0008 10.5763 46 12.8 46V44ZM33.6 44H12.8V46H33.6V44ZM42.6319 43.1281C41.8338 43.5347 40.8687 43.7631 39.4297 43.8807C37.9791 43.9992 36.1367 44 33.6 44V46C36.1037 46 38.0417 46.0008 39.5926 45.8741C41.1552 45.7464 42.4128 45.4843 43.5399 44.9101L42.6319 43.1281ZM46.1281 39.6319C45.3611 41.1372 44.1372 42.3611 42.6319 43.1281L43.5399 44.9101C45.4215 43.9513 46.9513 42.4215 47.9101 40.5399L46.1281 39.6319ZM47 30.6C47 33.1367 46.9992 34.9791 46.8807 36.4297C46.7631 37.8687 46.5347 38.8338 46.1281 39.6319L47.9101 40.5399C48.4843 39.4128 48.7464 38.1552 48.8741 36.5926C49.0008 35.0417 49 33.1037 49 30.6H47ZM47 19.8V30.6H49V19.8H47ZM46.237 11.8221C46.5892 12.5132 46.7904 13.3549 46.8943 14.627C46.9992 15.9109 47 17.5433 47 19.8H49C49 17.5763 49.0008 15.8484 48.8877 14.4642C48.7736 13.0683 48.5388 11.9342 48.0191 10.9141L46.237 11.8221ZM43.1779 8.76295C44.4951 9.43407 45.5659 10.5049 46.237 11.8221L48.0191 10.9141C47.1562 9.22063 45.7794 7.8438 44.0859 6.98094L43.1779 8.76295ZM35.2 8C37.4567 8 39.0891 8.00078 40.373 8.10567C41.6451 8.20961 42.4868 8.41078 43.1779 8.76295L44.0859 6.98094C43.0658 6.46117 41.9317 6.22636 40.5358 6.11231C39.1516 5.99922 37.4237 6 35.2 6V8ZM26.5719 8H35.2V6H26.5719V8ZM8 4H15.431V2H8V4ZM26.5719 6C24.9881 6 23.3815 5.15439 21.4786 4.12118C19.698 3.15439 17.6209 2 15.431 2V4C17.0148 4 18.6213 4.84561 20.5243 5.87882C22.3049 6.84561 24.3819 8 26.5719 8V6Z",
      fill: "url(#paint0_linear_7585_9253)",
      mask: "url(#path-1-inside-1_7585_9253)"
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M3 14C3 11.7909 4.79086 10 7 10H41C43.2091 10 45 11.7909 45 14V38C45 40.2091 43.2091 42 41 42H7C4.79086 42 3 40.2091 3 38V14Z", fill: "white" }),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M17.5186 13.5H38.9209C42.0493 13.5 44.3622 13.5008 46.1436 13.6621C47.8117 13.8132 48.9547 14.101 49.8301 14.6211L50.002 14.7285C51.5379 15.736 52.6468 17.2696 53.126 19.0342L53.2139 19.3906C53.444 20.4383 53.3193 21.6558 52.8359 23.376C52.4731 24.6673 51.9196 26.2056 51.1953 28.127L50.4141 30.1816L47.9746 36.582C46.8989 39.4034 46.3621 40.7917 45.5605 41.7861L45.3965 41.9805C44.6919 42.7738 43.8279 43.4072 42.8633 43.8408L42.4443 44.0137C41.1815 44.4918 39.7026 44.5 36.4814 44.5H15.0791C11.9507 44.5 9.63777 44.4992 7.85645 44.3379C6.18828 44.1868 5.04527 43.899 4.16992 43.3789L3.99805 43.2715C2.46212 42.264 1.35322 40.7304 0.874023 38.9658L0.786133 38.6094C0.555983 37.5617 0.680678 36.3442 1.16406 34.624C1.52693 33.3327 2.0804 31.7944 2.80469 29.873L3.58594 27.8184L6.02539 21.418C7.10105 18.5966 7.63789 17.2083 8.43945 16.2139L8.60352 16.0195C9.30806 15.2262 10.1721 14.5928 11.1367 14.1592L11.5557 13.9863C12.8185 13.5082 14.2974 13.5 17.5186 13.5Z",
      className: styles10[color].front,
      stroke: "url(#paint1_linear_7585_9253)"
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      opacity: "0.2",
      d: "M5.55844 21.2402C6.69149 18.2682 7.25802 16.7822 8.23009 15.6877C9.08888 14.7207 10.1693 13.9764 11.3788 13.5184C12.7478 13 14.3381 13 17.5187 13H38.9213C45.159 13 48.2778 13 50.2759 14.3105C52.0237 15.4569 53.2534 17.2418 53.7019 19.2833C54.2147 21.6171 53.1037 24.5314 50.8816 30.3598L48.4416 36.7598C47.3085 39.7318 46.742 41.2178 45.7699 42.3123C44.9111 43.2793 43.8307 44.0236 42.6212 44.4816C41.2522 45 39.6619 45 36.4813 45H15.0787C8.841 45 5.72216 45 3.72408 43.6895C1.9763 42.5431 0.746587 40.7582 0.298054 38.7167C-0.214714 36.3829 0.896338 33.4686 3.11844 27.6402L5.55844 21.2402Z",
      fill: "url(#paint2_linear_7585_9253)"
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint0_linear_7585_9253", x1: "24", y1: "3", x2: "24", y2: "45", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white", stopOpacity: "0.12" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint1_linear_7585_9253", x1: "27", y1: "13", x2: "27", y2: "45", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white", stopOpacity: "0.12" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint2_linear_7585_9253", x1: "-3.5", y1: "13", x2: "29.5405", y2: "44.4675", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] })
  ] })
] });
var Closed = ({ color, ...props }) => /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", ...props, children: [
  /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-1-inside-1_7585_9241", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M8 3C3.58172 3 0 6.58172 0 11V19.8V19.954V32.2C0 36.6804 0 38.9206 0.871948 40.6319C1.63893 42.1372 2.86278 43.3611 4.36808 44.1281C6.07937 45 8.31958 45 12.8 45H35.2C39.6804 45 41.9206 45 43.6319 44.1281C45.1372 43.3611 46.3611 42.1372 47.1281 40.6319C48 38.9206 48 36.6804 48 32.2V19.8C48 15.3196 48 13.0794 47.1281 11.3681C46.3611 9.86278 45.1372 8.63893 43.6319 7.87195C41.9206 7 39.6804 7 35.2 7H26.5719C22.7981 7 19.2047 3 15.431 3H8Z"
    }
  ) }),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M8 3C3.58172 3 0 6.58172 0 11V19.8V19.954V32.2C0 36.6804 0 38.9206 0.871948 40.6319C1.63893 42.1372 2.86278 43.3611 4.36808 44.1281C6.07937 45 8.31958 45 12.8 45H35.2C39.6804 45 41.9206 45 43.6319 44.1281C45.1372 43.3611 46.3611 42.1372 47.1281 40.6319C48 38.9206 48 36.6804 48 32.2V19.8C48 15.3196 48 13.0794 47.1281 11.3681C46.3611 9.86278 45.1372 8.63893 43.6319 7.87195C41.9206 7 39.6804 7 35.2 7H26.5719C22.7981 7 19.2047 3 15.431 3H8Z",
      className: styles10[color].back
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M0.871948 40.6319L1.76295 40.1779H1.76295L0.871948 40.6319ZM4.36808 44.1281L4.82207 43.237L4.36808 44.1281ZM43.6319 44.1281L43.1779 43.237L43.6319 44.1281ZM47.1281 40.6319L46.237 40.1779L47.1281 40.6319ZM47.1281 11.3681L46.237 11.8221V11.8221L47.1281 11.3681ZM43.6319 7.87195L43.1779 8.76295V8.76295L43.6319 7.87195ZM1 11C1 7.13401 4.13401 4 8 4V2C3.02944 2 -1 6.02944 -1 11H1ZM1 19.8V11H-1V19.8H1ZM1 19.954V19.8H-1V19.954H1ZM1 32.2V19.954H-1V32.2H1ZM1.76295 40.1779C1.41078 39.4868 1.20961 38.6451 1.10567 37.373C1.00078 36.0891 1 34.4567 1 32.2H-1C-1 34.4237 -1.00078 36.1516 -0.887685 37.5358C-0.773639 38.9317 -0.538833 40.0658 -0.0190584 41.0859L1.76295 40.1779ZM4.82207 43.237C3.50493 42.5659 2.43407 41.4951 1.76295 40.1779L-0.0190589 41.0859C0.843802 42.7794 2.22063 44.1562 3.91409 45.0191L4.82207 43.237ZM12.8 44C10.5433 44 8.9109 43.9992 7.62705 43.8943C6.35487 43.7904 5.51325 43.5892 4.82207 43.237L3.91409 45.0191C4.9342 45.5388 6.06833 45.7736 7.46418 45.8877C8.84837 46.0008 10.5763 46 12.8 46V44ZM35.2 44H12.8V46H35.2V44ZM43.1779 43.237C42.4868 43.5892 41.6451 43.7904 40.373 43.8943C39.0891 43.9992 37.4567 44 35.2 44V46C37.4237 46 39.1516 46.0008 40.5358 45.8877C41.9317 45.7736 43.0658 45.5388 44.0859 45.0191L43.1779 43.237ZM46.237 40.1779C45.5659 41.4951 44.4951 42.5659 43.1779 43.237L44.0859 45.0191C45.7794 44.1562 47.1562 42.7794 48.0191 41.0859L46.237 40.1779ZM47 32.2C47 34.4567 46.9992 36.0891 46.8943 37.373C46.7904 38.6451 46.5892 39.4868 46.237 40.1779L48.0191 41.0859C48.5388 40.0658 48.7736 38.9317 48.8877 37.5358C49.0008 36.1516 49 34.4237 49 32.2H47ZM47 19.8V32.2H49V19.8H47ZM46.237 11.8221C46.5892 12.5132 46.7904 13.3549 46.8943 14.627C46.9992 15.9109 47 17.5433 47 19.8H49C49 17.5763 49.0008 15.8484 48.8877 14.4642C48.7736 13.0683 48.5388 11.9342 48.0191 10.9141L46.237 11.8221ZM43.1779 8.76295C44.4951 9.43407 45.5659 10.5049 46.237 11.8221L48.0191 10.9141C47.1562 9.22063 45.7794 7.8438 44.0859 6.98094L43.1779 8.76295ZM35.2 8C37.4567 8 39.0891 8.00078 40.373 8.10567C41.6451 8.20961 42.4868 8.41078 43.1779 8.76295L44.0859 6.98094C43.0658 6.46117 41.9317 6.22636 40.5358 6.11231C39.1516 5.99922 37.4237 6 35.2 6V8ZM26.5719 8H35.2V6H26.5719V8ZM8 4H15.431V2H8V4ZM26.5719 6C24.9881 6 23.3815 5.15439 21.4786 4.12118C19.698 3.15439 17.6209 2 15.431 2V4C17.0148 4 18.6213 4.84561 20.5243 5.87882C22.3049 6.84561 24.3819 8 26.5719 8V6Z",
      fill: "url(#paint0_linear_7585_9241)",
      mask: "url(#path-1-inside-1_7585_9241)"
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M3 14C3 11.7909 4.79086 10 7 10H41C43.2091 10 45 11.7909 45 14V38C45 40.2091 43.2091 42 41 42H7C4.79086 42 3 40.2091 3 38V14Z", fill: "white" }),
  /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "0.5", y: "13.5", width: "47", height: "31", rx: "7.5", className: styles10[color].front, stroke: "url(#paint1_linear_7585_9241)" }),
  /* @__PURE__ */ jsxRuntime.jsx("rect", { opacity: "0.2", y: "13", width: "48", height: "32", rx: "8", fill: "url(#paint2_linear_7585_9241)" }),
  /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint0_linear_7585_9241", x1: "24", y1: "3", x2: "24", y2: "45", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white", stopOpacity: "0.12" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint1_linear_7585_9241", x1: "24", y1: "13", x2: "24", y2: "45", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white", stopOpacity: "0.12" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "paint2_linear_7585_9241", x1: "0", y1: "13", x2: "33.0094", y2: "43.9225", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
    ] })
  ] })
] });
var UntitledLogoMinimal = (props) => {
  const id = React3.useId();
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 38 38", fill: "none", ...props, className: cx("size-8 origin-center scale-[1.2]", props.className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: `url(#filter0-${id}`, children: [
      /* @__PURE__ */ jsxRuntime.jsxs("g", { clipPath: `url(#clip0-${id}`, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z",
            fill: `url(#paint0_linear-${id}`,
            fillOpacity: "0.2"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("g", { opacity: "0.14", clipPath: `url(#clip1-${id}`, children: /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M18.9612 2H19.0388V3.96123C20.8929 3.96625 22.6625 4.33069 24.2816 4.98855V2H24.3592V5.02038C25.7339 5.58859 26.9986 6.36882 28.1126 7.32031H29.602V2H29.6796V7.32031H35V7.39798H29.6796V8.88728C30.6311 10.0013 31.4113 11.266 31.9796 12.6406H35V12.7183H32.0114C32.6693 14.3373 33.0337 16.1069 33.0388 17.9609H35V18.0386H33.0388C33.0338 19.8927 32.6694 21.6622 32.0116 23.2812H35V23.3589H31.9798C31.4115 24.7337 30.6312 25.9986 29.6796 27.1128V28.6016H35V28.6792H29.6796V34H29.602V28.6792H28.1132C26.999 29.6309 25.7341 30.4113 24.3592 30.9797V34H24.2816V31.0115C22.6625 31.6693 20.8929 32.0338 19.0388 32.0388V34H18.9612V32.0388C17.1071 32.0338 15.3375 31.6693 13.7184 31.0115V34H13.6408V30.9797C12.2659 30.4113 11.001 29.6309 9.88678 28.6792H8.39804V34H8.32037V28.6792H3V28.6016H8.32037V27.1128C7.36877 25.9986 6.58847 24.7337 6.02023 23.3589H3V23.2812H5.9884C5.3306 21.6622 4.96621 19.8927 4.96122 18.0386H3V17.9609H4.96122C4.96627 16.1069 5.33073 14.3373 5.9886 12.7183H3V12.6406H6.02044C6.58866 11.266 7.36889 10.0013 8.32037 8.88728V7.39798H3V7.32031H8.32037V2H8.39804V7.32031H9.88736C11.0014 6.36882 12.2661 5.58859 13.6408 5.02038V2H13.7184V4.98855C15.3375 4.33069 17.1071 3.96626 18.9612 3.96123V2ZM18.9612 4.0389C17.1062 4.04396 15.3364 4.41075 13.7184 5.07245V7.32031H18.9612V4.0389ZM13.6408 5.10449C12.3137 5.65662 11.0902 6.40763 10.0074 7.32031H13.6408V5.10449ZM9.79719 7.39798H8.39804V8.79711C8.8311 8.29865 9.29872 7.83103 9.79719 7.39798ZM8.39804 8.91598C8.86452 8.37206 9.37213 7.86446 9.91606 7.39798H13.6408V12.6406H8.39804V8.91598ZM8.32037 9.00733C7.4077 10.0901 6.65669 11.3136 6.10454 12.6406H8.32037V9.00733ZM6.0725 12.7183C5.41078 14.3362 5.04397 16.106 5.03889 17.9609H8.32037V12.7183H6.0725ZM5.03889 18.0386C5.04391 19.8935 5.41065 21.6633 6.0723 23.2812H8.32037V18.0386H5.03889ZM6.10434 23.3589C6.6565 24.6861 7.40759 25.9098 8.32037 26.9927V23.3589H6.10434ZM8.39804 27.2029V28.6016H9.79662C9.29837 28.1686 8.83093 27.7012 8.39804 27.2029ZM9.91548 28.6016C9.37178 28.1352 8.86436 27.6278 8.39804 27.0841V23.3589H13.6408V28.6016H9.91548ZM10.0068 28.6792C11.0898 29.5921 12.3135 30.3433 13.6408 30.8955V28.6792H10.0068ZM13.7184 30.9276C15.3364 31.5893 17.1062 31.9561 18.9612 31.9611V28.6792H13.7184V30.9276ZM19.0388 31.9611C20.8937 31.9561 22.6636 31.5893 24.2816 30.9276V28.6792H19.0388V31.9611ZM24.3592 30.8955C25.6865 30.3433 26.9102 29.5921 27.9932 28.6792H24.3592V30.8955ZM28.2034 28.6016H29.602V27.2029C29.1691 27.7012 28.7016 28.1686 28.2034 28.6016ZM29.602 27.0841C29.1356 27.6278 28.6282 28.1352 28.0845 28.6016H24.3592V23.3589H29.602V27.0841ZM29.6796 26.9927C30.5924 25.9098 31.3435 24.6861 31.8957 23.3589H29.6796V26.9927ZM31.9277 23.2812C32.5894 21.6633 32.9561 19.8935 32.9611 18.0386H29.6796V23.2812H31.9277ZM32.9611 17.9609C32.956 16.1061 32.5892 14.3362 31.9275 12.7183H29.6796V17.9609H32.9611ZM31.8955 12.6406C31.3433 11.3136 30.5923 10.0901 29.6796 9.00733V12.6406H31.8955ZM29.602 8.79711V7.39798H28.2028C28.7013 7.83103 29.1689 8.29865 29.602 8.79711ZM28.0839 7.39798C28.6279 7.86446 29.1355 8.37206 29.602 8.91598V12.6406H24.3592V7.39798H28.0839ZM27.9926 7.32031C26.9098 6.40763 25.6863 5.65662 24.3592 5.10449V7.32031H27.9926ZM24.2816 5.07245C22.6636 4.41074 20.8937 4.04395 19.0388 4.0389V7.32031H24.2816V5.07245ZM13.7184 7.39798H18.9612V12.6406H13.7184V7.39798ZM24.2816 7.39798H19.0388V12.6406H24.2816V7.39798ZM13.6408 23.2812H8.39804V18.0386H13.6408V23.2812ZM13.7184 23.3589V28.6016H18.9612V23.3589H13.7184ZM18.9612 23.2812H13.7184V18.0386H18.9612V23.2812ZM19.0388 23.3589V28.6016H24.2816V23.3589H19.0388ZM24.2816 23.2812H19.0388V18.0386H24.2816V23.2812ZM29.602 23.2812H24.3592V18.0386H29.602V23.2812ZM13.7184 12.7183H18.9612V17.9609H13.7184V12.7183ZM8.39804 12.7183L13.6408 12.7183V17.9609H8.39804V12.7183ZM24.2816 12.7183H19.0388V17.9609H24.2816V12.7183ZM24.3592 17.9609V12.7183L29.602 12.7183V17.9609H24.3592Z",
            fill: "#000000"
          }
        ) }),
        /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: `url(#filter1_dd-${id}`, children: [
          /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "11", y: "10", width: "16", height: "16", rx: "8", fill: `url(#paint1_linear-${id}` }),
          /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "11", y: "10", width: "16", height: "16", rx: "8", fill: `url(#paint2_radial-${id}`, fillOpacity: "0.08" }),
          /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "11", y: "10", width: "16", height: "16", rx: "8", fill: `url(#paint3_radial-${id}`, fillOpacity: "0.18" }),
          /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "11", y: "10", width: "16", height: "16", rx: "8", fill: `url(#paint4_radial-${id}`, fillOpacity: "0.05" }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M23.8 14.0414C23.8 15.3898 21.651 14.5297 19 14.5297C16.349 14.5297 14.2 15.3898 14.2 14.0414C14.2 12.693 16.349 11.6 19 11.6C21.651 11.6 23.8 12.693 23.8 14.0414Z",
              fill: `url(#paint5_linear-${id}`,
              fillOpacity: "0.4"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: "M3.1 14.8C3.1 12.5581 3.10008 10.8828 3.20866 9.55376C3.31715 8.22593 3.53345 7.25268 3.96105 6.41348C4.71845 4.92699 5.92699 3.71845 7.41348 2.96105C8.25268 2.53345 9.22593 2.31715 10.5538 2.20866C11.8828 2.10008 13.5581 2.1 15.8 2.1H22.2C24.4419 2.1 26.1172 2.10008 27.4462 2.20866C28.7741 2.31715 29.7473 2.53345 30.5865 2.96105C32.073 3.71845 33.2816 4.92699 34.039 6.41348C34.4665 7.25268 34.6828 8.22593 34.7913 9.55376C34.8999 10.8828 34.9 12.5581 34.9 14.8V21.2C34.9 23.4419 34.8999 25.1172 34.7913 26.4462C34.6828 27.7741 34.4665 28.7473 34.039 29.5865C33.2816 31.073 32.073 32.2816 30.5865 33.039C29.7473 33.4665 28.7741 33.6828 27.4462 33.7913C26.1172 33.8999 24.4419 33.9 22.2 33.9H15.8C13.5581 33.9 11.8828 33.8999 10.5538 33.7913C9.22593 33.6828 8.25268 33.4665 7.41348 33.039C5.92699 32.2816 4.71845 31.073 3.96105 29.5865C3.53345 28.7473 3.31715 27.7741 3.20866 26.4462C3.10008 25.1172 3.1 23.4419 3.1 21.2V14.8Z",
          stroke: "#000000",
          strokeOpacity: "0.12",
          strokeWidth: "0.2"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(
      "image",
      {
        href: "data:image/webp;base64,UklGRoYHAABXRUJQVlA4WAoAAAAQAAAAnwAATwAAQUxQSIcFAAABD9D/iAjY3/9PbSp7ed+ZTNJJKWUSCpsenYbSDay1rPukpGxgrV3WtfCsu16XSSmc9NgTuLa+Qa+7e1h3d3ff/em6RvQ/jjUcsJXcxqnp73y0Dd1iS99JJiIk8ActCkLbexBTRwGAiRepAc0DWAxNoPI469jGE+uApSJKwSaxwH/SDuvFRgSL+iF90f0/uOinRfp2jRkl3Nff8aS4scgmTK8WSJAVeVMRv8MPmIiL0AL18jbT0iUQ4DLPPF/UJ4mbkQ4c4NfrQGJI7ocYCmQLUqQGLS9i1ZjJ9YD0wfkBRF/XQbJCuVeo1XGMePjwSf2n48dncwVJ5gjukhRfrTlAVTy4rpscDVXOijJypxQS6iZgBm9Q/kbbeQC8WMyky2I1RSACacETMY7ld3aOWZWw7g04bJcNNfCX6IsL4cz9WT+HbkzgHlngSQGIuajVbyZkyV32WwfZg2CY/K69d78dyr19p3jzASrzrYmkoHQM/2cGci2NjEfmfsjszTI6mhxAeqmb/h72AaqBsGWdCrha2VmpQtyCx/EEGm/dvEnAt/gBqYPCDEh3R6bFAQoJcUvQRIdkuD2Zk4H+uHUhGxHpl7F/DNHVZnf7DX/F7JqyqhhOZ4Vy4aVATT89pT6Oio4sfs5ULH9Ur0ZpYPL1Eq+om9+wDFkhQ0IDF7EBFfA8yWGAgWQ8lWnm0cnzknwjxU6eQkAfVsiZBxhw0hjPFwx7uwcLkAZYD2lOyDqorXqpgjlI9zdQX61m7fly+X4FlyixZi0OifzLtlA26N2N9+N5d8NP3f3h7AG4EfiMPaLDdgJOUEz0LipV00L4ouO+0F5826ZwaV2BSUWQ03dWSTzXqKZVC9pM6caAo/Xxu9V2Y5hwD0eAaPXq6ndNlvNQYS4NcAJpT6UHVigUPfSX5tJxATt1ZVukUft1iDcX/swp1q9mPN+Jn8hNz22sgVH/Hj6e+N/5DPU6IkcEMIhhCYffRA+HtZbBngZ4epF4vzCAu6OSk+D6xA2piTzCJVPIGnseVYeMjMgTPejNPc6yYypzXj4G8AFZeiu3+MlN8E5Pzm+e6XoV043lWOqKp7XjesRhra133Li79Z2UoDiwizOksgRVaMAsj3o/INvNRZ3HSA/vuYkPsoNbBgIopPsHfiPSdJY2Szy752RKphatmd/pACuOi57f3tVk30vJ3DAMf07h1UMzknO2Ez8B24dV7YxgK87zMIKdB+w8BCp59/G29K5GW5NM97V3NwBS9BcIN/91ETsQNwRQcWhAQloc1ngPoAcX3t3GgqXP8f88Sj3S07Ub09YQWbJ1MHRgEpl10ayV96mWyfsGaBONZoORvD9zPei0Ad6XtGZytQ6WDxJN61//aXV1BosiPeNS69b2B+XS+dc66dgPjB9mfyNvfPFhuUQRyOu1pHN+Dxw7u7YMP7Gb0DGL4nRcJQDEufQ+UMcP6F6a3RX/ZtPJN8P/yb/g4YsEpOOEk72GY2VNq7AlCJ/n96M3Rq6J5sXXNmrgfHjypfv3WSO/pOuElp+ckuHDNSLmsfmHdmSj9j+Nmosz8FeFuu1+0QMOQlMnTxfNAkTfoe0Rijtpq38Mpj+W9b3yUeHlfcazjLbQQhds194PAPDZwgj71n+VRxDXHscni/Wky7ywckRU4/JqDpVmuOed3eBwCb10sD55/TfECEJNPJPYeG6UuvcrtswWvQOGXDft/1xrxR7Az/JQWtisbGGbQrgbQjx2rJRUh0am0G/Yj0Cu/NQy7f8JtQVbh+ZCgIt7gOEADvJFKwEr7/GrgQql3CM/urtBzm9nMnCj53WEWr3/5BJROomYBUwsRXInvP5O3DqZfVoD9WRpEsUH4yx6BI4JaaMQZUYZ8F7y0KBvD/PTDSR/CgBWUDgg2AEAAFATAJ0BKqAAUAA+KRKHQqGhCj4CcgwBQlnAM4spE3mv/5foxj7CIWswa6AqkXFI+Yh0P/x5D3Ezvirfp0TGLFgI7x9F5fO5IHYoatU6Evly836v+YqU0oO2cfVypfHDsDw29g1p0iydYsDT1vJNxjinCDWybXmWiyxS9UEu/eRrG49iyvR67gMIAazf0vPgtrbCHQlTv5rJV7PPFdfirZtz+MAA/v5sJNKJKeJ/hzR4FAhZT+MvOLxH42j6POGLQ5xx2In90EX/MqvckpWMe6weKHop6T9BUAz/qmeY0d8DTiGxEk9YU598XXHiiNGKd3N9bWu4tL9X/OTRVy1Rn7PiG3QoRIX3J93WJsqnemrvJRVh5OFlmDx8B2NZglxXEALZRATlzsBOth3ETpiwt4j0QGUWf9bqg+8o+N9xVYJQdwytiTyuepp1FCA/u6R5xx93RhFIuyDILKBC2Y5InXCxD6GMe2LENm7ZJ/grDJ4/Sw87hS1FBNG9/Q83pgBC8DNlOmf4pz//jBR6YIzM9rp4182sAr4cYbiEejZB40FUN1LWRAjTwjz+qDQMg6IT9yo01SmHMkGkr4vQZayROK4PIIkRRSAlJALZq89W30VJUep6YrggAAA=",
        x: "0",
        y: "19",
        width: "38",
        height: "19",
        transform: "scale(0.84) translate(0, -1.5)",
        className: "origin-center",
        preserveAspectRatio: "xMidYMax slice",
        clipPath: `url(#imageClip-${id})`
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
      /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: `imageClip-${id}`, children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M 0 19 L 38 19 L 38 28.88  A 9.12 9.12 0 0 1 28.88 38 L 9.12 38 A 9.12 9.12 0 0 1 0 28.88 Z" }) }),
      /* @__PURE__ */ jsxRuntime.jsxs("filter", { id: `filter0-${id}`, x: "0", y: "0", width: "38", height: "38", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
        /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect1_dropShadow", result: "effect2_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "0.5", operator: "erode", in: "SourceAlpha", result: "effect3_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "0.5" }),
        /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "hardAlpha", operator: "out" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.13 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect2_dropShadow", result: "effect3_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "effect3_dropShadow", result: "shape" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "-0.5" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "0.25" }),
        /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "hardAlpha", operator: "arithmetic", k2: "-1", k3: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "shape", result: "effect4_innerShadow" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("filter", { id: `filter1_dd-${id}`, x: "8", y: "8", width: "22", height: "22", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
        /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
        /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
        /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect1_dropShadow", result: "effect2_dropShadow" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "effect2_dropShadow", result: "shape" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("filter", { id: `filter2_b-${id}`, x: "-2", y: "13", width: "42", height: "26", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
        /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
        /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { in: "BackgroundImageFix", stdDeviation: "2.5" }),
        /* @__PURE__ */ jsxRuntime.jsx("feComposite", { in2: "SourceAlpha", operator: "in", result: "effect1_backgroundBlur" }),
        /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "effect1_backgroundBlur", result: "shape" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: `paint0_linear-${id}`, x1: "19", y1: "2", x2: "19", y2: "34", gradientUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#000000" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: `paint1_linear-${id}`, x1: "15", y1: "26", x2: "23", y2: "10", gradientUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "#53389E" }),
        /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "#6941C6" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs(
        "radialGradient",
        {
          id: `paint2_radial-${id}`,
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(19 10) rotate(90) scale(12)",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white", stopOpacity: "0" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.5", stopColor: "white", stopOpacity: "0" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.99", stopColor: "white" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs(
        "radialGradient",
        {
          id: `paint3_radial-${id}`,
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(19 18) rotate(90) scale(8)",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.746599", stopColor: "white", stopOpacity: "0" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs(
        "radialGradient",
        {
          id: `paint4_radial-${id}`,
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(19 14.6) rotate(90) scale(7)",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: `paint5_linear-${id}`, x1: "19", y1: "11.6", x2: "19", y2: "14.8", gradientUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "white" }),
        /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "white", stopOpacity: "0.1" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: `clip0-${id}`, children: /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: "M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z",
          fill: "white"
        }
      ) }),
      /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: `clip1-${id}`, children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "32", height: "32", fill: "white", transform: "translate(3 2)" }) })
    ] })
  ] });
};
var UntitledLogo = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ...props,
      className: cx(
        "flex h-8 w-max items-center justify-start overflow-visible",
        props.className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(UntitledLogoMinimal, { className: "aspect-square h-full w-auto shrink-0" }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "aspect-[0.3] h-full" }),
        /* @__PURE__ */ jsxRuntime.jsxs(
          "svg",
          {
            viewBox: "0 0 97 32",
            fill: "none",
            className: "aspect-[3] h-full shrink-0",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M33.9101 10.2372C34.2321 10.5355 34.6179 10.6847 35.0678 10.6847C35.5176 10.6847 35.9011 10.5355 36.2183 10.2372C36.5403 9.9342 36.7013 9.57199 36.7013 9.15058C36.7013 8.73392 36.5403 8.37644 36.2183 8.07814C35.9011 7.77511 35.5176 7.6236 35.0678 7.6236C34.6179 7.6236 34.2321 7.77511 33.9101 8.07814C33.5928 8.37644 33.4342 8.73392 33.4342 9.15058C33.4342 9.57199 33.5928 9.9342 33.9101 10.2372Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M11.2997 20.6847C11.8063 19.8892 12.0597 18.9612 12.0597 17.9006V8.45456H8.98438V17.6378C8.98438 18.1918 8.86127 18.6842 8.61506 19.1151C8.37358 19.5459 8.0303 19.8845 7.58523 20.1307C7.14489 20.3769 6.62642 20.5 6.02983 20.5C5.43797 20.5 4.91951 20.3769 4.47443 20.1307C4.02936 19.8845 3.68371 19.5459 3.4375 19.1151C3.19602 18.6842 3.07528 18.1918 3.07528 17.6378V8.45456H0V17.9006C0 18.9612 0.250947 19.8892 0.752841 20.6847C1.25473 21.4801 1.95786 22.1004 2.86222 22.5455C3.76657 22.9858 4.82244 23.206 6.02983 23.206C7.23248 23.206 8.28599 22.9858 9.19034 22.5455C10.0947 22.1004 10.7978 21.4801 11.2997 20.6847Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M18.3589 12.51C17.7907 12.8793 17.3859 13.3812 17.1444 14.0156H17.0165V12.0909H14.133V23H17.1586V16.6932C17.1633 16.2244 17.2509 15.8244 17.4214 15.4929C17.5966 15.1567 17.838 14.9011 18.1458 14.7259C18.4583 14.5507 18.8182 14.4631 19.2254 14.4631C19.8314 14.4631 20.3073 14.6525 20.6529 15.0313C20.9986 15.4053 21.169 15.9262 21.1643 16.5938V23H24.1898V16.054C24.1898 15.2065 24.0336 14.4773 23.7211 13.8665C23.4086 13.251 22.9706 12.7775 22.4072 12.446C21.8437 12.1146 21.1832 11.9489 20.4256 11.9489C19.616 11.9489 18.9271 12.1359 18.3589 12.51Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M27.3463 21.821C27.0433 21.3523 26.8941 20.7604 26.8989 20.0455V14.3637H25.4074V12.0909H26.8989V9.47729H29.9244V12.0909H31.977V14.3637H29.9244V19.6477C29.9244 19.9271 29.967 20.1449 30.0523 20.3012C30.1375 20.4527 30.2559 20.5592 30.4074 20.6208C30.5636 20.6823 30.7436 20.7131 30.9472 20.7131C31.0892 20.7131 31.2313 20.7012 31.3733 20.6776C31.5153 20.6492 31.6242 20.6279 31.7 20.6137L32.1759 22.8651C32.0243 22.9124 31.8113 22.9669 31.5366 23.0284C31.262 23.0947 30.9282 23.135 30.5352 23.1492C29.8061 23.1776 29.1669 23.0805 28.6176 22.858C28.0731 22.6354 27.6493 22.2898 27.3463 21.821Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M39.769 21.821C39.4659 21.3523 39.3168 20.7604 39.3215 20.0455V14.3637H37.83V12.0909H39.3215V9.47729H42.3471V12.0909H44.3996V14.3637H42.3471V19.6477C42.3471 19.9271 42.3897 20.1449 42.4749 20.3012C42.5602 20.4527 42.6785 20.5592 42.83 20.6208C42.9863 20.6823 43.1662 20.7131 43.3698 20.7131C43.5119 20.7131 43.6539 20.7012 43.796 20.6776C43.938 20.6492 44.0469 20.6279 44.1227 20.6137L44.5985 22.8651C44.447 22.9124 44.2339 22.9669 43.9593 23.0284C43.6847 23.0947 43.3509 23.135 42.9579 23.1492C42.2287 23.1776 41.5895 23.0805 41.0403 22.858C40.4958 22.6354 40.072 22.2898 39.769 21.821Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  fillRule: "evenodd",
                  clipRule: "evenodd",
                  d: "M56.2257 23.2131C55.1035 23.2131 54.1376 22.9858 53.328 22.5313C52.5231 22.072 51.9028 21.4233 51.4672 20.5852C51.0316 19.7424 50.8138 18.7458 50.8138 17.5952C50.8138 16.473 51.0316 15.4882 51.4672 14.6406C51.9028 13.7931 52.516 13.1326 53.3067 12.6591C54.1021 12.1856 55.0349 11.9489 56.105 11.9489C56.8247 11.9489 57.4946 12.0649 58.1149 12.2969C58.7399 12.5242 59.2844 12.8674 59.7484 13.3267C60.2172 13.786 60.5818 14.3637 60.8422 15.0597C61.1026 15.751 61.2328 16.5606 61.2328 17.4887V18.3196H53.8038V18.3267C53.8038 18.8665 53.9033 19.3329 54.1021 19.7259C54.3057 20.1189 54.5922 20.4219 54.9615 20.635C55.3308 20.848 55.7688 20.9546 56.2754 20.9546C56.6116 20.9546 56.9194 20.9072 57.1987 20.8125C57.4781 20.7178 57.7172 20.5758 57.916 20.3864C58.1149 20.197 58.2664 19.965 58.3706 19.6904L61.1689 19.875C61.0268 20.5474 60.7357 21.1345 60.2953 21.6364C59.8597 22.1335 59.2963 22.5218 58.605 22.8012C57.9184 23.0758 57.1253 23.2131 56.2257 23.2131ZM54.1092 15.3722C53.9258 15.6954 53.8249 16.0529 53.8067 16.4446H58.3848C58.3848 16.009 58.2901 15.6231 58.1007 15.2869C57.9113 14.9508 57.6485 14.688 57.3124 14.4986C56.9809 14.3045 56.595 14.2074 56.1547 14.2074C55.6954 14.2074 55.2882 14.3139 54.9331 14.527C54.5827 14.7353 54.3081 15.0171 54.1092 15.3722Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  fillRule: "evenodd",
                  clipRule: "evenodd",
                  d: "M64.5757 22.5384C65.2481 22.9645 65.9985 23.1776 66.8271 23.1776C67.4143 23.1776 67.9114 23.0805 68.3186 22.8864C68.7305 22.6923 69.0643 22.4484 69.32 22.1548C69.5804 21.8566 69.7817 21.5559 69.9237 21.2529H70.0516V23H73.0345V8.45456H70.0161V13.9233H69.9237C69.7911 13.6298 69.597 13.3315 69.3413 13.0284C69.0904 12.7207 68.7589 12.465 68.347 12.2614C67.9398 12.053 67.4308 11.9489 66.82 11.9489C66.0198 11.9489 65.2836 12.1572 64.6112 12.5739C63.9436 12.9858 63.4086 13.6084 63.0061 14.4418C62.6036 15.2704 62.4024 16.3097 62.4024 17.5597C62.4024 18.7765 62.5965 19.804 62.9848 20.6421C63.3778 21.4754 63.9081 22.1075 64.5757 22.5384ZM69.0217 20.3722C68.6856 20.6373 68.2736 20.7699 67.7859 20.7699C67.2888 20.7699 66.8698 20.635 66.5288 20.3651C66.1927 20.0905 65.9346 19.7117 65.7547 19.2287C65.5795 18.741 65.4919 18.1799 65.4919 17.5455C65.4919 16.9157 65.5795 16.3618 65.7547 15.8835C65.9299 15.4053 66.1879 15.0313 66.5288 14.7614C66.8698 14.4915 67.2888 14.3566 67.7859 14.3566C68.2736 14.3566 68.6879 14.4868 69.0288 14.7472C69.3698 15.0076 69.6302 15.3769 69.8101 15.8551C69.99 16.3334 70.08 16.8968 70.08 17.5455C70.08 18.1941 69.9876 18.76 69.803 19.2429C69.6231 19.7259 69.3626 20.1023 69.0217 20.3722Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M88.0229 19.1151C88.2691 18.6842 88.3922 18.1918 88.3922 17.6378V8.45456H91.4675V17.9006C91.4675 18.9612 91.2142 19.8892 90.7075 20.6847C90.2056 21.4801 89.5025 22.1004 88.5982 22.5455C87.6938 22.9858 86.6403 23.206 85.4376 23.206C84.2303 23.206 83.1744 22.9858 82.27 22.5455C81.3657 22.1004 80.6625 21.4801 80.1607 20.6847C79.6588 19.8892 79.4078 18.9612 79.4078 17.9006V8.45456H82.4831V17.6378C82.4831 18.1918 82.6038 18.6842 82.8453 19.1151C83.0915 19.5459 83.4372 19.8845 83.8822 20.1307C84.3273 20.3769 84.8458 20.5 85.4376 20.5C86.0342 20.5 86.5527 20.3769 86.993 20.1307C87.4381 19.8845 87.7814 19.5459 88.0229 19.1151Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M33.5479 12.0909V23H36.5734V12.0909H33.5479Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M49.2305 23V8.45456H46.2049V23H49.2305Z",
                  className: "fill-fg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "path",
                {
                  d: "M96.6729 23V8.45456H93.5977V23H96.6729Z",
                  className: "fill-fg-primary"
                }
              )
            ]
          }
        )
      ]
    }
  );
};
var getStarProgress = (starPosition, rating, maxRating = 5) => {
  const clampedRating = Math.min(Math.max(rating, 0), maxRating);
  const diff = clampedRating - starPosition;
  if (diff >= 1) return 100;
  if (diff <= 0) return 0;
  return Math.round(diff * 100);
};
var StarIcon = ({ progress = 100, ...props }) => {
  const id = React3.useId();
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", ...props, className: cx("size-5 text-yellow-400", props.className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M9.53834 1.60996C9.70914 1.19932 10.2909 1.19932 10.4617 1.60996L12.5278 6.57744C12.5998 6.75056 12.7626 6.86885 12.9495 6.88383L18.3123 7.31376C18.7556 7.3493 18.9354 7.90256 18.5976 8.19189L14.5117 11.6919C14.3693 11.8139 14.3071 12.0053 14.3506 12.1876L15.5989 17.4208C15.7021 17.8534 15.2315 18.1954 14.8519 17.9635L10.2606 15.1592C10.1006 15.0615 9.89938 15.0615 9.73937 15.1592L5.14806 17.9635C4.76851 18.1954 4.29788 17.8534 4.40108 17.4208L5.64939 12.1876C5.69289 12.0053 5.6307 11.8139 5.48831 11.6919L1.40241 8.19189C1.06464 7.90256 1.24441 7.3493 1.68773 7.31376L7.05054 6.88383C7.23744 6.86885 7.40024 6.75056 7.47225 6.57744L9.53834 1.60996Z",
        className: "fill-bg-tertiary"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("g", { clipPath: `url(#clip-${id})`, children: /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M9.53834 1.60996C9.70914 1.19932 10.2909 1.19932 10.4617 1.60996L12.5278 6.57744C12.5998 6.75056 12.7626 6.86885 12.9495 6.88383L18.3123 7.31376C18.7556 7.3493 18.9354 7.90256 18.5976 8.19189L14.5117 11.6919C14.3693 11.8139 14.3071 12.0053 14.3506 12.1876L15.5989 17.4208C15.7021 17.8534 15.2315 18.1954 14.8519 17.9635L10.2606 15.1592C10.1006 15.0615 9.89938 15.0615 9.73937 15.1592L5.14806 17.9635C4.76851 18.1954 4.29788 17.8534 4.40108 17.4208L5.64939 12.1876C5.69289 12.0053 5.6307 11.8139 5.48831 11.6919L1.40241 8.19189C1.06464 7.90256 1.24441 7.3493 1.68773 7.31376L7.05054 6.88383C7.23744 6.86885 7.40024 6.75056 7.47225 6.57744L9.53834 1.60996Z",
        fill: "currentColor"
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsx("defs", { children: /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: `clip-${id}`, children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: `${progress}%`, height: "20", fill: "white" }) }) })
  ] });
};
var RatingStars = ({ rating = 5, stars = 5, starClassName, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { ...props, className: cx("flex", props.className), children: Array.from({ length: stars }).map((_, index) => /* @__PURE__ */ jsxRuntime.jsx(StarIcon, { progress: getStarProgress(index, rating, stars), className: starClassName }, index)) });
};
var Wreath = (props) => /* @__PURE__ */ jsxRuntime.jsxs(
  "svg",
  {
    width: "36",
    height: "81",
    viewBox: "0 0 36 81",
    fill: "none",
    ...props,
    className: cx("text-fg-primary", props.className),
    children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M34.188 79.123C21.8844 77.4193 12.9273 67.7396 8.84084 54.5087C7.16207 49.0327 6.91909 42.9593 7.50445 36.6094C8.58681 25.2702 13.7888 15.4245 21.3764 8.24482C21.4095 8.21163 21.4206 8.20057 21.4316 8.23376C21.4537 8.26695 21.52 8.30013 21.5531 8.32226C21.5973 8.34439 21.6083 8.32226 21.5752 8.37757C13.5237 15.7563 8.35488 27.4938 7.79161 39.3529C6.91909 56.2898 15.1362 71.2907 27.4509 76.4569C29.5162 77.3308 31.6809 77.9946 33.934 78.3375C34.0886 78.5367 34.177 78.8132 34.188 79.123Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M3.51737 50.8359C4.52243 52.0306 6.12388 53.2033 7.84683 52.7497C7.93518 52.8825 8.38801 53.5462 8.45428 53.6458C8.53159 53.7675 8.67517 53.8892 8.78561 53.7896C8.85188 53.7453 8.9071 53.6458 8.84084 53.4909C8.58681 53.1812 8.34383 52.8603 8.05667 52.5285C7.54863 49.8402 6.80864 48.0481 5.26241 46.2338C3.4732 44.1541 1.6398 43.2248 0.502216 42.8376C0.336548 42.7934 0.181926 42.7491 0.0162576 42.6938C-0.0941877 43.7337 0.380727 45.2493 0.756241 46.1121C1.48518 47.8822 2.28039 49.4309 3.51737 50.8359Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M18.317 12.9686C18.1735 13.0239 17.3341 13.2451 17.2347 13.0792C17.2015 13.0349 17.2457 12.869 17.323 12.8579C17.6323 12.8247 17.9747 12.8026 18.2729 12.7362C18.814 11.0326 20.3161 10.2914 21.6967 10.0038C23.3533 9.6719 25.1757 10.1808 27.1306 10.4573C27.23 10.4795 27.3404 10.4905 27.4288 10.4905C27.3956 10.5569 27.3515 10.6012 27.3073 10.6675C26.49 11.7849 25.2088 12.8137 23.9608 13.3226C23.1214 13.6766 22.1164 13.8757 21.1334 13.8425C20.0952 13.7983 19.2227 13.5659 18.317 12.9686Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M21.5531 8.3112C21.6194 8.33332 21.6194 8.3112 21.7408 8.24482C21.9728 8.02357 22.1716 7.89082 22.4035 7.68063C23.7289 7.69169 24.9879 7.29344 26.1807 6.49693C26.7109 6.14293 27.241 5.71148 27.6828 5.19154C28.7431 4.05209 29.5935 2.38164 29.9801 0.854996C30.0022 0.766495 30.0132 0.711182 30.0242 0.622681C29.9248 0.666931 29.8365 0.711183 29.7371 0.755433C27.5945 1.61832 25.5181 2.01657 23.7951 3.68703C22.6244 4.80435 22.017 6.15399 22.2599 7.45938C21.9949 7.66957 21.7188 7.86869 21.4647 8.11207C21.3543 8.21163 21.4868 8.3112 21.5531 8.3112Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M13.7557 20.1039C13.6121 20.1814 12.8058 20.6018 12.6843 20.4579C12.6291 20.4026 12.6512 20.2256 12.7285 20.1924C13.0267 20.0818 13.3801 20.0044 13.6783 19.8716C13.7888 18.6658 14.4625 17.5374 15.7989 16.763C17.8421 15.6789 20.1615 15.8559 22.3483 15.6678C22.4587 15.6568 22.5581 15.6568 22.6575 15.6457C22.6244 15.7121 22.5913 15.7674 22.5692 15.8338C21.8402 17.0949 20.6585 18.4556 19.4546 19.23C18.6484 19.7721 17.6544 20.1814 16.6604 20.3805C15.6111 20.5907 14.7165 20.469 13.7557 20.1039Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M3.0535 38.7113C3.71618 40.2047 4.90898 41.842 6.65402 41.9526C6.70924 42.1075 7.02953 42.8266 7.07371 42.9372C7.10685 43.0921 7.21729 43.258 7.36087 43.1916C7.42714 43.1695 7.4934 43.081 7.48236 42.9261C7.31669 42.5279 7.10685 42.2181 6.90804 41.8088C7.06267 39.0653 6.90804 37.0629 5.85881 34.8062C4.666 32.2064 3.03141 30.713 2.02636 29.9829C1.90487 29.8722 1.76129 29.7837 1.61771 29.6952C1.38578 30.7572 1.46309 32.4056 1.60667 33.357C1.86069 35.2818 2.26934 36.9744 3.0535 38.7113Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M5.00838 27.6929C5.29554 29.2859 6.01344 30.89 7.60385 31.5869C7.62594 31.7529 7.80265 32.5273 7.82474 32.6489C7.82474 32.8149 7.87996 33.0029 8.03458 32.9808C8.07876 32.9698 8.18921 32.9255 8.20025 32.7596C8.13399 32.3392 8.0125 31.8635 7.93519 31.4099C8.46532 29.474 8.75248 27.704 8.66412 25.8123C8.52054 23.1462 7.52654 20.8341 5.95821 18.9756C5.83672 18.8428 5.74837 18.699 5.63792 18.5773C5.19614 19.4955 4.90898 21.0664 4.83167 22.0067C4.666 23.9095 4.67705 25.8233 5.00838 27.6929Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M9.01755 17.637C8.97337 19.2742 9.37097 21.1106 10.7405 22.1727C10.7295 22.3386 10.6963 23.1351 10.6963 23.2457C10.6742 23.4006 10.6853 23.5887 10.8399 23.6219C10.8951 23.6219 10.9945 23.6108 11.0277 23.4559C11.0608 23.0466 11.0718 22.416 11.0939 21.9625C12.2646 19.9712 12.8942 17.8029 12.9163 15.3249C12.9604 12.4597 12.2536 10.6343 11.6903 9.48383C11.613 9.32896 11.5357 9.17408 11.4584 9.01921C10.8399 9.77146 10.2545 11.2096 9.98947 12.0946C9.45933 13.8868 9.07277 15.7563 9.01755 17.637Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M15.092 8.45501C14.7386 9.99271 14.838 12.2495 15.9867 13.1787C15.9425 13.3779 15.8431 14.0638 15.832 14.2186C15.7878 14.3846 15.7547 14.5394 15.8872 14.6058C15.9425 14.6279 15.9866 14.628 16.0529 14.4841C16.1302 14.0527 16.1523 13.6987 16.2186 13.2562C17.8532 11.5083 18.7809 9.78252 19.3 7.42619C19.8191 4.95923 19.7418 3.00114 19.5209 1.61832C19.4988 1.45238 19.4546 1.28644 19.4105 1.10944C17.9747 2.25995 16.9586 3.77553 16.0971 5.50129C15.6332 6.44162 15.2688 7.40406 15.092 8.45501Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M10.0889 29.5182C9.95633 29.6399 9.22739 30.3369 9.05068 30.2484C9.0065 30.2041 8.97337 29.9718 9.05068 29.9275C9.32679 29.7063 9.68022 29.5404 9.95633 29.3302C9.86798 28.0026 10.1662 26.653 11.37 25.3919C13.2255 23.5887 15.6884 22.9802 17.9305 22.051C18.0299 22.0067 18.1293 21.9514 18.2508 21.9071C18.2287 21.9846 18.2176 22.0731 18.1845 22.1505C17.7427 23.6993 16.8592 25.5025 15.7878 26.7194C15.092 27.538 14.1533 28.3235 13.1703 28.8434C12.1432 29.3965 11.1712 29.5735 10.0889 29.5182Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M8.54263 40.3264C8.44323 40.5034 7.85787 41.4548 7.67012 41.4105C7.5928 41.4105 7.51549 41.1782 7.57072 41.0897C7.81369 40.7689 8.12294 40.5145 8.33279 40.1826C7.95727 38.9657 8.13399 37.2067 9.03964 35.5252C10.4754 33.0693 12.5739 31.8746 14.6061 30.1599C14.6944 30.0714 14.7828 29.9939 14.8822 29.8944C14.8932 29.9718 14.9043 30.0603 14.8932 30.1599C14.8491 31.8414 14.4073 33.9543 13.6231 35.5474C13.1151 36.6204 12.364 37.6935 11.5026 38.5896C10.608 39.4856 9.65813 40.0056 8.54263 40.3264Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M9.55873 50.9244C9.48142 51.1346 9.08382 52.263 8.88501 52.3072C8.81875 52.2961 8.68621 52.1302 8.74144 52.0085C8.90711 51.6324 9.09486 51.2009 9.24948 50.8138C8.56472 50.1611 8.33279 48.3468 8.88501 46.444C9.80171 43.6562 11.8449 41.5654 13.4906 39.2533C13.5679 39.1427 13.6452 39.0321 13.7225 38.9214C13.7446 38.9989 13.7557 39.0874 13.7777 39.1759C14.0649 40.8021 14.0428 42.9593 13.601 44.7183C13.3028 45.8909 12.7837 47.1852 12.11 48.2915C11.4142 49.4641 10.5859 50.2717 9.55873 50.9244Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M7.0958 63.3256C8.34383 64.1442 10.5748 64.7637 12.11 63.757C12.2315 63.8455 12.8721 64.2327 12.9494 64.2991C13.0598 64.4097 13.2145 64.4871 13.3139 64.3323C13.3691 64.2659 13.4022 64.1553 13.2918 64.0336C12.9715 63.8123 12.6181 63.6685 12.2757 63.4473C11.105 61.0135 9.84589 59.3652 7.9131 58.1483C5.70419 56.7323 3.85975 56.7101 2.67799 56.7101C2.51232 56.7101 2.34665 56.7212 2.18098 56.7212C2.46814 59.1218 5.43912 62.2968 7.0958 63.3256Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M13.2255 61.4449C13.2145 61.5998 13.1372 62.2857 13.0267 62.7061C12.9936 62.8277 12.9825 63.0048 12.8169 62.9384C12.7506 62.9273 12.6843 62.7835 12.6843 62.7171C12.7616 62.3078 12.8279 61.8432 12.861 61.4339C12.099 60.9471 11.5026 59.3541 11.3811 57.396C11.5136 54.4423 12.839 51.7651 13.8992 48.9774C13.9324 48.8557 13.9765 48.7229 14.0207 48.5902C14.0649 48.6565 14.087 48.7229 14.1312 48.7893C14.838 50.2496 15.3792 52.2962 15.4234 54.1436C15.4676 55.3494 15.2908 56.7544 14.9374 58.0598C14.5619 59.3983 14.0097 60.4493 13.2255 61.4449Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M13.8551 73.4257C15.2908 73.7134 17.2347 73.647 18.4496 72.0982C18.7588 72.1425 19.2558 72.2199 19.5761 72.242C19.6645 72.2531 19.7307 72.1867 19.7639 72.0761C19.786 71.9987 19.7639 71.8991 19.6203 71.8217C19.2558 71.7442 18.8914 71.7442 18.5048 71.6778C16.8923 69.7861 15.3682 68.7241 13.1703 68.3259C10.6301 67.8612 8.47637 68.5139 7.32774 68.9896C7.17311 69.0449 7.00744 69.1113 6.86387 69.1888C7.27251 70.1069 8.46532 71.0473 9.21635 71.5008C10.6521 72.4522 12.1211 73.1381 13.8551 73.4257Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M18.9908 69.4321C19.0128 69.5981 19.0349 70.2618 19.0349 70.7043C19.0239 70.826 19.057 70.992 18.8914 71.003C18.814 71.003 18.7257 70.9035 18.7257 70.826C18.6926 70.4167 18.7146 69.9742 18.6484 69.5538C17.798 69.2883 16.6714 67.994 16.1523 66.2129C15.5559 63.3588 16.2075 60.4161 16.5168 57.396C16.5389 57.2633 16.5278 57.1305 16.5389 56.9867C16.5941 57.042 16.6604 57.0973 16.7156 57.1526C17.7538 58.2921 18.792 60.051 19.289 61.7768C19.6313 62.9052 19.8081 64.2991 19.8081 65.6376C19.786 67.0426 19.4988 68.2263 18.9908 69.4321Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M27.0312 75.24C27.1085 75.3617 27.2079 75.9148 27.3183 76.3352C27.3515 76.4348 27.4177 76.5896 27.2631 76.645C27.1858 76.6781 27.0864 76.6118 27.0643 76.5454C26.9207 76.1914 26.9207 75.8153 26.744 75.4613C25.9157 75.6604 24.4799 74.6094 23.5411 73.2377C22.2379 70.8703 22.0943 68.0936 21.5862 65.2726C21.5752 65.1398 21.531 65.0182 21.5089 64.8854C21.5752 64.8965 21.6414 64.9407 21.7077 64.9628C22.9557 65.5934 24.3805 66.7107 25.2972 68.0825C25.9267 68.9675 26.5121 70.1955 26.8434 71.4234C27.1858 72.7177 27.1968 73.9457 27.0312 75.24Z",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M22.514 80.5058C23.9829 80.3067 25.8825 79.6319 26.7219 77.7512C27.0201 77.6627 27.5392 77.6074 27.8485 77.5189C27.9368 77.5078 27.981 77.4083 27.9921 77.2866C27.9921 77.2202 27.9479 77.1207 27.7933 77.0985C27.4288 77.1538 27.0643 77.2645 26.6557 77.3087C24.5241 76.0476 22.8011 75.4723 20.5591 75.7931C17.9857 76.1582 16.1081 77.4525 15.1031 78.2822C14.9595 78.4039 14.8159 78.5145 14.6834 78.6362C15.3019 79.3996 16.6935 79.9084 17.5218 80.1297C19.1454 80.5833 20.7358 80.7603 22.514 80.5058Z",
          fill: "currentColor"
        }
      )
    ]
  }
);
var RatingBadge = ({
  title = "Best Design Tool",
  subtitle = "2,000+ reviews",
  rating,
  theme = "dark",
  className,
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...props, className: cx("flex items-center -space-x-0.5", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      Wreath,
      {
        className: cx("shrink-0", theme === "light" && "text-fg-white")
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        RatingStars,
        {
          rating,
          className: "gap-0.5",
          starClassName: "size-4"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "p",
          {
            className: cx(
              "text-sm font-semibold",
              theme === "light" ? "text-primary_on-brand" : "text-primary"
            ),
            children: title
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "p",
          {
            className: cx(
              "text-xs font-medium",
              theme === "light" ? "text-secondary_on-brand" : "text-secondary"
            ),
            children: subtitle
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(
      Wreath,
      {
        className: cx(
          "shrink-0 -scale-x-100",
          theme === "light" && "text-fg-white"
        )
      }
    )
  ] });
};
var JobCardNaked = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "a",
    {
      href: props.href,
      className: "-mt-px flex flex-col rounded-xs border-t border-brand_alt pt-6 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-4",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "text-md font-semibold text-primary_on-brand", children: props.title }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary_on-brand", children: props.description }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-5 flex gap-4", children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsx(icons.MarkerPin02, { size: 20, className: "text-icon-fg-brand_on-brand" }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-medium text-tertiary_on-brand", children: props.location })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsx(icons.Clock, { size: 20, className: "text-icon-fg-brand_on-brand" }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-medium text-tertiary_on-brand", children: props.type })
          ] })
        ] })
      ]
    }
  );
};
var jobs = [
  {
    title: "Product Designer",
    description: "We're looking for a mid-level product designer to join our team.",
    href: "#",
    badgeColor: "blue",
    badgeText: "Design",
    location: "Remote",
    type: "Full-time"
  },
  {
    title: "Engineering Manager",
    description: "We're looking for an experienced engineering manager to join our team.",
    href: "#",
    badgeColor: "pink",
    badgeText: "Software Development",
    location: "Remote",
    type: "Full-time"
  },
  {
    title: "Customer Success Manager",
    description: "We're looking for a customer success manager to join our team.",
    href: "#",
    badgeColor: "success",
    badgeText: "Customer Success",
    location: "Remote",
    type: "Full-time"
  },
  {
    title: "Account Executive",
    description: "We're looking for an account executive to join our team.",
    href: "#",
    badgeColor: "indigo",
    badgeText: "Sales",
    location: "Remote",
    type: "Full-time"
  },
  {
    title: "SEO Marketing Manager",
    description: "We're looking for an experienced SEO marketing manager to join our team.",
    href: "#",
    badgeColor: "orange",
    badgeText: "Marketing",
    location: "Remote",
    type: "Full-time"
  },
  {
    title: "UX Researcher",
    description: "We're looking for a senior user researcher to join our team.",
    href: "#",
    badgeColor: "orange",
    badgeText: "Marketing",
    location: "Remote",
    type: "Full-time"
  }
];
var CareersSimple01Brand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-brand-section py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-display-sm font-semibold text-primary_on-brand md:text-display-md", children: "Open positions" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary_on-brand md:mt-5 md:text-xl", children: "We're a 100% remote team spread all across the world. Join us!" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto mt-12 max-w-3xl md:mt-16", children: /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "flex flex-col gap-8", children: jobs.slice(0, -1).map((job) => /* @__PURE__ */ jsxRuntime.jsx("li", { children: /* @__PURE__ */ jsxRuntime.jsx(JobCardNaked, { ...job }) }, job.title)) }) })
  ] }) });
};
var ContactCenteredMap = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex w-full max-w-3xl flex-col lg:mx-auto lg:items-center lg:text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-brand-secondary md:text-md", children: "Our locations" }),
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-3 text-display-sm font-semibold text-primary md:text-display-md", children: "Visit our stores" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary md:mt-5 md:text-xl", children: "Say hello to our friendly team at one of these locations." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-12 grid grid-cols-1 items-start md:mt-16 md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr] lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "grid grid-cols-1 gap-y-6 lg:gap-y-12", children: [
        {
          title: "Melbourne",
          subtitle: "100 Flinders Street\nMelbourne VIC 3000 AU"
        },
        {
          title: "Sydney",
          subtitle: "100 George Street\nSydney NSW 2000 AU"
        },
        {
          title: "Byron Bay",
          subtitle: "100 Jonson Street\nByron Bay NSW 2481 AU"
        }
      ].map((item) => /* @__PURE__ */ jsxRuntime.jsxs("li", { className: "flex max-w-sm flex-col lg:text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "text-lg font-semibold text-primary", children: item.title }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-1 text-md whitespace-pre text-tertiary", children: item.subtitle })
      ] }, item.title)) }),
      /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "mt-6 grid grid-cols-1 gap-y-6 sm:mt-0 lg:gap-y-12", children: [
        {
          title: "London",
          subtitle: "100 Oxford Street\nLondon W1D 1LL UK"
        },
        {
          title: "San Francisco",
          subtitle: "100 Market Street\nSan Francisco, CA 94105 USA"
        },
        {
          title: "Sweden",
          subtitle: "Drottninggatan 100\n111 60 Stockholm SE"
        }
      ].map((item) => /* @__PURE__ */ jsxRuntime.jsxs("li", { className: "flex max-w-sm flex-col lg:text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "text-lg font-semibold text-primary", children: item.title }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-1 text-md whitespace-pre text-tertiary", children: item.subtitle })
      ] }, item.title)) }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "iframe",
        {
          title: "Our address",
          src: "https://snazzymaps.com/embed/451894",
          className: "mt-12 h-60 w-full border-none md:col-span-2 lg:col-auto lg:col-start-2 lg:row-start-1 lg:mt-0 lg:h-full lg:w-110 xl:w-140",
          "data-chromatic": "ignore"
        }
      )
    ] })
  ] }) });
};

// src/components/base/badges/badge-types.ts
var badgeTypes = {
  pillColor: "pill-color",
  badgeColor: "color",
  badgeModern: "modern"
};
var filledColors = {
  gray: {
    root: "bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200",
    addon: "text-utility-neutral-500",
    addonButton: "hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500"
  },
  brand: {
    root: "bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200",
    addon: "text-utility-brand-500",
    addonButton: "hover:bg-utility-brand-100 text-utility-brand-400 hover:text-utility-brand-500"
  },
  error: {
    root: "bg-utility-red-50 text-utility-red-700 ring-utility-red-200",
    addon: "text-utility-red-500",
    addonButton: "hover:bg-utility-red-100 text-utility-red-400 hover:text-utility-red-500"
  },
  warning: {
    root: "bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200",
    addon: "text-utility-yellow-500",
    addonButton: "hover:bg-utility-yellow-100 text-utility-yellow-400 hover:text-utility-yellow-500"
  },
  success: {
    root: "bg-utility-green-50 text-utility-green-700 ring-utility-green-200",
    addon: "text-utility-green-500",
    addonButton: "hover:bg-utility-green-100 text-utility-green-400 hover:text-utility-green-500"
  },
  slate: {
    root: "bg-utility-slate-50 text-utility-slate-700 ring-utility-slate-200",
    addon: "text-utility-slate-500",
    addonButton: "hover:bg-utility-slate-100 text-utility-slate-400 hover:text-utility-slate-500"
  },
  sky: {
    root: "bg-utility-sky-50 text-utility-sky-700 ring-utility-sky-200",
    addon: "text-utility-sky-500",
    addonButton: "hover:bg-utility-sky-100 text-utility-sky-400 hover:text-utility-sky-500"
  },
  blue: {
    root: "bg-utility-blue-50 text-utility-blue-700 ring-utility-blue-200",
    addon: "text-utility-blue-500",
    addonButton: "hover:bg-utility-blue-100 text-utility-blue-400 hover:text-utility-blue-500"
  },
  indigo: {
    root: "bg-utility-indigo-50 text-utility-indigo-700 ring-utility-indigo-200",
    addon: "text-utility-indigo-500",
    addonButton: "hover:bg-utility-indigo-100 text-utility-indigo-400 hover:text-utility-indigo-500"
  },
  purple: {
    root: "bg-utility-purple-50 text-utility-purple-700 ring-utility-purple-200",
    addon: "text-utility-purple-500",
    addonButton: "hover:bg-utility-purple-100 text-utility-purple-400 hover:text-utility-purple-500"
  },
  pink: {
    root: "bg-utility-pink-50 text-utility-pink-700 ring-utility-pink-200",
    addon: "text-utility-pink-500",
    addonButton: "hover:bg-utility-pink-100 text-utility-pink-400 hover:text-utility-pink-500"
  },
  orange: {
    root: "bg-utility-orange-50 text-utility-orange-700 ring-utility-orange-200",
    addon: "text-utility-orange-500",
    addonButton: "hover:bg-utility-orange-100 text-utility-orange-400 hover:text-utility-orange-500"
  }
};
Object.fromEntries(
  Object.entries(filledColors).map(([key, value]) => [
    key,
    { root: "", addon: value.addon }
  ])
);
var withPillTypes = {
  [badgeTypes.pillColor]: {
    common: "size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset",
    styles: filledColors
  },
  [badgeTypes.badgeColor]: {
    common: "size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset",
    styles: filledColors
  },
  [badgeTypes.badgeModern]: {
    common: "size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset shadow-xs",
    styles: {
      gray: {
        root: "bg-primary text-secondary ring-primary",
        addon: "text-neutral-500",
        addonButton: "hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500"
      }
    }
  }
};
var Badge = (props) => {
  const { type = "pill-color", size = "md", color = "gray", children } = props;
  const colors = withPillTypes[type];
  const pillSizes = {
    sm: "py-0.5 px-2 text-xs font-medium",
    md: "py-0.5 px-2.5 text-sm font-medium",
    lg: "py-1 px-3 text-sm font-medium"
  };
  const badgeSizes = {
    sm: "py-0.5 px-1.5 text-xs font-medium",
    md: "py-0.5 px-2 text-sm font-medium",
    lg: "py-1 px-2.5 text-sm font-medium rounded-lg"
  };
  const sizes13 = {
    [badgeTypes.pillColor]: pillSizes,
    [badgeTypes.badgeColor]: badgeSizes,
    [badgeTypes.badgeModern]: badgeSizes
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: cx(
        colors.common,
        sizes13[type][size],
        colors.styles[color].root,
        props.className
      ),
      children
    }
  );
};
var Dribbble = ({ size = 24, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M12 0C5.37527 0 0 5.37527 0 12C0 18.6248 5.37527 24 12 24C18.6117 24 24 18.6248 24 12C24 5.37527 18.6117 0 12 0ZM19.9262 5.53145C21.3579 7.27549 22.217 9.50107 22.243 11.9089C21.9046 11.8438 18.5206 11.154 15.1106 11.5835C15.0325 11.4143 14.9675 11.2321 14.8894 11.0499C14.6811 10.5554 14.4469 10.0477 14.2126 9.56617C17.9869 8.0304 19.705 5.81779 19.9262 5.53145ZM12 1.77007C14.603 1.77007 16.9848 2.74621 18.7939 4.34708C18.6117 4.60738 17.0629 6.67679 13.4186 8.04337C11.7397 4.95878 9.87855 2.43384 9.5922 2.04338C10.3601 1.86117 11.1671 1.77007 12 1.77007ZM7.63995 2.73319C7.91325 3.09761 9.73538 5.63558 11.4404 8.65508C6.65076 9.9306 2.42083 9.90458 1.96529 9.90458C2.62906 6.72885 4.77657 4.08676 7.63995 2.73319ZM1.74404 12.0131C1.74404 11.9089 1.74404 11.8048 1.74404 11.7007C2.18655 11.7136 7.15835 11.7787 12.2733 10.243C12.5727 10.8156 12.846 11.4013 13.1063 11.987C12.9761 12.026 12.8329 12.0651 12.7028 12.1041C7.41865 13.8091 4.60738 18.4685 4.3731 18.859C2.7462 17.0499 1.74404 14.6421 1.74404 12.0131ZM12 22.256C9.6312 22.256 7.44469 21.449 5.71366 20.0954C5.89588 19.718 7.97827 15.7094 13.757 13.692C13.783 13.679 13.7961 13.679 13.8221 13.666C15.2668 17.4013 15.8525 20.5379 16.0087 21.436C14.7722 21.9696 13.4186 22.256 12 22.256ZM17.7137 20.4989C17.6096 19.8742 17.0629 16.8807 15.7223 13.1974C18.9371 12.6898 21.7484 13.5228 22.0998 13.6399C21.6573 16.4902 20.0174 18.9501 17.7137 20.4989Z",
      fill: "currentColor"
    }
  ) });
};
var dribbble_default = Dribbble;
var Facebook = ({ size = 24, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z",
      fill: "currentColor"
    }
  ) });
};
var facebook_default = Facebook;
var LinkedIn = ({ size = 24, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5563 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2938 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516V20.4516Z",
      fill: "currentColor"
    }
  ) });
};
var linkedin_default = LinkedIn;
var X = ({ size = 24, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: size, height: size, viewBox: "0 0 24 22", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M15.9455 22L10.396 14.0901L3.44886 22H0.509766L9.09209 12.2311L0.509766 0H8.05571L13.286 7.45502L19.8393 0H22.7784L14.5943 9.31648L23.4914 22H15.9455ZM19.2185 19.77H17.2398L4.71811 2.23H6.6971L11.7121 9.25316L12.5793 10.4719L19.2185 19.77Z",
      fill: "currentColor"
    }
  ) });
};
var x_default = X;
var DEFAULT_TIMEOUT = 2e3;
var useClipboard = () => {
  const [copied, setCopied] = React3.useState(false);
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
  const copy = React3.useCallback(async (text, id) => {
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
var ContentLargeImage01 = () => {
  const { copied, copy } = useClipboard();
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "bg-primary", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 py-16 md:px-8 md:py-24", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-5xl flex-col items-center", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-brand-secondary md:text-md", children: "Published 20 Jan 2027" }),
          /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "mt-3 text-display-md font-semibold text-primary md:text-display-lg", children: "UX review presentations" }),
          /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "mt-4 text-lg text-tertiary md:mt-6 md:text-xl", children: [
            "How do you create compelling presentations that wow your colleagues and impress your managers?",
            " ",
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "max-md:hidden", children: "Find out with our in-depth guide on UX presentations." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-8 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntime.jsx(Badge, { color: "brand", size: "md", children: "Design" }),
          /* @__PURE__ */ jsxRuntime.jsx(Badge, { color: "indigo", size: "md", children: "Research" }),
          /* @__PURE__ */ jsxRuntime.jsx(Badge, { color: "pink", size: "md", children: "Presentation" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-8 flex items-center gap-4 md:hidden", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              src: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
              className: "size-14 rounded-full object-cover",
              alt: "Olivia Rhye"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-lg font-semibold text-primary", children: "Olivia Rhye" }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-tertiary", children: "20 Jan 2027" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          className: "mt-12 h-60 w-full object-cover md:mt-16 md:h-160",
          src: "https://www.untitledui.com/marketing/smiling-girl-5.webp",
          alt: "Smiling girl"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container px-4 pb-16 md:px-8 md:pb-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-prose md:max-w-180", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto prose md:prose-lg", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h2", { children: "Introduction" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien varius id." }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat." }),
        /* @__PURE__ */ jsxRuntime.jsxs("figure", { children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              className: "h-60 md:h-120",
              src: "https://images.pexels.com/photos/3182746/pexels-photo-3182746.jpeg?cs=srgb&dl=pexels-fauxels-3182746.jpg&fm=jpg&w=1920&h=1280",
              alt: "Woman leaning on wooden table"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("figcaption", { children: [
            /* @__PURE__ */ jsxRuntime.jsx(icons.Link01, { className: "size-4 text-utility-neutral-400" }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
              "Image courtesy of Fauxels via",
              " ",
              /* @__PURE__ */ jsxRuntime.jsx(
                "a",
                {
                  href: "https://www.pexels.com/photo/photo-of-woman-leaning-on-wooden-table-3182746/",
                  className: "rounded-xs outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2",
                  children: "Pexels"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id. Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci." }),
        /* @__PURE__ */ jsxRuntime.jsxs("figure", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("blockquote", { children: /* @__PURE__ */ jsxRuntime.jsx("p", { children: "In a world older and more complete than ours they move finished and complete, gifted with extensions of the senses we have lost or never attained, living by voices we shall never hear." }) }),
          /* @__PURE__ */ jsxRuntime.jsxs("figcaption", { className: "not-prose mt-6 text-md md:mt-8", children: [
            "\u2014 Olivia Rhye,",
            " ",
            /* @__PURE__ */ jsxRuntime.jsx("cite", { className: "not-italic", children: "Product Designer" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla." }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet commodo consectetur convallis risus. Sed condimentum enim dignissim adipiscing faucibus consequat, urna. Viverra purus et erat auctor aliquam. Risus, volutpat vulputate posuere purus sit congue convallis aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc lectus in tellus, pharetra, porttitor." }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id. Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci." }),
        /* @__PURE__ */ jsxRuntime.jsx("h3", { children: "Software and tools" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien varius id." }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat." }),
        /* @__PURE__ */ jsxRuntime.jsx("h3", { children: "Other resources" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Sagittis et eu at elementum, quis in. Proin praesent volutpat egestas sociis sit lorem nunc nunc sit. Eget diam curabitur mi ac. Auctor rutrum lacus malesuada massa ornare et. Vulputate consectetur ac ultrices at diam dui eget fringilla tincidunt. Arcu sit dignissim massa erat cursus vulputate gravida id. Sed quis auctor vulputate hac elementum gravida cursus dis." }),
        /* @__PURE__ */ jsxRuntime.jsxs("ol", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Lectus id duis vitae porttitor enim gravida morbi." }),
          /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Eu turpis posuere semper feugiat volutpat elit, ultrices suspendisse. Auctor vel in vitae placerat." }),
          /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Suspendisse maecenas ac donec scelerisque diam sed est duis purus." })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("figure", { children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              className: "h-110 md:h-210",
              src: "https://images.pexels.com/photos/7148059/pexels-photo-7148059.jpeg?cs=srgb&dl=pexels-michael-burrows-7148059.jpg&fm=jpg&w=1920&h=2880",
              alt: "Woman sitting in a light workspace"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("figcaption", { children: [
            /* @__PURE__ */ jsxRuntime.jsx(icons.Link01, { className: "size-4 text-utility-neutral-400" }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
              "Image courtesy of Michael Burrows via",
              " ",
              /* @__PURE__ */ jsxRuntime.jsx(
                "a",
                {
                  href: "https://www.pexels.com/photo/pensive-woman-sitting-in-light-workspace-7148059/",
                  className: "rounded-xs outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2",
                  children: "Pexels"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Lectus leo massa amet posuere. Malesuada mattis non convallis quisque. Libero sit et imperdiet bibendum quisque dictum vestibulum in non. Pretium ultricies tempor non est diam. Enim ut enim amet amet integer cursus. Sit ac commodo pretium sed etiam turpis suspendisse at." }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Tristique odio senectus nam posuere ornare leo metus, ultricies. Blandit duis ultricies vulputate morbi feugiat cras placerat elit. Aliquam tellus lorem sed ac. Montes, sed mattis pellentesque suscipit accumsan. Cursus viverra aenean magna risus elementum faucibus molestie pellentesque. Arcu ultricies sed mauris vestibulum." }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "not-prose my-8 rounded-2xl bg-secondary px-5 py-6 text-lg text-tertiary md:my-12 md:p-8 [&>p+p]:mt-4.5", children: [
          /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mb-4 text-display-xs font-semibold text-primary", children: "Conclusion" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus id scelerisque est ultricies ultricies. Duis est sit sed leo nisl, blandit elit sagittis. Quisque tristique consequat quam sed. Nisl at scelerisque amet nulla purus habitasse." }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas condimentum mi massa. In tincidunt pharetra consectetur sed duis facilisis metus. Etiam egestas in nec sed et. Quis lobortis at sit dictum eget nibh tortor commodo cursus." }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet. Nam elementum urna nisi aliquet erat dolor enim. Ornare id morbi eget ipsum. Aliquam senectus neque ut id eget consectetur dictum. Donec posuere pharetra odio consequat scelerisque et, nunc tortor." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "-mt-px flex flex-col items-start justify-between gap-y-8 border-t border-secondary pt-6 md:flex-row", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-3 md:gap-4", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              src: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
              className: "size-12 rounded-full object-cover md:size-14",
              alt: "Olivia Rhye"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md font-semibold text-primary md:text-lg", children: "Olivia Rhye" }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-tertiary", children: "Product Designer, Untitled" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              color: "secondary",
              size: "md",
              onClick: () => copy("https://www.untitledui.com/"),
              iconLeading: copied ? icons.Check : icons.Copy01,
              children: copied ? "Copied" : "Copy link"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              color: "secondary",
              size: "md",
              className: "text-fg-quaternary",
              iconLeading: x_default
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              color: "secondary",
              size: "md",
              className: "text-fg-quaternary",
              iconLeading: facebook_default
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              color: "secondary",
              size: "md",
              className: "text-fg-quaternary",
              iconLeading: linkedin_default
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
var CTAAbstractImagesBrand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-brand-section py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto grid max-w-container grid-cols-1 gap-16 overflow-hidden px-4 md:px-8 lg:grid-cols-2 lg:items-center", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex max-w-3xl flex-col items-start", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-display-sm font-semibold text-primary_on-brand md:text-display-md lg:text-display-lg", children: "No long-term contracts. No catches." }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary_on-brand md:mt-6 md:text-xl", children: "Start your 30-day free trial today." }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-8 flex w-full flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-start md:mt-12", children: [
        /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "secondary", size: "xl", className: "shadow-xs! ring-0", children: "Learn more" }),
        /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "xl", children: "Get started" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid h-122 w-[150%] grid-cols-[repeat(12,1fr)] grid-rows-[repeat(12,1fr)] gap-2 justify-self-center sm:h-124 sm:w-[120%] md:w-auto md:gap-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: "https://www.untitledui.com/marketing/smiling-girl-5.webp",
          className: "size-full object-cover",
          alt: "Smiling girl",
          style: {
            gridArea: "3 / 3 / 7 / 7"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: "https://www.untitledui.com/marketing/abstract-image-02.webp",
          className: "size-full object-cover",
          alt: "Abstract image",
          style: {
            gridArea: "1 / 7 / 7 / 11"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: "https://www.untitledui.com/marketing/abstract-image-03.webp",
          className: "size-full object-cover",
          alt: "Abstract image",
          style: {
            gridArea: "7 / 5 / 13 / 9"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: "https://www.untitledui.com/marketing/smiling-girl-6.webp",
          className: "size-full object-cover",
          alt: "Smiling girl",
          style: {
            gridArea: "7 / 9 / 10 / 13"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: "https://www.untitledui.com/marketing/smiling-girl-2.webp",
          className: "size-full object-cover",
          alt: "Smiling girl",
          style: {
            gridArea: "7 / 1 / 10 / 5"
          }
        }
      )
    ] })
  ] }) });
};
var faqsExtended = [
  {
    question: "Is there a free trial available?",
    answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    icon: icons.Heart
  },
  {
    question: "Can I change my plan later?",
    answer: "Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you.",
    icon: icons.SwitchHorizontal01
  },
  {
    question: "What is your cancellation policy?",
    answer: "We understand that things change. You can cancel your plan at any time and we'll refund you the difference already paid.",
    icon: icons.SlashCircle01
  },
  {
    question: "Can other info be added to an invoice?",
    answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    icon: icons.File05
  },
  {
    question: "How does billing work?",
    answer: "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.",
    icon: icons.CreditCardRefresh
  },
  {
    question: "How do I change my account email?",
    answer: "You can change the email address associated with your account by going to untitledui.com/account from a laptop or desktop.",
    icon: icons.Mail01
  }
];
var FAQAccordion01Brand = () => {
  const [openQuestions, setOpenQuestions] = React3.useState(/* @__PURE__ */ new Set([0]));
  const handleToggle = (index) => {
    openQuestions.has(index) ? openQuestions.delete(index) : openQuestions.add(index);
    setOpenQuestions(new Set(openQuestions));
  };
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-brand-section py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-display-sm font-semibold text-primary_on-brand md:text-display-md", children: "Frequently asked questions" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary_on-brand md:mt-5 md:text-xl", children: "Everything you need to know about the product and billing." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto mt-12 max-w-3xl md:mt-16", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col gap-8", children: faqsExtended.map((faq, index) => /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: "not-first:-mt-px not-first:border-t not-first:border-brand_alt not-first:pt-6",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("h3", { children: /* @__PURE__ */ jsxRuntime.jsxs(
            "button",
            {
              onClick: () => handleToggle(index),
              className: "flex w-full cursor-pointer items-start justify-between gap-2 rounded-md text-left outline-focus-ring select-none focus-visible:outline-2 focus-visible:outline-offset-2 md:gap-6",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-md font-semibold text-primary_on-brand", children: faq.question }),
                /* @__PURE__ */ jsxRuntime.jsx(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: "flex size-6 items-center text-icon-fg-brand_on-brand",
                    children: /* @__PURE__ */ jsxRuntime.jsxs(
                      "svg",
                      {
                        width: "24",
                        height: "24",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [
                          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                          /* @__PURE__ */ jsxRuntime.jsx(
                            "line",
                            {
                              className: cx(
                                "origin-center rotate-0 transition duration-150 ease-out",
                                openQuestions.has(index) && "-rotate-90"
                              ),
                              x1: "12",
                              y1: "8",
                              x2: "12",
                              y2: "16"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntime.jsx("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
                        ]
                      }
                    )
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntime.jsx(
            react.motion.div,
            {
              className: "overflow-hidden",
              initial: false,
              animate: {
                height: openQuestions.has(index) ? "auto" : 0,
                opacity: openQuestions.has(index) ? 1 : 0
              },
              transition: {
                type: "spring",
                damping: 24,
                stiffness: 240,
                bounce: 0.4
              },
              children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pt-1 pr-8 md:pr-12", children: /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-tertiary_on-brand", children: faq.answer }) })
            }
          )
        ]
      },
      faq.question
    )) }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-12 flex flex-col items-center gap-6 rounded-2xl bg-brand-section_subtle px-6 py-8 text-center md:mt-16 md:gap-8 md:pt-8 md:pb-10", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-end -space-x-4", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          Avatar,
          {
            src: "https://www.untitledui.com/images/avatars/marco-kelly?fm=webp&q=80",
            alt: "Marco Kelly",
            size: "lg",
            className: "ring-[1.5px] ring-white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          Avatar,
          {
            src: "https://www.untitledui.com/images/avatars/amelie-laurent?fm=webp&q=80",
            alt: "Amelie Laurent",
            size: "xl",
            className: "z-10 ring-[1.5px] ring-white"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          Avatar,
          {
            src: "https://www.untitledui.com/images/avatars/jaya-willis?fm=webp&q=80",
            alt: "Jaya Willis",
            size: "lg",
            className: "ring-[1.5px] ring-white"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntime.jsx("h4", { className: "text-xl font-semibold text-primary_on-brand", children: "Still have questions?" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary_on-brand md:text-lg", children: "Can't find the answer you're looking for? Please chat to our friendly team." })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "xl", children: "Get in touch" })
    ] })
  ] }) });
};
var CheckItemText = (props) => {
  const { text, color, size, iconStyle = "contained" } = props;
  return /* @__PURE__ */ jsxRuntime.jsxs("li", { className: "flex gap-3", children: [
    iconStyle === "contained" && /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: cx(
          "flex shrink-0 items-center justify-center rounded-full",
          color === "success" ? "bg-success-secondary text-featured-icon-light-fg-success" : "bg-brand-primary text-featured-icon-light-fg-brand",
          size === "lg" ? "size-7 md:h-8 md:w-8" : size === "md" ? "size-7" : "size-6"
        ),
        children: /* @__PURE__ */ jsxRuntime.jsx(
          "svg",
          {
            width: size === "lg" ? 16 : size === "md" ? 15 : 13,
            height: size === "lg" ? 14 : size === "md" ? 13 : 11,
            viewBox: "0 0 13 11",
            fill: "none",
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M11.0964 0.390037L3.93638 7.30004L2.03638 5.27004C1.68638 4.94004 1.13638 4.92004 0.736381 5.20004C0.346381 5.49004 0.236381 6.00004 0.476381 6.41004L2.72638 10.07C2.94638 10.41 3.32638 10.62 3.75638 10.62C4.16638 10.62 4.55638 10.41 4.77638 10.07C5.13638 9.60004 12.0064 1.41004 12.0064 1.41004C12.9064 0.490037 11.8164 -0.319963 11.0964 0.380037V0.390037Z",
                fill: "currentColor"
              }
            )
          }
        )
      }
    ),
    iconStyle === "filled" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-solid text-white", children: /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "12", height: "8", viewBox: "0 0 12 8", fill: "none", children: /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M1.5 4L4.5 7L10.5 1",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) }) }),
    iconStyle === "outlined" && /* @__PURE__ */ jsxRuntime.jsx(
      icons.CheckCircle,
      {
        className: cx(
          "shrink-0",
          color === "success" ? "text-fg-success-primary" : "text-fg-brand-primary",
          size === "lg" ? "size-7 md:h-8 md:w-8" : size === "md" ? "size-7" : "size-6"
        )
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "text-tertiary",
          size === "lg" ? "pt-0.5 text-lg md:pt-0" : size === "md" ? "pt-0.5 text-md md:pt-0 md:text-lg" : "text-md",
          iconStyle === "filled" && "text-brand-secondary",
          props.textClassName
        ),
        children: text
      }
    )
  ] });
};
var PricingTierCardIcon = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: cx(
        "flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-secondary_alt",
        props.className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center px-6 pt-6 text-center md:px-8 md:pt-8", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            FeaturedIcon,
            {
              icon: props.icon,
              color: props.iconColor || "brand",
              theme: props.iconTheme || "light",
              size: "lg"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-4 text-xl font-semibold text-brand-secondary", children: props.title }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-display-md font-semibold text-primary md:text-display-lg", children: props.subtitle }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary", children: props.description })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "flex flex-col gap-4 px-6 pt-8 pb-6 md:p-8 md:pb-10", children: props.features.map((feat) => /* @__PURE__ */ jsxRuntime.jsx(CheckItemText, { text: feat }, feat)) }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-auto flex flex-col gap-3 rounded-b-2xl border-t border-secondary bg-secondary px-6 pt-6 pb-8 md:p-8", children: /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "xl", children: "Get started" }) })
      ]
    }
  );
};
var AlternateImageMockup = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "size-full rounded-[9.03px] bg-primary p-[0.9px] shadow-modern-mockup-outer-md ring-[0.56px] ring-utility-neutral-300 ring-inset md:rounded-[20.08px] md:p-0.5 md:shadow-modern-mockup-outer-lg md:ring-[1.25px] lg:absolute lg:w-auto lg:max-w-none",
        props.className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "size-full rounded-[7.9px] bg-primary p-0.5 shadow-modern-mockup-inner-md md:rounded-[17.57px] md:p-[3.5px] md:shadow-modern-mockup-inner-lg", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative size-full overflow-hidden rounded-[6.77px] ring-[0.56px] ring-utility-neutral-200 md:rounded-[15.06px] md:ring-[1.25px]", children: props.children }) })
    }
  );
};
var FeaturesAlternatingLayout01 = () => {
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: "flex flex-col gap-12 overflow-hidden bg-primary py-16 sm:gap-16 md:gap-20 md:py-24 lg:gap-24", children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto w-full max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-brand-secondary md:text-md", children: "Features" }),
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-3 text-display-sm font-semibold text-primary md:text-display-md", children: "Beautiful analytics to grow smarter" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary md:mt-5 md:text-xl", children: "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups." })
    ] }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-container flex-col gap-12 px-4 sm:gap-16 md:gap-20 md:px-8 lg:gap-24", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-1 gap-10 md:gap-20 lg:grid-cols-2 lg:gap-24", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "max-w-xl flex-1 self-center", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            FeaturedIcon,
            {
              icon: icons.MessageChatCircle,
              size: "lg",
              color: "brand",
              theme: "light"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-5 text-display-xs font-semibold text-primary md:text-display-sm", children: "Share team inboxes" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary md:mt-4 md:text-lg", children: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop." }),
          /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "mt-8 flex flex-col gap-4 pl-2 md:gap-5 md:pl-4", children: [
            "Leverage automation to move fast",
            "Always give customers a human to chat to",
            "Automate customer support and close leads faster"
          ].map((feat) => /* @__PURE__ */ jsxRuntime.jsx(
            CheckItemText,
            {
              size: "md",
              iconStyle: "outlined",
              color: "primary",
              text: feat
            },
            feat
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative w-full flex-1 lg:h-128", children: /* @__PURE__ */ jsxRuntime.jsxs(AlternateImageMockup, { className: "lg:left-0", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp",
              className: "size-full object-contain lg:w-auto lg:max-w-none dark:hidden"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp",
              className: "size-full object-contain not-dark:hidden lg:w-auto lg:max-w-none"
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-1 gap-10 md:gap-20 lg:grid-cols-2 lg:gap-24", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "max-w-xl flex-1 self-center lg:order-last", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            FeaturedIcon,
            {
              icon: icons.ZapFast,
              size: "lg",
              color: "brand",
              theme: "light"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-5 text-display-xs font-semibold text-primary md:text-display-sm", children: "Deliver instant answers" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary md:mt-4 md:text-lg", children: "An all-in-one customer service platform that helps you balance everything your customers need to be happy." }),
          /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "mt-8 flex flex-col gap-4 pl-2 md:gap-5 md:pl-4", children: [
            "Keep your customers in the loop with live chat",
            "Embed help articles right on your website",
            "Customers never have to leave the page to find an answer"
          ].map((feat) => /* @__PURE__ */ jsxRuntime.jsx(
            CheckItemText,
            {
              size: "md",
              iconStyle: "outlined",
              color: "primary",
              text: feat
            },
            feat
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative w-full flex-1 lg:h-128", children: /* @__PURE__ */ jsxRuntime.jsxs(AlternateImageMockup, { className: "lg:right-0", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp",
              className: "size-full object-contain lg:w-auto lg:max-w-none dark:hidden"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp",
              className: "size-full object-contain not-dark:hidden lg:w-auto lg:max-w-none"
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-1 gap-10 md:gap-20 lg:grid-cols-2 lg:gap-24", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "max-w-xl flex-1 self-center", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            FeaturedIcon,
            {
              icon: icons.ChartBreakoutSquare,
              size: "lg",
              color: "brand",
              theme: "light"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-5 text-display-xs font-semibold text-primary md:text-display-sm", children: "Manage your team with reports" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-2 text-md text-tertiary md:mt-4 md:text-lg", children: "Measure what matters with Untitled's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks." }),
          /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "mt-8 flex flex-col gap-4 pl-2 md:gap-5 md:pl-4", children: [
            "Filter, export, and drilldown on the data quickly",
            "Save, schedule, and automate reports to your inbox",
            "Connect the tools you already use with 100+ integrations"
          ].map((feat) => /* @__PURE__ */ jsxRuntime.jsx(
            CheckItemText,
            {
              size: "md",
              iconStyle: "outlined",
              color: "primary",
              text: feat
            },
            feat
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative w-full flex-1 lg:h-128", children: /* @__PURE__ */ jsxRuntime.jsxs(AlternateImageMockup, { className: "lg:left-0", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp",
              className: "size-full object-contain lg:w-auto lg:max-w-none dark:hidden"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "img",
            {
              alt: "Dashboard mockup showing application interface",
              src: "https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp",
              className: "size-full object-contain not-dark:hidden lg:w-auto lg:max-w-none"
            }
          )
        ] }) })
      ] })
    ] })
  ] });
};
var footerNavList = [
  {
    label: "Product",
    items: [
      {
        label: "Overview",
        href: "#"
      },
      {
        label: "Features",
        href: "#"
      },
      {
        label: "Solutions",
        href: "#",
        badge: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "ml-1 rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-medium text-white ring-1 ring-white/30 ring-inset", children: "New" })
      },
      {
        label: "Tutorials",
        href: "#"
      },
      {
        label: "Pricing",
        href: "#"
      },
      {
        label: "Releases",
        href: "#"
      }
    ]
  },
  {
    label: "Company",
    items: [
      {
        label: "About us",
        href: "#"
      },
      {
        label: "Careers",
        href: "#"
      },
      {
        label: "Press",
        href: "#"
      },
      {
        label: "News",
        href: "#"
      },
      {
        label: "Media kit",
        href: "#"
      },
      {
        label: "Contact",
        href: "#"
      }
    ]
  },
  {
    label: "Resources",
    items: [
      {
        label: "Blog",
        href: "#"
      },
      {
        label: "Newsletter",
        href: "#"
      },
      {
        label: "Events",
        href: "#"
      },
      {
        label: "Help centre",
        href: "#"
      },
      {
        label: "Tutorials",
        href: "#"
      },
      {
        label: "Support",
        href: "#"
      }
    ]
  },
  {
    label: "Use cases",
    items: [
      {
        label: "Startups",
        href: "#"
      },
      {
        label: "Enterprise",
        href: "#"
      },
      {
        label: "Government",
        href: "#"
      },
      {
        label: "SaaS centre",
        href: "#"
      },
      {
        label: "Marketplaces",
        href: "#"
      },
      {
        label: "Ecommerce",
        href: "#"
      }
    ]
  },
  {
    label: "Social",
    items: [
      {
        label: "X",
        href: "#"
      },
      {
        label: "LinkedIn",
        href: "#"
      },
      {
        label: "Facebook",
        href: "#"
      },
      {
        label: "GitHub",
        href: "#"
      },
      {
        label: "AngelList",
        href: "#"
      },
      {
        label: "Dribbble",
        href: "#"
      }
    ]
  },
  {
    label: "Legal",
    items: [
      {
        label: "Terms",
        href: "#"
      },
      {
        label: "Privacy",
        href: "#"
      },
      {
        label: "Cookies",
        href: "#"
      },
      {
        label: "Licenses",
        href: "#"
      },
      {
        label: "Settings",
        href: "#"
      },
      {
        label: "Contact",
        href: "#"
      }
    ]
  }
];
var FooterLarge01Brand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("footer", { className: "bg-brand-section py-12 md:pt-16", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsx("nav", { children: /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6", children: footerNavList.map((category) => /* @__PURE__ */ jsxRuntime.jsxs("li", { children: [
      /* @__PURE__ */ jsxRuntime.jsx("h4", { className: "text-sm font-semibold text-quaternary_on-brand", children: category.label }),
      /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "mt-4 flex flex-col gap-3", children: category.items.map((item) => /* @__PURE__ */ jsxRuntime.jsx("li", { className: "flex", children: /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          className: "max-h-5 gap-1 text-footer-button-fg hover:text-footer-button-fg_hover",
          color: "link-color",
          size: "md",
          href: item.href,
          iconTrailing: item.badge,
          children: item.label
        }
      ) }, item.label)) })
    ] }, category.label)) }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-12 flex flex-col justify-between gap-6 border-t border-brand_alt pt-8 md:mt-16 md:flex-row md:items-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(UntitledLogo, { className: "dark-mode" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-quaternary_on-brand", children: "\xA9 2077 Untitled UI. All rights reserved." })
    ] })
  ] }) });
};
var NavMenuItemLink = ({
  href,
  icon: Icon,
  iconClassName,
  title,
  badge,
  subtitle,
  className,
  textContainerClassName,
  actionsContent
}) => /* @__PURE__ */ jsxRuntime.jsxs(
  "a",
  {
    href,
    className: cx(
      "inline-flex w-full gap-3 px-4 py-3 outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus-visible:outline-2 sm:max-w-80 sm:p-3 md:rounded-lg",
      className
    ),
    children: [
      React3.isValidElement(Icon) && Icon,
      isReactComponent(Icon) && /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: cx("size-5 shrink-0 text-fg-brand-primary", iconClassName) }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("flex flex-col gap-1", textContainerClassName), children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex max-h-5 items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-primary", children: title }),
            badge
          ] }),
          subtitle && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "line-clamp-2 text-sm text-tertiary", children: subtitle })
        ] }),
        actionsContent
      ] })
    ]
  }
);
var FeatureCardVertical = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("a", { href: props.href, className: "flex w-full flex-col gap-4 rounded-lg p-3 outline-focus-ring transition hover:bg-primary_hover focus-visible:outline-2", children: [
    /* @__PURE__ */ jsxRuntime.jsx("img", { alt: props.title, src: props.imgSrc, className: "h-50 shrink-0 rounded-md object-cover sm:h-40" }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h4", { className: "line-clamp-1 overflow-hidden text-sm font-semibold text-ellipsis text-primary", children: props.title }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "line-clamp-2 text-sm text-wrap text-ellipsis text-tertiary", children: props.description })
      ] }),
      props.actionsContent
    ] })
  ] });
};
var items = [
  {
    title: "Blog",
    subtitle: "The latest industry new and guides curated by our expert team.",
    href: "/",
    Icon: icons.BookClosed
  },
  {
    title: "Customer stories",
    subtitle: "Learn how our customers are using Untitled UI to 10x their growth.",
    href: "/",
    Icon: icons.Stars02
  },
  {
    title: "Video tutorials",
    subtitle: "Get up and running on our newest features and in-depth guides.",
    href: "/",
    Icon: icons.PlayCircle
  },
  {
    title: "Documentation",
    subtitle: "In-depth articles on our tools and technologies to empower teams.",
    href: "/",
    Icon: icons.FileCode01
  }
];
var DropdownMenuFeatureCard = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "px-3 pb-2 md:max-w-160 md:p-0", children: /* @__PURE__ */ jsxRuntime.jsxs("nav", { className: "flex flex-col overflow-hidden rounded-xl bg-primary shadow-xs ring-1 ring-secondary_alt md:w-max md:flex-row md:rounded-2xl md:shadow-lg", children: [
    /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "flex flex-1 flex-col gap-0.5 pt-2 pb-3 md:p-2", children: items.map(({ title, subtitle, href, Icon }) => /* @__PURE__ */ jsxRuntime.jsx("li", { children: /* @__PURE__ */ jsxRuntime.jsx(
      NavMenuItemLink,
      {
        icon: Icon,
        title,
        subtitle,
        href
      }
    ) }, title + href)) }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "bg-secondary px-1 pt-2 pb-3 md:max-w-76 md:px-2", children: /* @__PURE__ */ jsxRuntime.jsx(
      FeatureCardVertical,
      {
        href: "#",
        imgSrc: "https://www.untitledui.com/marketing/smiling-girl.webp",
        title: "We've just released an update!",
        description: "Check out the all new dashboard view. Pages now load up to 3x faster.",
        actionsContent: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "inline-flex gap-3", children: [
          /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "link-gray", size: "sm", children: "Dismiss" }),
          /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "link-color", size: "sm", children: "Changelog" })
        ] })
      }
    ) })
  ] }) });
};
var HeaderCenteredBrand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-brand-section py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-secondary_on-brand md:text-md", children: "About us" }),
    /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "mt-3 text-display-md font-semibold text-primary_on-brand md:text-display-lg", children: "About the company" }),
    /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary_on-brand md:mt-6 md:text-xl", children: "Learn more about the company and the world-class team behind Untitled." })
  ] }) }) });
};
var MetricsCardGrayLight = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-8 rounded-2xl bg-secondary px-6 py-10 md:gap-16 md:rounded-none md:bg-transparent md:p-0", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex w-full flex-col self-center text-center md:max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-display-sm font-semibold text-primary md:text-display-md", children: "Great products, faster than ever" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary md:mt-5 md:text-xl", children: "Everything you need to build modern UI and great products." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("dl", { className: "flex flex-col gap-8 rounded-2xl bg-secondary md:flex-row md:p-16", children: [
      {
        title: "400+",
        subtitle: "Projects completed"
      },
      {
        title: "600%",
        subtitle: "Return on investment"
      },
      {
        title: "10k",
        subtitle: "Global downloads"
      }
    ].map((item, index) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-1 flex-col-reverse gap-3 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("dt", { className: "text-lg font-semibold text-primary", children: item.subtitle }),
      /* @__PURE__ */ jsxRuntime.jsx("dd", { className: "text-display-lg font-semibold text-brand-tertiary_alt md:text-display-xl", children: item.title })
    ] }, index)) })
  ] }) }) });
};
var Form = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(reactAriaComponents.Form, { ...props });
};
Form.displayName = "Form";
var IPhoneMockup = ({ image, imageDark, theme, className, ...svgProps }) => {
  const id = React3.useId();
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "svg",
    {
      width: "314",
      viewBox: "0 0 314 640",
      fill: "none",
      preserveAspectRatio: "xMidYMin slice",
      ...svgProps,
      className: cx("h-auto", theme === void 0 ? "text-black dark:text-white" : theme === "light" ? "text-black" : "text-white", className),
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntime.jsxs("pattern", { id: `screen-${id}`, patternContentUnits: "objectBoundingBox", width: "1", height: "1", children: [
            /* @__PURE__ */ jsxRuntime.jsx("use", { xlinkHref: `#screen-image-${id}`, className: cx(imageDark && "dark:hidden"), transform: "scale(0.00133333 0.000615764)" }),
            imageDark && /* @__PURE__ */ jsxRuntime.jsx("use", { xlinkHref: `#screen-image-dark-${id}`, className: "not-dark:hidden", transform: "scale(0.00133333 0.000615764)" }),
            " "
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: "status-bar-box", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "281.69", height: "609.953", fill: "white", transform: "translate(15.7744 14.2725)" }) }),
          /* @__PURE__ */ jsxRuntime.jsx("image", { id: `screen-image-${id}`, width: "750", height: "1624", xlinkHref: image, className: cx(imageDark && "dark:hidden") }),
          imageDark && /* @__PURE__ */ jsxRuntime.jsx("image", { id: `screen-image-dark-${id}`, width: "750", height: "1624", xlinkHref: imageDark, className: "not-dark:hidden" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("g", { clipPath: "url(#status-bar-box)", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              width: "281.69",
              height: "609.953",
              transform: "translate(15.7744 14.2725)",
              className: cx(theme === void 0 ? "fill-white dark:fill-black" : theme === "light" ? "fill-white" : "fill-black")
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "281.69", height: "609.953", transform: "translate(15.7744 38.3096)", fill: `url(#screen-${id})` }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              opacity: "0.35",
              d: "M268.545 29.2961C268.545 28.3972 269.273 27.6686 270.172 27.6686H282.692C283.591 27.6686 284.319 28.3972 284.319 29.2961V33.8031C284.319 34.702 283.591 35.4307 282.692 35.4307H270.172C269.273 35.4307 268.545 34.702 268.545 33.8031V29.2961Z",
              strokeWidth: "0.751174",
              stroke: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              opacity: "0.4",
              d: "M285.446 30.0479V33.0525C286.05 32.7981 286.443 32.2061 286.443 31.5502C286.443 30.8943 286.05 30.3023 285.446 30.0479Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M269.671 29.7975C269.671 29.2443 270.12 28.7959 270.673 28.7959H282.191C282.744 28.7959 283.193 29.2443 283.193 29.7975V33.3029C283.193 33.8561 282.744 34.3045 282.191 34.3045H270.673C270.12 34.3045 269.671 33.8561 269.671 33.3029V29.7975Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M258.651 29.0017C260.316 29.0018 261.917 29.6413 263.123 30.7882C263.214 30.8768 263.359 30.8757 263.449 30.7857L264.317 29.9094C264.362 29.8637 264.388 29.802 264.387 29.7377C264.387 29.6734 264.361 29.6119 264.315 29.5668C261.149 26.5324 256.154 26.5324 252.987 29.5668C252.941 29.6119 252.915 29.6733 252.915 29.7376C252.915 29.8019 252.94 29.8637 252.985 29.9094L253.854 30.7857C253.943 30.8758 254.088 30.8769 254.179 30.7882C255.386 29.6413 256.987 29.0017 258.651 29.0017ZM258.651 31.8527C259.566 31.8527 260.448 32.1926 261.126 32.8065C261.218 32.8936 261.362 32.8917 261.451 32.8022L262.319 31.9258C262.364 31.8799 262.39 31.8175 262.389 31.7527C262.388 31.6879 262.362 31.6261 262.315 31.5811C260.251 29.6608 257.054 29.6608 254.989 31.5811C254.943 31.6261 254.916 31.688 254.916 31.7528C254.915 31.8176 254.94 31.8799 254.986 31.9258L255.853 32.8022C255.943 32.8917 256.087 32.8936 256.179 32.8065C256.856 32.193 257.738 31.8531 258.651 31.8527ZM260.389 33.7709C260.39 33.8359 260.365 33.8985 260.318 33.9441L258.818 35.4582C258.774 35.5027 258.714 35.5277 258.652 35.5277C258.589 35.5277 258.529 35.5027 258.485 35.4582L256.984 33.9441C256.938 33.8985 256.913 33.8358 256.914 33.7709C256.915 33.7059 256.943 33.6443 256.992 33.6008C257.95 32.7903 259.353 32.7903 260.311 33.6008C260.36 33.6444 260.388 33.7059 260.389 33.7709Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M248.388 27.5439H247.637C247.222 27.5439 246.886 27.8803 246.886 28.2951V34.8053C246.886 35.2202 247.222 35.5565 247.637 35.5565H248.388C248.803 35.5565 249.139 35.2202 249.139 34.8053V28.2951C249.139 27.8803 248.803 27.5439 248.388 27.5439ZM244.131 29.2964H244.883C245.297 29.2964 245.634 29.6328 245.634 30.0476V34.805C245.634 35.2199 245.297 35.5562 244.883 35.5562H244.131C243.717 35.5562 243.38 35.2199 243.38 34.805V30.0476C243.38 29.6328 243.717 29.2964 244.131 29.2964ZM241.377 31.0497H240.626C240.211 31.0497 239.874 31.386 239.874 31.8008V34.8055C239.874 35.2204 240.211 35.5567 240.626 35.5567H241.377C241.792 35.5567 242.128 35.2204 242.128 34.8055V31.8008C242.128 31.386 241.792 31.0497 241.377 31.0497ZM237.871 32.552H237.12C236.705 32.552 236.369 32.8883 236.369 33.3032V34.8055C236.369 35.2204 236.705 35.5567 237.12 35.5567H237.871C238.286 35.5567 238.623 35.2204 238.623 34.8055V33.3032C238.623 32.8883 238.286 32.552 237.871 32.552Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M43.8087 35.4986C45.8279 35.4986 47.0273 33.9196 47.0273 31.2457C47.0273 30.2389 46.8347 29.3917 46.4661 28.7369C45.9324 27.7191 45.0136 27.1689 43.8528 27.1689C42.1252 27.1689 40.9038 28.3298 40.9038 29.9583C40.9038 31.4878 42.0042 32.5992 43.5171 32.5992C44.4469 32.5992 45.2007 32.1645 45.5748 31.4108H45.5913C45.5913 31.4108 45.6133 31.4108 45.6188 31.4108C45.6298 31.4108 45.6683 31.4108 45.6683 31.4108C45.6683 33.2264 44.9806 34.3102 43.8197 34.3102C43.1375 34.3102 42.6094 33.9361 42.4278 33.3364H41.0138C41.2504 34.6403 42.3563 35.4986 43.8087 35.4986ZM43.8583 31.4713C42.945 31.4713 42.2958 30.8221 42.2958 29.9143C42.2958 29.0285 42.978 28.3518 43.8638 28.3518C44.7495 28.3518 45.4318 29.0395 45.4318 29.9363C45.4318 30.8221 44.766 31.4713 43.8583 31.4713Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M49.3492 35.4216C49.8719 35.4216 50.2295 35.0475 50.2295 34.5523C50.2295 34.0516 49.8719 33.683 49.3492 33.683C48.8321 33.683 48.4689 34.0516 48.4689 34.5523C48.4689 35.0475 48.8321 35.4216 49.3492 35.4216ZM49.3492 31.2953C49.8719 31.2953 50.2295 30.9266 50.2295 30.4315C50.2295 29.9308 49.8719 29.5622 49.3492 29.5622C48.8321 29.5622 48.4689 29.9308 48.4689 30.4315C48.4689 30.9266 48.8321 31.2953 49.3492 31.2953Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              d: "M55.3794 35.306H56.7383V33.8261H57.8112V32.6267H56.7383V27.367H54.7357C53.3327 29.4797 52.2159 31.2457 51.5006 32.5607V33.8261H55.3794V35.306ZM52.8156 32.5772C53.7399 30.9487 54.5651 29.6447 55.3244 28.5224H55.4014V32.6597H52.8156V32.5772Z",
              fill: "currentColor"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M60.8373 35.306H62.2568V27.367H60.8428L58.7687 28.8195V30.1839L60.7438 28.7975H60.8373V35.306Z", fill: "currentColor" }),
          /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "106.667", y: "614.46", width: "100.657", height: "3.75587", rx: "1.87793", fill: "currentColor" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M311.294 163.718H312.406C313.02 163.718 313.517 164.218 313.517 164.834V237.763C313.517 238.379 313.02 238.879 312.406 238.879H311.294V163.718Z",
            fill: "#303030"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M2.22266 254.506L1.11089 254.506C0.496874 254.506 -0.000880198 254.006 -0.000880144 253.39L-0.000876321 209.484C-0.000876268 208.867 0.496878 208.367 1.11089 208.367L2.22266 208.367L2.22266 254.506Z",
            fill: "#303030"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M2.22266 193.484L1.11089 193.484C0.496874 193.484 -0.000880198 192.985 -0.000880144 192.368L-0.000876321 148.462C-0.000876268 147.846 0.496878 147.346 1.11089 147.346L2.22266 147.346L2.22266 193.484Z",
            fill: "#333333"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M2.22266 125.021L1.11089 125.021C0.496878 125.021 -0.000877337 124.521 -0.000877283 123.904L-0.000875404 102.323C-0.00087535 101.707 0.496879 101.207 1.11089 101.207L2.22266 101.207L2.22266 125.021Z",
            fill: "#333333"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M4.58058 33.4236C2.22266 40.7098 2.22266 49.713 2.22266 67.7195V570.778C2.22266 588.785 2.22266 597.788 4.58058 605.074C9.3461 619.8 20.8451 631.345 35.5118 636.13C42.7688 638.498 51.7358 638.498 69.6698 638.498H243.846C261.78 638.498 270.747 638.498 278.004 636.13C292.671 631.345 304.17 619.8 308.936 605.074C311.294 597.788 311.294 588.785 311.294 570.778V67.7194C311.294 49.713 311.294 40.7098 308.936 33.4236C304.17 18.6976 292.671 7.15221 278.004 2.36745C270.747 0 261.78 0 243.846 0H69.6698C51.7358 0 42.7688 0 35.5118 2.36745C20.8451 7.15221 9.3461 18.6976 4.58058 33.4236ZM80.7881 18.2322V21.5809L80.841 21.5793L80.7878 21.953C80.7878 30.7894 87.9223 37.9526 96.7231 37.9526H216.794C225.595 37.9526 232.729 30.7894 232.729 21.953L232.676 21.5793L232.729 21.5809V18.2322C232.729 15.9717 234.554 14.1392 236.805 14.1392L246.352 14.1392C261.276 14.1392 268.738 14.1392 274.69 16.3971C284.044 19.9461 291.428 27.36 294.963 36.7521C297.212 42.7274 297.212 50.2197 297.212 65.2041V573.294C297.212 588.278 297.212 595.77 294.963 601.746C291.428 611.138 284.044 618.552 274.69 622.101C268.738 624.358 261.276 624.358 246.352 624.358H67.165C52.2408 624.358 44.7787 624.358 38.8273 622.101C29.473 618.552 22.0889 611.138 18.5542 601.746C16.3054 595.77 16.3054 588.278 16.3054 573.294V65.2041C16.3054 50.2197 16.3054 42.7274 18.5542 36.7521C22.0889 27.36 29.473 19.9461 38.8273 16.3971C44.7787 14.1392 52.2408 14.1392 67.165 14.1392L76.7116 14.1392C78.963 14.1392 80.7881 15.9717 80.7881 18.2322Z",
            fill: "#333333"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M244.144 1.48831H69.3739C51.6581 1.48831 42.9759 1.49749 35.9704 3.78291C21.7549 8.42045 10.6098 19.6106 5.99091 33.8835C3.71468 40.9173 3.70553 49.6344 3.70553 67.4217V571.076C3.70553 588.863 3.71468 597.58 5.99091 604.614C10.6098 618.887 21.7549 630.077 35.9704 634.715C42.9759 637 51.6581 637.009 69.3739 637.009H244.144C261.859 637.009 270.541 637 277.547 634.715C291.762 630.077 302.908 618.887 307.527 604.614C309.803 597.58 309.812 588.863 309.812 571.076V67.4217C309.812 49.6344 309.803 40.9173 307.527 33.8835C302.908 19.6106 291.762 8.42045 277.547 3.78291C270.541 1.49749 261.859 1.48831 244.144 1.48831ZM5.28601 33.6535C2.96436 40.8276 2.96436 49.6923 2.96436 67.4217V571.076C2.96436 588.805 2.96436 597.67 5.28601 604.844C9.97821 619.344 21.3003 630.711 35.7414 635.422C42.8867 637.753 51.7158 637.753 69.3739 637.753H244.144C261.802 637.753 270.631 637.753 277.776 635.422C292.217 630.711 303.539 619.344 308.231 604.844C310.553 597.67 310.553 588.805 310.553 571.076V67.4217C310.553 49.6923 310.553 40.8276 308.231 33.6535C303.539 19.1541 292.217 7.78631 277.776 3.07517C270.631 0.744141 261.802 0.744141 244.144 0.744141H69.3739C51.7158 0.744141 42.8867 0.744141 35.7414 3.07517C21.3003 7.78631 9.97821 19.1541 5.28601 33.6535Z",
            fill: "#303030"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M8.10672 34.5732C5.93018 41.299 5.93018 49.6096 5.93018 66.231V572.266C5.93018 588.888 5.93018 597.198 8.10672 603.924C12.5057 617.517 23.1201 628.174 36.6586 632.591C43.3574 634.777 51.6346 634.777 68.1891 634.777H245.33C261.885 634.777 270.162 634.777 276.861 632.591C290.399 628.174 301.014 617.517 305.413 603.924C307.589 597.198 307.589 588.888 307.589 572.266V66.231C307.589 49.6096 307.589 41.299 305.413 34.5732C301.014 20.98 290.399 10.3227 276.861 5.90604C270.162 3.7207 261.885 3.7207 245.33 3.7207H68.1891C51.6346 3.7207 43.3574 3.7207 36.6586 5.90604C23.1201 10.3227 12.5057 20.98 8.10672 34.5732ZM80.7888 18.232V21.5808L80.8418 21.5791L80.7886 21.9528C80.7886 30.7892 87.9231 37.9525 96.7239 37.9525H216.795C225.596 37.9525 232.73 30.7892 232.73 21.9528L232.677 21.5791L232.73 21.5808V18.232C232.73 15.9716 234.555 14.1391 236.806 14.1391L246.353 14.1391C261.277 14.1391 268.739 14.1391 274.69 16.397C284.045 19.9459 291.429 27.3599 294.964 36.7519C297.212 42.7273 297.212 50.2195 297.212 65.204V573.293C297.212 588.278 297.212 595.77 294.964 601.745C291.429 611.137 284.045 618.551 274.69 622.1C268.739 624.358 261.277 624.358 246.353 624.358H67.1657C52.2415 624.358 44.7794 624.358 38.8281 622.1C29.4738 618.551 22.0897 611.137 18.555 601.745C16.3062 595.77 16.3062 588.278 16.3062 573.293V65.204C16.3062 50.2195 16.3062 42.7273 18.555 36.7519C22.0897 27.3599 29.4738 19.9459 38.8281 16.397C44.7794 14.1391 52.2415 14.1391 67.1658 14.1391L76.7124 14.1391C78.9638 14.1391 80.7888 15.9716 80.7888 18.232Z",
            fill: "#121515"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "245.33", width: "4.44705", height: "3.72085", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "307.588", y: "63.999", width: "3.70594", height: "4.46502", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "2.22363", y: "63.999", width: "3.70589", height: "4.46502", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "2.22363", y: "570.033", width: "3.70589", height: "4.465", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "307.588", y: "570.033", width: "3.70594", height: "4.465", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "63.7402", y: "634.777", width: "4.44707", height: "3.72084", fill: "#414141" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M188.259 29.7671C191.534 29.7671 194.188 27.1017 194.188 23.8137C194.188 20.5258 191.534 17.8604 188.259 17.8604C184.984 17.8604 182.33 20.5258 182.33 23.8137C182.33 27.1017 184.984 29.7671 188.259 29.7671Z",
            fill: "#262C2D"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M188.259 27.5345C190.305 27.5345 191.965 25.8686 191.965 23.8136C191.965 21.7587 190.305 20.0928 188.259 20.0928C186.212 20.0928 184.553 21.7587 184.553 23.8136C184.553 25.8686 186.212 27.5345 188.259 27.5345Z",
            fill: "#121515"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            opacity: "0.4",
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M188.26 23.0701C188.67 23.0701 189.002 22.7368 189.002 22.3256C189.002 21.9144 188.67 21.5811 188.26 21.5811C187.851 21.5811 187.519 21.9144 187.519 22.3256C187.519 22.7368 187.851 23.0701 188.26 23.0701Z",
            fill: "#636F73"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M138.601 23.8136C138.601 22.5806 139.6 21.5811 140.833 21.5811H172.686C173.919 21.5811 174.918 22.5806 174.918 23.8136C174.918 25.0465 173.919 26.0461 172.686 26.0461H140.833C139.6 26.0461 138.601 25.0465 138.601 23.8136Z",
            fill: "#262C2D"
          }
        )
      ]
    }
  );
};
var NewsletterIPhoneMockup01 = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "overflow-hidden bg-primary pt-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative mx-auto grid w-full max-w-container grid-cols-1 gap-16 px-4 md:px-8 lg:grid-cols-2 lg:items-center", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "z-20 flex flex-col items-start md:max-w-xl md:pr-18", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-display-sm font-semibold text-primary md:text-display-md lg:text-display-lg", children: "Be the first to know when we launch" }),
      /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "mt-4 text-lg text-tertiary md:mt-6 md:text-xl", children: [
        "We're still building. Subscribe for updates and 20% off when we launch. ",
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "max-md:hidden", children: "No spam, we promise!" })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs(
        Form,
        {
          onSubmit: (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget));
            console.log("Form data:", data);
          },
          className: "mt-8 flex w-full flex-col gap-4 md:mt-12 md:max-w-120 md:flex-row",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                isRequired: true,
                size: "lg",
                name: "email",
                type: "email",
                placeholder: "Enter your email",
                wrapperClassName: "py-0.5 md:max-w-[345px]",
                hint: /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
                  "We care about your data in our",
                  " ",
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "a",
                    {
                      href: "#",
                      className: "rounded-xs underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2",
                      children: "privacy policy"
                    }
                  ),
                  "."
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(Button, { type: "submit", size: "xl", children: "Subscribe" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative min-h-90 md:min-h-100 md:w-full", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "svg",
        {
          className: "absolute -bottom-24 left-1/2 -translate-x-1/2",
          width: "532",
          height: "416",
          viewBox: "0 0 532 416",
          fill: "none",
          children: /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M182.034 461.691C74.9901 428.768 1.32278 329.846 0.0121784 217.408C-1.15817 117.003 82.1936 43.2414 176.777 10.7273C260.07 -17.9056 346.327 12.9156 406.143 77.7959C484.913 163.236 571.343 274.645 512.702 375.097C449.003 484.212 302.448 498.727 182.034 461.691Z",
              fill: "currentColor",
              className: "text-bg-secondary"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        IPhoneMockup,
        {
          image: "https://www.untitledui.com/marketing/screen-mockups/dashboard-mobile-mockup-light-01.webp",
          imageDark: "https://www.untitledui.com/marketing/screen-mockups/dashboard-mobile-mockup-dark-01.webp",
          className: "absolute top-0 right-1/2 w-full max-w-71 translate-x-1/2 md:max-w-78.5 md:drop-shadow-iphone-mockup"
        }
      )
    ] })
  ] }) });
};
var BackgroundStripes = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute top-0 h-108 w-full overflow-hidden pt-[152px] md:pt-[94px] 2xl:h-128 2xl:pt-[136px]", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "-skew-y-[7deg] [--column-width:minmax(0,calc(1280px/var(--content-columns)))] [--content-columns:12] [--gutter-columns:4] [--stripe-height:34px] sm:[--stripe-height:48px] lg:[--stripe-height:72px]", children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute bottom-[var(--stripe-height)] h-110 w-full bg-utility-brand-50_alt" }),
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: "relative grid h-full",
        style: {
          gridTemplateRows: "repeat(3,var(--stripe-height))",
          gridTemplateColumns: "[viewport-start] 1fr [left-gutter-start] repeat(var(--gutter-columns),var(--column-width)) [left-gutter-end content-start] repeat(var(--content-columns),var(--column-width)) [content-end right-gutter-start] repeat(var(--gutter-columns),var(--column-width)) [right-gutter-end] 1fr [viewport-end]"
        },
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { style: { gridArea: "2 / left-gutter-start / auto / span 5" }, className: "bg-utility-brand-100_alt" }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { style: { gridArea: "3 / viewport-start / auto / span 4" }, className: "bg-utility-brand-400_alt" }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { style: { gridArea: "1 / span 7 / auto / viewport-end" }, className: "bg-utility-brand-400_alt" }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { style: { gridArea: "2 / span 8 / auto / right-gutter-end" }, className: "bg-utility-brand-200_alt" }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { style: { gridArea: "3 / span 3 / auto / viewport-end" }, className: "bg-utility-brand-100_alt" })
        ]
      }
    )
  ] }) });
};
var PricingAbstractAngles = () => {
  const [selectedPlan, setSelectedPlan] = React3.useState("monthly");
  const plans = [
    {
      title: "Basic plan",
      subtitle: selectedPlan === "monthly" ? "$10/mth" : "$9/m",
      description: "Billed annually.",
      features: [
        "Access to all basic features",
        "Basic reporting and analytics",
        "Up to 10 individual users",
        "20 GB individual data",
        "Basic chat and email support"
      ],
      icon: icons.Zap
    },
    {
      title: "Business plan",
      subtitle: selectedPlan === "monthly" ? "$20/mth" : "$15/m",
      description: "Billed annually.",
      badge: "Popular",
      features: [
        "200+ integrations",
        "Advanced reporting and analytics",
        "Up to 20 individual users",
        "40 GB individual data",
        "Priority chat and email support"
      ],
      icon: icons.LayersTwo01
    },
    {
      title: "Enterprise plan",
      subtitle: selectedPlan === "monthly" ? "$40/mth" : "$39/m",
      description: "Billed annually.",
      badge: "Popular",
      features: [
        "Advanced custom fields",
        "Audit log and data history",
        "Unlimited individual users",
        "Unlimited individual data",
        "Personalized + priority service"
      ],
      icon: icons.LayersThree01
    }
  ];
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: "bg-primary", children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "bg-utility-brand-50_alt pt-16 md:pt-24", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Badge,
        {
          size: "lg",
          type: "pill-color",
          color: "brand",
          className: "hidden bg-transparent md:flex",
          children: "Pricing plans"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Badge,
        {
          size: "md",
          type: "pill-color",
          color: "brand",
          className: "bg-transparent md:hidden",
          children: "Pricing plans"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-4 text-display-md font-semibold text-brand-primary md:text-display-lg", children: "Plans for all sizes" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-brand-secondary md:mt-6 md:text-xl", children: "Simple, transparent pricing that grows with you. Try any plan free for 30 days." }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-8 flex md:mt-12", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative z-10 inline-flex gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          Toggle,
          {
            id: "annual-pricing",
            size: "md",
            isSelected: selectedPlan === "annually",
            onChange: (value) => setSelectedPlan(value ? "annually" : "monthly")
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs(
          "label",
          {
            htmlFor: "annual-pricing",
            className: "text-md font-medium text-brand-primary select-none",
            children: [
              "Annual pricing",
              " ",
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-brand-secondary", children: "(save 20%)" })
            ]
          }
        )
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative py-16 md:py-24", children: [
      /* @__PURE__ */ jsxRuntime.jsx(BackgroundStripes, {}),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative mx-auto max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 xl:grid-cols-3", children: plans.map((plan) => /* @__PURE__ */ jsxRuntime.jsx(
        PricingTierCardIcon,
        {
          ...plan,
          iconTheme: "modern",
          iconColor: "gray"
        },
        plan.title
      )) }) })
    ] })
  ] });
};
var SocialProofCardBrand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-8 bg-brand-section px-6 py-12 md:rounded-2xl md:p-16", children: [
    /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-center text-md font-medium text-tertiary_on-brand md:text-xl", children: "Trusted by 4,000+ companies" }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap justify-center gap-x-8 gap-y-4 xl:gap-x-8", children: [
      /* @__PURE__ */ jsxRuntime.jsx("img", { alt: "Catalog Logo", src: "https://www.untitledui.com/logos/logotype/white/catalog.svg", className: "h-9 opacity-85 md:h-10" }),
      /* @__PURE__ */ jsxRuntime.jsx("img", { alt: "Pictelai Logo", src: "https://www.untitledui.com/logos/logotype/white/pictel-ai.svg", className: "h-9 opacity-85 md:h-10" }),
      /* @__PURE__ */ jsxRuntime.jsx("img", { alt: "Leapyear Logo", src: "https://www.untitledui.com/logos/logotype/white/leapyear.svg", className: "h-9 opacity-85 md:h-10" }),
      /* @__PURE__ */ jsxRuntime.jsx("img", { alt: "Peregrin Logo", src: "https://www.untitledui.com/logos/logotype/white/peregrin.svg", className: "h-9 opacity-85 md:h-10" }),
      /* @__PURE__ */ jsxRuntime.jsx("img", { alt: "Easytax Logo", src: "https://www.untitledui.com/logos/logotype/white/easy-tax.svg", className: "h-9 opacity-85 md:h-10" }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          alt: "Coreos Logo",
          src: "https://www.untitledui.com/logos/logotype/white/core-os.svg",
          className: "inline-flex h-9 opacity-85 md:hidden md:h-10"
        }
      )
    ] })
  ] }) }) });
};
var teamMembers = [
  {
    name: "Am\xE9lie Laurent",
    title: "Founder & CEO",
    summary: "Former co-founder of Opendoor. Early staff at Spotify and Clearbit.",
    avatarUrl: "https://www.untitledui.com/images/avatars/amelie-laurent?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Nikolas Gibbons",
    title: "Engineering Manager",
    summary: "Lead engineering teams at Figma, Pitch, and Protocol Labs.",
    avatarUrl: "https://www.untitledui.com/images/avatars/nikolas-gibbons?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Sienna Hewitt",
    title: "Product Manager",
    summary: "Former PM for Linear, Lambda School, and On Deck.",
    avatarUrl: "https://www.untitledui.com/images/avatars/sienna-hewitt?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Lily-Rose Chedjou",
    title: "Frontend Developer",
    summary: "Former frontend dev for Linear, Coinbase, and Postscript.",
    avatarUrl: "https://www.untitledui.com/images/avatars/lily-rose-chedjou?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Zahra Christensen",
    title: "Backend Developer",
    summary: "Lead backend dev at Clearbit. Former Clearbit and Loom.",
    avatarUrl: "https://www.untitledui.com/images/avatars/zahra-christensen?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Caitlyn King",
    title: "Product Designer",
    summary: "Founding design team at Figma. Former Pleo, Stripe, and Tile.",
    avatarUrl: "https://www.untitledui.com/images/avatars/caitlyn-king?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Zaid Schwartz",
    title: "UX Researcher",
    summary: "Lead user research for Slack. Contractor for Netflix and Udacity.",
    avatarUrl: "https://www.untitledui.com/images/avatars/zaid-schwartz?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  },
  {
    name: "Marco Kelly",
    title: "Customer Success",
    summary: "Lead CX at Wealthsimple. Former PagerDuty and Sqreen.",
    avatarUrl: "https://www.untitledui.com/images/avatars/marco-kelly?fm=webp&q=80",
    socials: [
      {
        icon: x_default,
        href: "https://x.com/"
      },
      {
        icon: linkedin_default,
        href: "https://www.linkedin.com/"
      },
      {
        icon: dribbble_default,
        href: "https://dribbble.com/"
      }
    ]
  }
];
var TeamSectionSimple01 = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto max-w-container px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-brand-secondary md:text-md", children: "We're hiring!" }),
      /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mt-3 text-display-sm font-semibold text-primary md:text-display-md", children: "Meet our team" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 text-lg text-tertiary md:mt-5 md:text-xl", children: "Our philosophy is simple\u2014hire a team of diverse, passionate people and foster a culture that empowers you to do your best work." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-12 md:mt-16", children: /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "grid w-full grid-cols-1 justify-items-center gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4", children: teamMembers.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(
      "li",
      {
        className: "flex flex-col items-center gap-4 md:gap-5",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            Avatar,
            {
              border: true,
              src: item.avatarUrl,
              alt: item.name,
              size: "2xl",
              className: "size-20 md:size-24"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "text-lg font-semibold text-primary", children: item.name }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-brand-secondary", children: item.title })
          ] })
        ]
      },
      item.title
    )) }) })
  ] }) });
};
var TestimonialCardBrand = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mx-auto max-w-container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntime.jsxs("figure", { className: "flex flex-col gap-6 rounded-2xl bg-brand-section px-6 py-10 text-center text-balance md:gap-8 md:px-8 md:py-12 lg:p-16", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold text-secondary_on-brand", children: "Financial Services" }),
      /* @__PURE__ */ jsxRuntime.jsx("blockquote", { className: "text-display-xs font-medium text-white sm:text-display-sm md:text-display-md", children: "Untitled has saved us thousands of hours of work. We're able to spin up projects and features faster." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("figcaption", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Avatar,
        {
          border: true,
          src: "https://www.untitledui.com/images/avatars/fleur-cook?fm=webp&q=80",
          alt: "Fleur Cook",
          size: "lg",
          className: "bg-primary"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md font-semibold text-primary_on-brand", children: "Fleur Cook" }),
        /* @__PURE__ */ jsxRuntime.jsx("cite", { className: "text-sm text-tertiary_on-brand not-italic", children: "Web Developer, Sisyphus" })
      ] })
    ] }) })
  ] }) }) });
};
var QRCodeFrameHandle = ({ className, ...props }) => /* @__PURE__ */ jsxRuntime.jsx("div", { ...props, className: cx("size-3 rounded-tl border-t-2 border-l-2 border-brand_alt", className) });
var GradientScan = ({ className, ...props }) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    ...props,
    className: cx("absolute bottom-0 h-1/2 w-full border-t border-brand bg-brand-solid/10", className),
    style: {
      maskImage: "radial-gradient(52.19% 100% at 50% 0%, #000 0%, rgba(0,0,0,0) 95.31%)",
      WebkitMaskImage: "radial-gradient(52.19% 100% at 50% 0%, #000 0%, rgba(0,0,0,0) 95.31%)",
      ...props.style
    }
  }
);
var styles11 = {
  md: { root: "p-2", qr: { width: 96, height: 96 } },
  lg: { root: "p-3", qr: { width: 128, height: 128 } }
};
var QRCode = ({ size = "md", value, options, className }) => {
  const ref = React3.useRef(null);
  const [qrCode, setQrCode] = React3.useState(null);
  React3.useEffect(() => {
    if (!ref.current) return;
    const qrCode2 = new QRCodeStyling__default.default({
      width: styles11[size].qr.width,
      height: styles11[size].qr.height,
      data: value,
      type: "svg",
      ...options
    });
    setQrCode(qrCode2);
    qrCode2.append(ref.current);
  }, [options, size, value]);
  React3.useEffect(() => {
    if (!qrCode) return;
    qrCode.update(options);
  }, [qrCode, value, options]);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("relative flex items-center justify-center", styles11[size].root, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { ref }),
    /* @__PURE__ */ jsxRuntime.jsx(QRCodeFrameHandle, { className: "absolute top-0 left-0" }),
    /* @__PURE__ */ jsxRuntime.jsx(QRCodeFrameHandle, { className: "absolute top-0 right-0 rotate-90" }),
    /* @__PURE__ */ jsxRuntime.jsx(QRCodeFrameHandle, { className: "absolute right-0 bottom-0 rotate-180" }),
    /* @__PURE__ */ jsxRuntime.jsx(QRCodeFrameHandle, { className: "absolute bottom-0 left-0 -rotate-90" })
  ] });
};
var SectionDivider = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { ...props, className: cx("mx-auto max-w-container px-4 md:px-8", props.className), children: /* @__PURE__ */ jsxRuntime.jsx("hr", { className: "h-px w-full border-none bg-border-secondary" }) });
};
var GridCheck = (props) => {
  const { size = "md", className } = props;
  const Pattern = sizes7[size];
  return /* @__PURE__ */ jsxRuntime.jsx(Pattern, { className });
};
var md = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "960", height: "960", viewBox: "0 0 960 960", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "mask0_4940_405685", style: { maskType: "alpha" }, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "960", height: "960", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "960", height: "960", fill: "url(#paint0_radial_4940_405685)" }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("g", { mask: "url(#mask0_4940_405685)", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("g", { clipPath: "url(#clip0_4940_405685)", children: [
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-3-inside-1_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 0H96V96H0V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 96V97H97V96H96ZM95 0V96H97V0H95ZM96 95H0V97H96V95Z", fill: "#D0D5DD", mask: "url(#path-3-inside-1_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-5-inside-2_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 0H192V96H96V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 96V97H193V96H192ZM191 0V96H193V0H191ZM192 95H96V97H192V95Z", fill: "#D0D5DD", mask: "url(#path-5-inside-2_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-7-inside-3_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 0H288V96H192V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 96V97H289V96H288ZM287 0V96H289V0H287ZM288 95H192V97H288V95Z", fill: "#D0D5DD", mask: "url(#path-7-inside-3_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-9-inside-4_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 0H384V96H288V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 96V97H385V96H384ZM383 0V96H385V0H383ZM384 95H288V97H384V95Z", fill: "#D0D5DD", mask: "url(#path-9-inside-4_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-11-inside-5_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 0H480V96H384V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 96V97H481V96H480ZM479 0V96H481V0H479ZM480 95H384V97H480V95Z", fill: "#D0D5DD", mask: "url(#path-11-inside-5_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-13-inside-6_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 0H576V96H480V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 96V97H577V96H576ZM575 0V96H577V0H575ZM576 95H480V97H576V95Z", fill: "#D0D5DD", mask: "url(#path-13-inside-6_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-15-inside-7_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 0H672V96H576V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 96V97H673V96H672ZM671 0V96H673V0H671ZM672 95H576V97H672V95Z", fill: "#D0D5DD", mask: "url(#path-15-inside-7_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-17-inside-8_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 0H768V96H672V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 96V97H769V96H768ZM767 0V96H769V0H767ZM768 95H672V97H768V95Z", fill: "#D0D5DD", mask: "url(#path-17-inside-8_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-19-inside-9_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 0H864V96H768V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 96V97H865V96H864ZM863 0V96H865V0H863ZM864 95H768V97H864V95Z", fill: "#D0D5DD", mask: "url(#path-19-inside-9_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-21-inside-10_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 0H960V96H864V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M960 96V97H961V96H960ZM959 0V96H961V0H959ZM960 95H864V97H960V95Z", fill: "#D0D5DD", mask: "url(#path-21-inside-10_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-23-inside-11_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 96H96V192H0V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 192V193H97V192H96ZM95 96V192H97V96H95ZM96 191H0V193H96V191Z", fill: "#D0D5DD", mask: "url(#path-23-inside-11_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-25-inside-12_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 96H192V192H96V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 192V193H193V192H192ZM191 96V192H193V96H191ZM192 191H96V193H192V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-25-inside-12_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-27-inside-13_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 96H288V192H192V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 96H288V192H192V96Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 192V193H289V192H288ZM287 96V192H289V96H287ZM288 191H192V193H288V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-27-inside-13_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-29-inside-14_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 96H384V192H288V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 192V193H385V192H384ZM383 96V192H385V96H383ZM384 191H288V193H384V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-29-inside-14_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-31-inside-15_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 96H480V192H384V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 192V193H481V192H480ZM479 96V192H481V96H479ZM480 191H384V193H480V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-31-inside-15_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-33-inside-16_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 96H576V192H480V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 192V193H577V192H576ZM575 96V192H577V96H575ZM576 191H480V193H576V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-33-inside-16_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-35-inside-17_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 96H672V192H576V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 192V193H673V192H672ZM671 96V192H673V96H671ZM672 191H576V193H672V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-35-inside-17_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-37-inside-18_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 96H768V192H672V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 192V193H769V192H768ZM767 96V192H769V96H767ZM768 191H672V193H768V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-37-inside-18_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-39-inside-19_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 96H864V192H768V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 96H864V192H768V96Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 192V193H865V192H864ZM863 96V192H865V96H863ZM864 191H768V193H864V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-39-inside-19_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-41-inside-20_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 96H960V192H864V96Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 192V193H961V192H960ZM959 96V192H961V96H959ZM960 191H864V193H960V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-41-inside-20_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-43-inside-21_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 192H96V288H0V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 192H96V288H0V192Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 288V289H97V288H96ZM95 192V288H97V192H95ZM96 287H0V289H96V287Z", fill: "#D0D5DD", mask: "url(#path-43-inside-21_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-45-inside-22_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 192H192V288H96V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 288V289H193V288H192ZM191 192V288H193V192H191ZM192 287H96V289H192V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-45-inside-22_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-47-inside-23_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 192H288V288H192V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 288V289H289V288H288ZM287 192V288H289V192H287ZM288 287H192V289H288V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-47-inside-23_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-49-inside-24_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 192H384V288H288V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 288V289H385V288H384ZM383 192V288H385V192H383ZM384 287H288V289H384V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-49-inside-24_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-51-inside-25_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 192H480V288H384V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 288V289H481V288H480ZM479 192V288H481V192H479ZM480 287H384V289H480V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-51-inside-25_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-53-inside-26_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 192H576V288H480V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 288V289H577V288H576ZM575 192V288H577V192H575ZM576 287H480V289H576V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-53-inside-26_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-55-inside-27_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 192H672V288H576V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 192H672V288H576V192Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 288V289H673V288H672ZM671 192V288H673V192H671ZM672 287H576V289H672V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-55-inside-27_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-57-inside-28_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 192H768V288H672V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 288V289H769V288H768ZM767 192V288H769V192H767ZM768 287H672V289H768V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-57-inside-28_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-59-inside-29_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 192H864V288H768V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 288V289H865V288H864ZM863 192V288H865V192H863ZM864 287H768V289H864V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-59-inside-29_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-61-inside-30_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 192H960V288H864V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 288V289H961V288H960ZM959 192V288H961V192H959ZM960 287H864V289H960V287Z",
            fill: "#D0D5DD",
            mask: "url(#path-61-inside-30_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-63-inside-31_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 288H96V384H0V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 384V385H97V384H96ZM95 288V384H97V288H95ZM96 383H0V385H96V383Z", fill: "#D0D5DD", mask: "url(#path-63-inside-31_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-65-inside-32_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 288H192V384H96V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 384V385H193V384H192ZM191 288V384H193V288H191ZM192 383H96V385H192V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-65-inside-32_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-67-inside-33_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 288H288V384H192V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 384V385H289V384H288ZM287 288V384H289V288H287ZM288 383H192V385H288V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-67-inside-33_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-69-inside-34_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 288H384V384H288V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 384V385H385V384H384ZM383 288V384H385V288H383ZM384 383H288V385H384V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-69-inside-34_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-71-inside-35_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 288H480V384H384V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 384V385H481V384H480ZM479 288V384H481V288H479ZM480 383H384V385H480V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-71-inside-35_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-73-inside-36_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 288H576V384H480V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 384V385H577V384H576ZM575 288V384H577V288H575ZM576 383H480V385H576V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-73-inside-36_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-75-inside-37_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 288H672V384H576V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 384V385H673V384H672ZM671 288V384H673V288H671ZM672 383H576V385H672V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-75-inside-37_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-77-inside-38_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 288H768V384H672V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 384V385H769V384H768ZM767 288V384H769V288H767ZM768 383H672V385H768V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-77-inside-38_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-79-inside-39_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 288H864V384H768V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 384V385H865V384H864ZM863 288V384H865V288H863ZM864 383H768V385H864V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-79-inside-39_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-81-inside-40_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 288H960V384H864V288Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 288H960V384H864V288Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 384V385H961V384H960ZM959 288V384H961V288H959ZM960 383H864V385H960V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-81-inside-40_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-83-inside-41_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 384H96V480H0V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 480V481H97V480H96ZM95 384V480H97V384H95ZM96 479H0V481H96V479Z", fill: "#D0D5DD", mask: "url(#path-83-inside-41_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-85-inside-42_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 384H192V480H96V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 480V481H193V480H192ZM191 384V480H193V384H191ZM192 479H96V481H192V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-85-inside-42_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-87-inside-43_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 384H288V480H192V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 480V481H289V480H288ZM287 384V480H289V384H287ZM288 479H192V481H288V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-87-inside-43_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-89-inside-44_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 384H384V480H288V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 384H384V480H288V384Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 480V481H385V480H384ZM383 384V480H385V384H383ZM384 479H288V481H384V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-89-inside-44_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-91-inside-45_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 384H480V480H384V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 480V481H481V480H480ZM479 384V480H481V384H479ZM480 479H384V481H480V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-91-inside-45_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-93-inside-46_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 384H576V480H480V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 480V481H577V480H576ZM575 384V480H577V384H575ZM576 479H480V481H576V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-93-inside-46_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-95-inside-47_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 384H672V480H576V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 480V481H673V480H672ZM671 384V480H673V384H671ZM672 479H576V481H672V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-95-inside-47_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-97-inside-48_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 384H768V480H672V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 480V481H769V480H768ZM767 384V480H769V384H767ZM768 479H672V481H768V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-97-inside-48_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-99-inside-49_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 384H864V480H768V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 480V481H865V480H864ZM863 384V480H865V384H863ZM864 479H768V481H864V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-99-inside-49_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-101-inside-50_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 384H960V480H864V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 480V481H961V480H960ZM959 384V480H961V384H959ZM960 479H864V481H960V479Z",
            fill: "#D0D5DD",
            mask: "url(#path-101-inside-50_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-103-inside-51_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 480H96V576H0V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 480H96V576H0V480Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 576V577H97V576H96ZM95 480V576H97V480H95ZM96 575H0V577H96V575Z", fill: "#D0D5DD", mask: "url(#path-103-inside-51_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-105-inside-52_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 480H192V576H96V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 576V577H193V576H192ZM191 480V576H193V480H191ZM192 575H96V577H192V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-105-inside-52_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-107-inside-53_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 480H288V576H192V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 576V577H289V576H288ZM287 480V576H289V480H287ZM288 575H192V577H288V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-107-inside-53_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-109-inside-54_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 480H384V576H288V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 576V577H385V576H384ZM383 480V576H385V480H383ZM384 575H288V577H384V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-109-inside-54_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-111-inside-55_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 480H480V576H384V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 576V577H481V576H480ZM479 480V576H481V480H479ZM480 575H384V577H480V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-111-inside-55_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-113-inside-56_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 480H576V576H480V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 576V577H577V576H576ZM575 480V576H577V480H575ZM576 575H480V577H576V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-113-inside-56_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-115-inside-57_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 480H672V576H576V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 480H672V576H576V480Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 576V577H673V576H672ZM671 480V576H673V480H671ZM672 575H576V577H672V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-115-inside-57_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-117-inside-58_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 480H768V576H672V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 576V577H769V576H768ZM767 480V576H769V480H767ZM768 575H672V577H768V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-117-inside-58_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-119-inside-59_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 480H864V576H768V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 576V577H865V576H864ZM863 480V576H865V480H863ZM864 575H768V577H864V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-119-inside-59_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-121-inside-60_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 480H960V576H864V480Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 576V577H961V576H960ZM959 480V576H961V480H959ZM960 575H864V577H960V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-121-inside-60_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-123-inside-61_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 576H96V672H0V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 672V673H97V672H96ZM95 576V672H97V576H95ZM96 671H0V673H96V671Z", fill: "#D0D5DD", mask: "url(#path-123-inside-61_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-125-inside-62_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 576H192V672H96V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 672V673H193V672H192ZM191 576V672H193V576H191ZM192 671H96V673H192V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-125-inside-62_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-127-inside-63_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 576H288V672H192V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 672V673H289V672H288ZM287 576V672H289V576H287ZM288 671H192V673H288V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-127-inside-63_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-129-inside-64_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 576H384V672H288V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 672V673H385V672H384ZM383 576V672H385V576H383ZM384 671H288V673H384V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-129-inside-64_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-131-inside-65_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 576H480V672H384V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 672V673H481V672H480ZM479 576V672H481V576H479ZM480 671H384V673H480V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-131-inside-65_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-133-inside-66_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 576H576V672H480V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 672V673H577V672H576ZM575 576V672H577V576H575ZM576 671H480V673H576V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-133-inside-66_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-135-inside-67_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 576H672V672H576V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 672V673H673V672H672ZM671 576V672H673V576H671ZM672 671H576V673H672V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-135-inside-67_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-137-inside-68_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 576H768V672H672V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 672V673H769V672H768ZM767 576V672H769V576H767ZM768 671H672V673H768V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-137-inside-68_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-139-inside-69_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 576H864V672H768V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 672V673H865V672H864ZM863 576V672H865V576H863ZM864 671H768V673H864V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-139-inside-69_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-141-inside-70_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 576H960V672H864V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 672V673H961V672H960ZM959 576V672H961V576H959ZM960 671H864V673H960V671Z",
            fill: "#D0D5DD",
            mask: "url(#path-141-inside-70_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-143-inside-71_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 672H96V768H0V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 768V769H97V768H96ZM95 672V768H97V672H95ZM96 767H0V769H96V767Z", fill: "#D0D5DD", mask: "url(#path-143-inside-71_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-145-inside-72_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 672H192V768H96V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 768V769H193V768H192ZM191 672V768H193V672H191ZM192 767H96V769H192V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-145-inside-72_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-147-inside-73_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 672H288V768H192V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 768V769H289V768H288ZM287 672V768H289V672H287ZM288 767H192V769H288V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-147-inside-73_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-149-inside-74_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 672H384V768H288V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 672H384V768H288V672Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 768V769H385V768H384ZM383 672V768H385V672H383ZM384 767H288V769H384V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-149-inside-74_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-151-inside-75_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 672H480V768H384V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 768V769H481V768H480ZM479 672V768H481V672H479ZM480 767H384V769H480V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-151-inside-75_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-153-inside-76_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 672H576V768H480V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 768V769H577V768H576ZM575 672V768H577V672H575ZM576 767H480V769H576V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-153-inside-76_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-155-inside-77_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 672H672V768H576V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 768V769H673V768H672ZM671 672V768H673V672H671ZM672 767H576V769H672V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-155-inside-77_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-157-inside-78_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 672H768V768H672V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 768V769H769V768H768ZM767 672V768H769V672H767ZM768 767H672V769H768V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-157-inside-78_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-159-inside-79_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 672H864V768H768V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 768V769H865V768H864ZM863 672V768H865V672H863ZM864 767H768V769H864V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-159-inside-79_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-161-inside-80_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 672H960V768H864V672Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 672H960V768H864V672Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 768V769H961V768H960ZM959 672V768H961V672H959ZM960 767H864V769H960V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-161-inside-80_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-163-inside-81_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 768H96V864H0V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 768H96V864H0V768Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 864V865H97V864H96ZM95 768V864H97V768H95ZM96 863H0V865H96V863Z", fill: "#D0D5DD", mask: "url(#path-163-inside-81_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-165-inside-82_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 768H192V864H96V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 864V865H193V864H192ZM191 768V864H193V768H191ZM192 863H96V865H192V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-165-inside-82_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-167-inside-83_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 768H288V864H192V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 864V865H289V864H288ZM287 768V864H289V768H287ZM288 863H192V865H288V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-167-inside-83_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-169-inside-84_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 768H384V864H288V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 864V865H385V864H384ZM383 768V864H385V768H383ZM384 863H288V865H384V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-169-inside-84_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-171-inside-85_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 768H480V864H384V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 864V865H481V864H480ZM479 768V864H481V768H479ZM480 863H384V865H480V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-171-inside-85_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-173-inside-86_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 768H576V864H480V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 864V865H577V864H576ZM575 768V864H577V768H575ZM576 863H480V865H576V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-173-inside-86_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-175-inside-87_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 768H672V864H576V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 768H672V864H576V768Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 864V865H673V864H672ZM671 768V864H673V768H671ZM672 863H576V865H672V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-175-inside-87_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-177-inside-88_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 768H768V864H672V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 864V865H769V864H768ZM767 768V864H769V768H767ZM768 863H672V865H768V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-177-inside-88_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-179-inside-89_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 768H864V864H768V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 864V865H865V864H864ZM863 768V864H865V768H863ZM864 863H768V865H864V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-179-inside-89_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-181-inside-90_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 768H960V864H864V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 864V865H961V864H960ZM959 768V864H961V768H959ZM960 863H864V865H960V863Z",
            fill: "#D0D5DD",
            mask: "url(#path-181-inside-90_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-183-inside-91_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 864H96V960H0V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 960V961H97V960H96ZM95 864V960H97V864H95ZM96 959H0V961H96V959Z", fill: "#D0D5DD", mask: "url(#path-183-inside-91_4940_405685)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-185-inside-92_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M96 864H192V960H96V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 960V961H193V960H192ZM191 864V960H193V864H191ZM192 959H96V961H192V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-185-inside-92_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-187-inside-93_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 864H288V960H192V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M288 960V961H289V960H288ZM287 864V960H289V864H287ZM288 959H192V961H288V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-187-inside-93_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-189-inside-94_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M288 864H384V960H288V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 960V961H385V960H384ZM383 864V960H385V864H383ZM384 959H288V961H384V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-189-inside-94_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-191-inside-95_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 864H480V960H384V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M480 960V961H481V960H480ZM479 864V960H481V864H479ZM480 959H384V961H480V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-191-inside-95_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-193-inside-96_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M480 864H576V960H480V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 960V961H577V960H576ZM575 864V960H577V864H575ZM576 959H480V961H576V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-193-inside-96_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-195-inside-97_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 864H672V960H576V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M672 960V961H673V960H672ZM671 864V960H673V864H671ZM672 959H576V961H672V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-195-inside-97_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-197-inside-98_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M672 864H768V960H672V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 960V961H769V960H768ZM767 864V960H769V864H767ZM768 959H672V961H768V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-197-inside-98_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-199-inside-99_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 864H864V960H768V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M864 960V961H865V960H864ZM863 864V960H865V864H863ZM864 959H768V961H864V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-199-inside-99_4940_405685)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-201-inside-100_4940_405685", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M864 864H960V960H864V864Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 960V961H961V960H960ZM959 864V960H961V864H959ZM960 959H864V961H960V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-201-inside-100_4940_405685)"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "0.5", y: "0.5", width: "959", height: "959", stroke: "#D0D5DD" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
      /* @__PURE__ */ jsxRuntime.jsxs(
        "radialGradient",
        {
          id: "paint0_radial_4940_405685",
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(480 -0.000114441) rotate(90) scale(960 501.059)",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", {}),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.953125", stopOpacity: "0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: "clip0_4940_405685", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "960", height: "960", fill: "white" }) })
    ] })
  ] });
};
var sm = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "960", height: "960", viewBox: "0 0 960 960", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "mask0_4940_405682", style: { maskType: "alpha" }, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "960", height: "960", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "960", height: "960", fill: "url(#paint0_radial_4940_405682)" }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("g", { mask: "url(#mask0_4940_405682)", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("g", { clipPath: "url(#clip0_4940_405682)", children: [
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-3-inside-1_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 0H64V64H0V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 64V65H65V64H64ZM63 0V64H65V0H63ZM64 63H0V65H64V63Z", fill: "#D0D5DD", mask: "url(#path-3-inside-1_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-5-inside-2_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 0H128V64H64V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 64V65H129V64H128ZM127 0V64H129V0H127ZM128 63H64V65H128V63Z", fill: "#D0D5DD", mask: "url(#path-5-inside-2_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-7-inside-3_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 0H192V64H128V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 64V65H193V64H192ZM191 0V64H193V0H191ZM192 63H128V65H192V63Z", fill: "#D0D5DD", mask: "url(#path-7-inside-3_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-9-inside-4_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 0H256V64H192V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 64V65H257V64H256ZM255 0V64H257V0H255ZM256 63H192V65H256V63Z", fill: "#D0D5DD", mask: "url(#path-9-inside-4_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-11-inside-5_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 0H320V64H256V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 64V65H321V64H320ZM319 0V64H321V0H319ZM320 63H256V65H320V63Z", fill: "#D0D5DD", mask: "url(#path-11-inside-5_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-13-inside-6_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 0H384V64H320V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 64V65H385V64H384ZM383 0V64H385V0H383ZM384 63H320V65H384V63Z", fill: "#D0D5DD", mask: "url(#path-13-inside-6_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-15-inside-7_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 0H448V64H384V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 64V65H449V64H448ZM447 0V64H449V0H447ZM448 63H384V65H448V63Z", fill: "#D0D5DD", mask: "url(#path-15-inside-7_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-17-inside-8_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 0H512V64H448V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 64V65H513V64H512ZM511 0V64H513V0H511ZM512 63H448V65H512V63Z", fill: "#D0D5DD", mask: "url(#path-17-inside-8_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-19-inside-9_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 0H576V64H512V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 64V65H577V64H576ZM575 0V64H577V0H575ZM576 63H512V65H576V63Z", fill: "#D0D5DD", mask: "url(#path-19-inside-9_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-21-inside-10_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 0H640V64H576V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 64V65H641V64H640ZM639 0V64H641V0H639ZM640 63H576V65H640V63Z", fill: "#D0D5DD", mask: "url(#path-21-inside-10_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-23-inside-11_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 0H704V64H640V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 64V65H705V64H704ZM703 0V64H705V0H703ZM704 63H640V65H704V63Z", fill: "#D0D5DD", mask: "url(#path-23-inside-11_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-25-inside-12_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 0H768V64H704V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 64V65H769V64H768ZM767 0V64H769V0H767ZM768 63H704V65H768V63Z", fill: "#D0D5DD", mask: "url(#path-25-inside-12_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-27-inside-13_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 0H832V64H768V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 64V65H833V64H832ZM831 0V64H833V0H831ZM832 63H768V65H832V63Z", fill: "#D0D5DD", mask: "url(#path-27-inside-13_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-29-inside-14_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 0H896V64H832V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 64V65H897V64H896ZM895 0V64H897V0H895ZM896 63H832V65H896V63Z", fill: "#D0D5DD", mask: "url(#path-29-inside-14_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-31-inside-15_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 0H960V64H896V0Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M960 64V65H961V64H960ZM959 0V64H961V0H959ZM960 63H896V65H960V63Z", fill: "#D0D5DD", mask: "url(#path-31-inside-15_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-33-inside-16_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 64H64V128H0V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 128V129H65V128H64ZM63 64V128H65V64H63ZM64 127H0V129H64V127Z", fill: "#D0D5DD", mask: "url(#path-33-inside-16_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-35-inside-17_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 64H128V128H64V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 128V129H129V128H128ZM127 64V128H129V64H127ZM128 127H64V129H128V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-35-inside-17_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-37-inside-18_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 64H192V128H128V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 64H192V128H128V64Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 128V129H193V128H192ZM191 64V128H193V64H191ZM192 127H128V129H192V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-37-inside-18_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-39-inside-19_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 64H256V128H192V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 128V129H257V128H256ZM255 64V128H257V64H255ZM256 127H192V129H256V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-39-inside-19_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-41-inside-20_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 64H320V128H256V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 128V129H321V128H320ZM319 64V128H321V64H319ZM320 127H256V129H320V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-41-inside-20_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-43-inside-21_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 64H384V128H320V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 128V129H385V128H384ZM383 64V128H385V64H383ZM384 127H320V129H384V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-43-inside-21_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-45-inside-22_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 64H448V128H384V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 128V129H449V128H448ZM447 64V128H449V64H447ZM448 127H384V129H448V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-45-inside-22_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-47-inside-23_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 64H512V128H448V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 128V129H513V128H512ZM511 64V128H513V64H511ZM512 127H448V129H512V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-47-inside-23_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-49-inside-24_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 64H576V128H512V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 128V129H577V128H576ZM575 64V128H577V64H575ZM576 127H512V129H576V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-49-inside-24_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-51-inside-25_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 64H640V128H576V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 128V129H641V128H640ZM639 64V128H641V64H639ZM640 127H576V129H640V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-51-inside-25_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-53-inside-26_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 64H704V128H640V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 128V129H705V128H704ZM703 64V128H705V64H703ZM704 127H640V129H704V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-53-inside-26_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-55-inside-27_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 64H768V128H704V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 64H768V128H704V64Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 128V129H769V128H768ZM767 64V128H769V64H767ZM768 127H704V129H768V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-55-inside-27_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-57-inside-28_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 64H832V128H768V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 128V129H833V128H832ZM831 64V128H833V64H831ZM832 127H768V129H832V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-57-inside-28_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-59-inside-29_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 64H896V128H832V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 128V129H897V128H896ZM895 64V128H897V64H895ZM896 127H832V129H896V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-59-inside-29_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-61-inside-30_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 64H960V128H896V64Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 128V129H961V128H960ZM959 64V128H961V64H959ZM960 127H896V129H960V127Z",
            fill: "#D0D5DD",
            mask: "url(#path-61-inside-30_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-63-inside-31_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 128H64V192H0V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 192V193H65V192H64ZM63 128V192H65V128H63ZM64 191H0V193H64V191Z", fill: "#D0D5DD", mask: "url(#path-63-inside-31_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-65-inside-32_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 128H128V192H64V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 192V193H129V192H128ZM127 128V192H129V128H127ZM128 191H64V193H128V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-65-inside-32_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-67-inside-33_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 128H192V192H128V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 192V193H193V192H192ZM191 128V192H193V128H191ZM192 191H128V193H192V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-67-inside-33_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-69-inside-34_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 128H256V192H192V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 192V193H257V192H256ZM255 128V192H257V128H255ZM256 191H192V193H256V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-69-inside-34_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-71-inside-35_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 128H320V192H256V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 128H320V192H256V128Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 192V193H321V192H320ZM319 128V192H321V128H319ZM320 191H256V193H320V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-71-inside-35_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-73-inside-36_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 128H384V192H320V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 192V193H385V192H384ZM383 128V192H385V128H383ZM384 191H320V193H384V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-73-inside-36_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-75-inside-37_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 128H448V192H384V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 192V193H449V192H448ZM447 128V192H449V128H447ZM448 191H384V193H448V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-75-inside-37_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-77-inside-38_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 128H512V192H448V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 192V193H513V192H512ZM511 128V192H513V128H511ZM512 191H448V193H512V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-77-inside-38_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-79-inside-39_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 128H576V192H512V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 128H576V192H512V128Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 192V193H577V192H576ZM575 128V192H577V128H575ZM576 191H512V193H576V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-79-inside-39_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-81-inside-40_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 128H640V192H576V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 192V193H641V192H640ZM639 128V192H641V128H639ZM640 191H576V193H640V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-81-inside-40_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-83-inside-41_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 128H704V192H640V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 192V193H705V192H704ZM703 128V192H705V128H703ZM704 191H640V193H704V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-83-inside-41_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-85-inside-42_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 128H768V192H704V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 192V193H769V192H768ZM767 128V192H769V128H767ZM768 191H704V193H768V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-85-inside-42_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-87-inside-43_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 128H832V192H768V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 192V193H833V192H832ZM831 128V192H833V128H831ZM832 191H768V193H832V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-87-inside-43_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-89-inside-44_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 128H896V192H832V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 192V193H897V192H896ZM895 128V192H897V128H895ZM896 191H832V193H896V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-89-inside-44_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-91-inside-45_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 128H960V192H896V128Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 192V193H961V192H960ZM959 128V192H961V128H959ZM960 191H896V193H960V191Z",
            fill: "#D0D5DD",
            mask: "url(#path-91-inside-45_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-93-inside-46_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 192H64V256H0V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 256V257H65V256H64ZM63 192V256H65V192H63ZM64 255H0V257H64V255Z", fill: "#D0D5DD", mask: "url(#path-93-inside-46_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-95-inside-47_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 192H128V256H64V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 256V257H129V256H128ZM127 192V256H129V192H127ZM128 255H64V257H128V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-95-inside-47_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-97-inside-48_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 192H192V256H128V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 256V257H193V256H192ZM191 192V256H193V192H191ZM192 255H128V257H192V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-97-inside-48_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-99-inside-49_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 192H256V256H192V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 256V257H257V256H256ZM255 192V256H257V192H255ZM256 255H192V257H256V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-99-inside-49_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-101-inside-50_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 192H320V256H256V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 256V257H321V256H320ZM319 192V256H321V192H319ZM320 255H256V257H320V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-101-inside-50_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-103-inside-51_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 192H384V256H320V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 256V257H385V256H384ZM383 192V256H385V192H383ZM384 255H320V257H384V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-103-inside-51_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-105-inside-52_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 192H448V256H384V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 256V257H449V256H448ZM447 192V256H449V192H447ZM448 255H384V257H448V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-105-inside-52_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-107-inside-53_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 192H512V256H448V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 256V257H513V256H512ZM511 192V256H513V192H511ZM512 255H448V257H512V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-107-inside-53_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-109-inside-54_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 192H576V256H512V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 256V257H577V256H576ZM575 192V256H577V192H575ZM576 255H512V257H576V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-109-inside-54_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-111-inside-55_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 192H640V256H576V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 256V257H641V256H640ZM639 192V256H641V192H639ZM640 255H576V257H640V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-111-inside-55_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-113-inside-56_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 192H704V256H640V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 256V257H705V256H704ZM703 192V256H705V192H703ZM704 255H640V257H704V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-113-inside-56_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-115-inside-57_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 192H768V256H704V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 256V257H769V256H768ZM767 192V256H769V192H767ZM768 255H704V257H768V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-115-inside-57_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-117-inside-58_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 192H832V256H768V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 192H832V256H768V192Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 256V257H833V256H832ZM831 192V256H833V192H831ZM832 255H768V257H832V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-117-inside-58_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-119-inside-59_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 192H896V256H832V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 256V257H897V256H896ZM895 192V256H897V192H895ZM896 255H832V257H896V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-119-inside-59_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-121-inside-60_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 192H960V256H896V192Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 256V257H961V256H960ZM959 192V256H961V192H959ZM960 255H896V257H960V255Z",
            fill: "#D0D5DD",
            mask: "url(#path-121-inside-60_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-123-inside-61_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 256H64V320H0V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 256H64V320H0V256Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 320V321H65V320H64ZM63 256V320H65V256H63ZM64 319H0V321H64V319Z", fill: "#D0D5DD", mask: "url(#path-123-inside-61_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-125-inside-62_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 256H128V320H64V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 320V321H129V320H128ZM127 256V320H129V256H127ZM128 319H64V321H128V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-125-inside-62_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-127-inside-63_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 256H192V320H128V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 320V321H193V320H192ZM191 256V320H193V256H191ZM192 319H128V321H192V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-127-inside-63_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-129-inside-64_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 256H256V320H192V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 320V321H257V320H256ZM255 256V320H257V256H255ZM256 319H192V321H256V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-129-inside-64_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-131-inside-65_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 256H320V320H256V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 320V321H321V320H320ZM319 256V320H321V256H319ZM320 319H256V321H320V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-131-inside-65_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-133-inside-66_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 256H384V320H320V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 256H384V320H320V256Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 320V321H385V320H384ZM383 256V320H385V256H383ZM384 319H320V321H384V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-133-inside-66_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-135-inside-67_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 256H448V320H384V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 320V321H449V320H448ZM447 256V320H449V256H447ZM448 319H384V321H448V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-135-inside-67_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-137-inside-68_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 256H512V320H448V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 320V321H513V320H512ZM511 256V320H513V256H511ZM512 319H448V321H512V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-137-inside-68_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-139-inside-69_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 256H576V320H512V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 320V321H577V320H576ZM575 256V320H577V256H575ZM576 319H512V321H576V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-139-inside-69_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-141-inside-70_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 256H640V320H576V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 320V321H641V320H640ZM639 256V320H641V256H639ZM640 319H576V321H640V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-141-inside-70_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-143-inside-71_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 256H704V320H640V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 320V321H705V320H704ZM703 256V320H705V256H703ZM704 319H640V321H704V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-143-inside-71_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-145-inside-72_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 256H768V320H704V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 320V321H769V320H768ZM767 256V320H769V256H767ZM768 319H704V321H768V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-145-inside-72_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-147-inside-73_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 256H832V320H768V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 320V321H833V320H832ZM831 256V320H833V256H831ZM832 319H768V321H832V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-147-inside-73_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-149-inside-74_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 256H896V320H832V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 320V321H897V320H896ZM895 256V320H897V256H895ZM896 319H832V321H896V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-149-inside-74_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-151-inside-75_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 256H960V320H896V256Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 320V321H961V320H960ZM959 256V320H961V256H959ZM960 319H896V321H960V319Z",
            fill: "#D0D5DD",
            mask: "url(#path-151-inside-75_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-153-inside-76_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 320H64V384H0V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 384V385H65V384H64ZM63 320V384H65V320H63ZM64 383H0V385H64V383Z", fill: "#D0D5DD", mask: "url(#path-153-inside-76_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-155-inside-77_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 320H128V384H64V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 384V385H129V384H128ZM127 320V384H129V320H127ZM128 383H64V385H128V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-155-inside-77_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-157-inside-78_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 320H192V384H128V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 384V385H193V384H192ZM191 320V384H193V320H191ZM192 383H128V385H192V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-157-inside-78_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-159-inside-79_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 320H256V384H192V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 320H256V384H192V320Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 384V385H257V384H256ZM255 320V384H257V320H255ZM256 383H192V385H256V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-159-inside-79_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-161-inside-80_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 320H320V384H256V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 384V385H321V384H320ZM319 320V384H321V320H319ZM320 383H256V385H320V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-161-inside-80_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-163-inside-81_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 320H384V384H320V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 384V385H385V384H384ZM383 320V384H385V320H383ZM384 383H320V385H384V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-163-inside-81_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-165-inside-82_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 320H448V384H384V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 384V385H449V384H448ZM447 320V384H449V320H447ZM448 383H384V385H448V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-165-inside-82_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-167-inside-83_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 320H512V384H448V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 384V385H513V384H512ZM511 320V384H513V320H511ZM512 383H448V385H512V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-167-inside-83_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-169-inside-84_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 320H576V384H512V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 384V385H577V384H576ZM575 320V384H577V320H575ZM576 383H512V385H576V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-169-inside-84_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-171-inside-85_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 320H640V384H576V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 320H640V384H576V320Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 384V385H641V384H640ZM639 320V384H641V320H639ZM640 383H576V385H640V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-171-inside-85_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-173-inside-86_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 320H704V384H640V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 384V385H705V384H704ZM703 320V384H705V320H703ZM704 383H640V385H704V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-173-inside-86_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-175-inside-87_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 320H768V384H704V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 384V385H769V384H768ZM767 320V384H769V320H767ZM768 383H704V385H768V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-175-inside-87_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-177-inside-88_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 320H832V384H768V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 320H832V384H768V320Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 384V385H833V384H832ZM831 320V384H833V320H831ZM832 383H768V385H832V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-177-inside-88_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-179-inside-89_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 320H896V384H832V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 384V385H897V384H896ZM895 320V384H897V320H895ZM896 383H832V385H896V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-179-inside-89_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-181-inside-90_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 320H960V384H896V320Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 384V385H961V384H960ZM959 320V384H961V320H959ZM960 383H896V385H960V383Z",
            fill: "#D0D5DD",
            mask: "url(#path-181-inside-90_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-183-inside-91_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 384H64V448H0V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 448V449H65V448H64ZM63 384V448H65V384H63ZM64 447H0V449H64V447Z", fill: "#D0D5DD", mask: "url(#path-183-inside-91_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-185-inside-92_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 384H128V448H64V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 448V449H129V448H128ZM127 384V448H129V384H127ZM128 447H64V449H128V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-185-inside-92_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-187-inside-93_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 384H192V448H128V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 448V449H193V448H192ZM191 384V448H193V384H191ZM192 447H128V449H192V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-187-inside-93_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-189-inside-94_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 384H256V448H192V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 448V449H257V448H256ZM255 384V448H257V384H255ZM256 447H192V449H256V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-189-inside-94_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-191-inside-95_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 384H320V448H256V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 448V449H321V448H320ZM319 384V448H321V384H319ZM320 447H256V449H320V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-191-inside-95_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-193-inside-96_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 384H384V448H320V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 448V449H385V448H384ZM383 384V448H385V384H383ZM384 447H320V449H384V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-193-inside-96_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-195-inside-97_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 384H448V448H384V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 384H448V448H384V384Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 448V449H449V448H448ZM447 384V448H449V384H447ZM448 447H384V449H448V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-195-inside-97_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-197-inside-98_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 384H512V448H448V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 448V449H513V448H512ZM511 384V448H513V384H511ZM512 447H448V449H512V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-197-inside-98_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-199-inside-99_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 384H576V448H512V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 448V449H577V448H576ZM575 384V448H577V384H575ZM576 447H512V449H576V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-199-inside-99_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-201-inside-100_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 384H640V448H576V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 448V449H641V448H640ZM639 384V448H641V384H639ZM640 447H576V449H640V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-201-inside-100_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-203-inside-101_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 384H704V448H640V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 448V449H705V448H704ZM703 384V448H705V384H703ZM704 447H640V449H704V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-203-inside-101_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-205-inside-102_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 384H768V448H704V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 448V449H769V448H768ZM767 384V448H769V384H767ZM768 447H704V449H768V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-205-inside-102_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-207-inside-103_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 384H832V448H768V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 448V449H833V448H832ZM831 384V448H833V384H831ZM832 447H768V449H832V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-207-inside-103_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-209-inside-104_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 384H896V448H832V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 448V449H897V448H896ZM895 384V448H897V384H895ZM896 447H832V449H896V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-209-inside-104_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-211-inside-105_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 384H960V448H896V384Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 448V449H961V448H960ZM959 384V448H961V384H959ZM960 447H896V449H960V447Z",
            fill: "#D0D5DD",
            mask: "url(#path-211-inside-105_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-213-inside-106_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 448H64V512H0V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 512V513H65V512H64ZM63 448V512H65V448H63ZM64 511H0V513H64V511Z", fill: "#D0D5DD", mask: "url(#path-213-inside-106_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-215-inside-107_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 448H128V512H64V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 512V513H129V512H128ZM127 448V512H129V448H127ZM128 511H64V513H128V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-215-inside-107_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-217-inside-108_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 448H192V512H128V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 512V513H193V512H192ZM191 448V512H193V448H191ZM192 511H128V513H192V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-217-inside-108_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-219-inside-109_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 448H256V512H192V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 512V513H257V512H256ZM255 448V512H257V448H255ZM256 511H192V513H256V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-219-inside-109_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-221-inside-110_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 448H320V512H256V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 448H320V512H256V448Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 512V513H321V512H320ZM319 448V512H321V448H319ZM320 511H256V513H320V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-221-inside-110_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-223-inside-111_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 448H384V512H320V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 512V513H385V512H384ZM383 448V512H385V448H383ZM384 511H320V513H384V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-223-inside-111_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-225-inside-112_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 448H448V512H384V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 512V513H449V512H448ZM447 448V512H449V448H447ZM448 511H384V513H448V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-225-inside-112_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-227-inside-113_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 448H512V512H448V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 512V513H513V512H512ZM511 448V512H513V448H511ZM512 511H448V513H512V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-227-inside-113_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-229-inside-114_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 448H576V512H512V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 512V513H577V512H576ZM575 448V512H577V448H575ZM576 511H512V513H576V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-229-inside-114_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-231-inside-115_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 448H640V512H576V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 512V513H641V512H640ZM639 448V512H641V448H639ZM640 511H576V513H640V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-231-inside-115_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-233-inside-116_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 448H704V512H640V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 448H704V512H640V448Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 512V513H705V512H704ZM703 448V512H705V448H703ZM704 511H640V513H704V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-233-inside-116_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-235-inside-117_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 448H768V512H704V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 512V513H769V512H768ZM767 448V512H769V448H767ZM768 511H704V513H768V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-235-inside-117_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-237-inside-118_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 448H832V512H768V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 512V513H833V512H832ZM831 448V512H833V448H831ZM832 511H768V513H832V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-237-inside-118_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-239-inside-119_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 448H896V512H832V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 512V513H897V512H896ZM895 448V512H897V448H895ZM896 511H832V513H896V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-239-inside-119_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-241-inside-120_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 448H960V512H896V448Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 512V513H961V512H960ZM959 448V512H961V448H959ZM960 511H896V513H960V511Z",
            fill: "#D0D5DD",
            mask: "url(#path-241-inside-120_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-243-inside-121_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 512H64V576H0V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 576V577H65V576H64ZM63 512V576H65V512H63ZM64 575H0V577H64V575Z", fill: "#D0D5DD", mask: "url(#path-243-inside-121_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-245-inside-122_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 512H128V576H64V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 576V577H129V576H128ZM127 512V576H129V512H127ZM128 575H64V577H128V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-245-inside-122_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-247-inside-123_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 512H192V576H128V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 512H192V576H128V512Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 576V577H193V576H192ZM191 512V576H193V512H191ZM192 575H128V577H192V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-247-inside-123_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-249-inside-124_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 512H256V576H192V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 576V577H257V576H256ZM255 512V576H257V512H255ZM256 575H192V577H256V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-249-inside-124_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-251-inside-125_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 512H320V576H256V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 576V577H321V576H320ZM319 512V576H321V512H319ZM320 575H256V577H320V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-251-inside-125_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-253-inside-126_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 512H384V576H320V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 576V577H385V576H384ZM383 512V576H385V512H383ZM384 575H320V577H384V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-253-inside-126_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-255-inside-127_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 512H448V576H384V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 576V577H449V576H448ZM447 512V576H449V512H447ZM448 575H384V577H448V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-255-inside-127_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-257-inside-128_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 512H512V576H448V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 576V577H513V576H512ZM511 512V576H513V512H511ZM512 575H448V577H512V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-257-inside-128_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-259-inside-129_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 512H576V576H512V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 576V577H577V576H576ZM575 512V576H577V512H575ZM576 575H512V577H576V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-259-inside-129_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-261-inside-130_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 512H640V576H576V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 576V577H641V576H640ZM639 512V576H641V512H639ZM640 575H576V577H640V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-261-inside-130_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-263-inside-131_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 512H704V576H640V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 576V577H705V576H704ZM703 512V576H705V512H703ZM704 575H640V577H704V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-263-inside-131_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-265-inside-132_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 512H768V576H704V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 576V577H769V576H768ZM767 512V576H769V512H767ZM768 575H704V577H768V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-265-inside-132_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-267-inside-133_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 512H832V576H768V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 576V577H833V576H832ZM831 512V576H833V512H831ZM832 575H768V577H832V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-267-inside-133_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-269-inside-134_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 512H896V576H832V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 512H896V576H832V512Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 576V577H897V576H896ZM895 512V576H897V512H895ZM896 575H832V577H896V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-269-inside-134_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-271-inside-135_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 512H960V576H896V512Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 576V577H961V576H960ZM959 512V576H961V512H959ZM960 575H896V577H960V575Z",
            fill: "#D0D5DD",
            mask: "url(#path-271-inside-135_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-273-inside-136_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 576H64V640H0V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 640V641H65V640H64ZM63 576V640H65V576H63ZM64 639H0V641H64V639Z", fill: "#D0D5DD", mask: "url(#path-273-inside-136_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-275-inside-137_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 576H128V640H64V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 640V641H129V640H128ZM127 576V640H129V576H127ZM128 639H64V641H128V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-275-inside-137_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-277-inside-138_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 576H192V640H128V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 640V641H193V640H192ZM191 576V640H193V576H191ZM192 639H128V641H192V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-277-inside-138_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-279-inside-139_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 576H256V640H192V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 640V641H257V640H256ZM255 576V640H257V576H255ZM256 639H192V641H256V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-279-inside-139_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-281-inside-140_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 576H320V640H256V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 640V641H321V640H320ZM319 576V640H321V576H319ZM320 639H256V641H320V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-281-inside-140_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-283-inside-141_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 576H384V640H320V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 640V641H385V640H384ZM383 576V640H385V576H383ZM384 639H320V641H384V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-283-inside-141_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-285-inside-142_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 576H448V640H384V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 576H448V640H384V576Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 640V641H449V640H448ZM447 576V640H449V576H447ZM448 639H384V641H448V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-285-inside-142_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-287-inside-143_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 576H512V640H448V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 640V641H513V640H512ZM511 576V640H513V576H511ZM512 639H448V641H512V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-287-inside-143_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-289-inside-144_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 576H576V640H512V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 640V641H577V640H576ZM575 576V640H577V576H575ZM576 639H512V641H576V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-289-inside-144_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-291-inside-145_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 576H640V640H576V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 640V641H641V640H640ZM639 576V640H641V576H639ZM640 639H576V641H640V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-291-inside-145_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-293-inside-146_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 576H704V640H640V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 640V641H705V640H704ZM703 576V640H705V576H703ZM704 639H640V641H704V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-293-inside-146_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-295-inside-147_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 576H768V640H704V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 640V641H769V640H768ZM767 576V640H769V576H767ZM768 639H704V641H768V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-295-inside-147_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-297-inside-148_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 576H832V640H768V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 640V641H833V640H832ZM831 576V640H833V576H831ZM832 639H768V641H832V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-297-inside-148_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-299-inside-149_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 576H896V640H832V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 640V641H897V640H896ZM895 576V640H897V576H895ZM896 639H832V641H896V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-299-inside-149_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-301-inside-150_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 576H960V640H896V576Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 640V641H961V640H960ZM959 576V640H961V576H959ZM960 639H896V641H960V639Z",
            fill: "#D0D5DD",
            mask: "url(#path-301-inside-150_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-303-inside-151_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 640H64V704H0V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 704V705H65V704H64ZM63 640V704H65V640H63ZM64 703H0V705H64V703Z", fill: "#D0D5DD", mask: "url(#path-303-inside-151_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-305-inside-152_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 640H128V704H64V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 704V705H129V704H128ZM127 640V704H129V640H127ZM128 703H64V705H128V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-305-inside-152_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-307-inside-153_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 640H192V704H128V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 704V705H193V704H192ZM191 640V704H193V640H191ZM192 703H128V705H192V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-307-inside-153_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-309-inside-154_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 640H256V704H192V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 704V705H257V704H256ZM255 640V704H257V640H255ZM256 703H192V705H256V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-309-inside-154_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-311-inside-155_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 640H320V704H256V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 640H320V704H256V640Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 704V705H321V704H320ZM319 640V704H321V640H319ZM320 703H256V705H320V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-311-inside-155_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-313-inside-156_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 640H384V704H320V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 704V705H385V704H384ZM383 640V704H385V640H383ZM384 703H320V705H384V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-313-inside-156_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-315-inside-157_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 640H448V704H384V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 704V705H449V704H448ZM447 640V704H449V640H447ZM448 703H384V705H448V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-315-inside-157_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-317-inside-158_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 640H512V704H448V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 704V705H513V704H512ZM511 640V704H513V640H511ZM512 703H448V705H512V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-317-inside-158_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-319-inside-159_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 640H576V704H512V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 704V705H577V704H576ZM575 640V704H577V640H575ZM576 703H512V705H576V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-319-inside-159_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-321-inside-160_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 640H640V704H576V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 704V705H641V704H640ZM639 640V704H641V640H639ZM640 703H576V705H640V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-321-inside-160_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-323-inside-161_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 640H704V704H640V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 704V705H705V704H704ZM703 640V704H705V640H703ZM704 703H640V705H704V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-323-inside-161_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-325-inside-162_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 640H768V704H704V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 640H768V704H704V640Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 704V705H769V704H768ZM767 640V704H769V640H767ZM768 703H704V705H768V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-325-inside-162_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-327-inside-163_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 640H832V704H768V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 704V705H833V704H832ZM831 640V704H833V640H831ZM832 703H768V705H832V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-327-inside-163_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-329-inside-164_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 640H896V704H832V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 704V705H897V704H896ZM895 640V704H897V640H895ZM896 703H832V705H896V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-329-inside-164_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-331-inside-165_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 640H960V704H896V640Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 704V705H961V704H960ZM959 640V704H961V640H959ZM960 703H896V705H960V703Z",
            fill: "#D0D5DD",
            mask: "url(#path-331-inside-165_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-333-inside-166_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 704H64V768H0V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 768V769H65V768H64ZM63 704V768H65V704H63ZM64 767H0V769H64V767Z", fill: "#D0D5DD", mask: "url(#path-333-inside-166_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-335-inside-167_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 704H128V768H64V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 768V769H129V768H128ZM127 704V768H129V704H127ZM128 767H64V769H128V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-335-inside-167_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-337-inside-168_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 704H192V768H128V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 768V769H193V768H192ZM191 704V768H193V704H191ZM192 767H128V769H192V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-337-inside-168_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-339-inside-169_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 704H256V768H192V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 768V769H257V768H256ZM255 704V768H257V704H255ZM256 767H192V769H256V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-339-inside-169_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-341-inside-170_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 704H320V768H256V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 768V769H321V768H320ZM319 704V768H321V704H319ZM320 767H256V769H320V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-341-inside-170_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-343-inside-171_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 704H384V768H320V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 768V769H385V768H384ZM383 704V768H385V704H383ZM384 767H320V769H384V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-343-inside-171_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-345-inside-172_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 704H448V768H384V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 768V769H449V768H448ZM447 704V768H449V704H447ZM448 767H384V769H448V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-345-inside-172_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-347-inside-173_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 704H512V768H448V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 768V769H513V768H512ZM511 704V768H513V704H511ZM512 767H448V769H512V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-347-inside-173_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-349-inside-174_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 704H576V768H512V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 704H576V768H512V704Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 768V769H577V768H576ZM575 704V768H577V704H575ZM576 767H512V769H576V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-349-inside-174_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-351-inside-175_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 704H640V768H576V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 768V769H641V768H640ZM639 704V768H641V704H639ZM640 767H576V769H640V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-351-inside-175_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-353-inside-176_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 704H704V768H640V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 768V769H705V768H704ZM703 704V768H705V704H703ZM704 767H640V769H704V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-353-inside-176_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-355-inside-177_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 704H768V768H704V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 768V769H769V768H768ZM767 704V768H769V704H767ZM768 767H704V769H768V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-355-inside-177_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-357-inside-178_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 704H832V768H768V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 768V769H833V768H832ZM831 704V768H833V704H831ZM832 767H768V769H832V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-357-inside-178_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-359-inside-179_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 704H896V768H832V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 704H896V768H832V704Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 768V769H897V768H896ZM895 704V768H897V704H895ZM896 767H832V769H896V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-359-inside-179_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-361-inside-180_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 704H960V768H896V704Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 768V769H961V768H960ZM959 704V768H961V704H959ZM960 767H896V769H960V767Z",
            fill: "#D0D5DD",
            mask: "url(#path-361-inside-180_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-363-inside-181_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 768H64V832H0V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 832V833H65V832H64ZM63 768V832H65V768H63ZM64 831H0V833H64V831Z", fill: "#D0D5DD", mask: "url(#path-363-inside-181_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-365-inside-182_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 768H128V832H64V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 832V833H129V832H128ZM127 768V832H129V768H127ZM128 831H64V833H128V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-365-inside-182_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-367-inside-183_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 768H192V832H128V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 832V833H193V832H192ZM191 768V832H193V768H191ZM192 831H128V833H192V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-367-inside-183_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-369-inside-184_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 768H256V832H192V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 832V833H257V832H256ZM255 768V832H257V768H255ZM256 831H192V833H256V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-369-inside-184_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-371-inside-185_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 768H320V832H256V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 768H320V832H256V768Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 832V833H321V832H320ZM319 768V832H321V768H319ZM320 831H256V833H320V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-371-inside-185_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-373-inside-186_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 768H384V832H320V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 832V833H385V832H384ZM383 768V832H385V768H383ZM384 831H320V833H384V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-373-inside-186_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-375-inside-187_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 768H448V832H384V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 832V833H449V832H448ZM447 768V832H449V768H447ZM448 831H384V833H448V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-375-inside-187_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-377-inside-188_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 768H512V832H448V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 832V833H513V832H512ZM511 768V832H513V768H511ZM512 831H448V833H512V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-377-inside-188_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-379-inside-189_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 768H576V832H512V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 832V833H577V832H576ZM575 768V832H577V768H575ZM576 831H512V833H576V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-379-inside-189_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-381-inside-190_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 768H640V832H576V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 832V833H641V832H640ZM639 768V832H641V768H639ZM640 831H576V833H640V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-381-inside-190_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-383-inside-191_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 768H704V832H640V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 832V833H705V832H704ZM703 768V832H705V768H703ZM704 831H640V833H704V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-383-inside-191_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-385-inside-192_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 768H768V832H704V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 832V833H769V832H768ZM767 768V832H769V768H767ZM768 831H704V833H768V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-385-inside-192_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-387-inside-193_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 768H832V832H768V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 832V833H833V832H832ZM831 768V832H833V768H831ZM832 831H768V833H832V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-387-inside-193_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-389-inside-194_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 768H896V832H832V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 832V833H897V832H896ZM895 768V832H897V768H895ZM896 831H832V833H896V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-389-inside-194_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-391-inside-195_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 768H960V832H896V768Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 832V833H961V832H960ZM959 768V832H961V768H959ZM960 831H896V833H960V831Z",
            fill: "#D0D5DD",
            mask: "url(#path-391-inside-195_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-393-inside-196_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 832H64V896H0V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 896V897H65V896H64ZM63 832V896H65V832H63ZM64 895H0V897H64V895Z", fill: "#D0D5DD", mask: "url(#path-393-inside-196_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-395-inside-197_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 832H128V896H64V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 832H128V896H64V832Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 896V897H129V896H128ZM127 832V896H129V832H127ZM128 895H64V897H128V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-395-inside-197_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-397-inside-198_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 832H192V896H128V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 896V897H193V896H192ZM191 832V896H193V832H191ZM192 895H128V897H192V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-397-inside-198_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-399-inside-199_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 832H256V896H192V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 896V897H257V896H256ZM255 832V896H257V832H255ZM256 895H192V897H256V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-399-inside-199_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-401-inside-200_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 832H320V896H256V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 896V897H321V896H320ZM319 832V896H321V832H319ZM320 895H256V897H320V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-401-inside-200_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-403-inside-201_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 832H384V896H320V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 896V897H385V896H384ZM383 832V896H385V832H383ZM384 895H320V897H384V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-403-inside-201_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-405-inside-202_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 832H448V896H384V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 896V897H449V896H448ZM447 832V896H449V832H447ZM448 895H384V897H448V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-405-inside-202_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-407-inside-203_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 832H512V896H448V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 896V897H513V896H512ZM511 832V896H513V832H511ZM512 895H448V897H512V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-407-inside-203_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-409-inside-204_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 832H576V896H512V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 896V897H577V896H576ZM575 832V896H577V832H575ZM576 895H512V897H576V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-409-inside-204_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-411-inside-205_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 832H640V896H576V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 896V897H641V896H640ZM639 832V896H641V832H639ZM640 895H576V897H640V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-411-inside-205_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-413-inside-206_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 832H704V896H640V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 832H704V896H640V832Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 896V897H705V896H704ZM703 832V896H705V832H703ZM704 895H640V897H704V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-413-inside-206_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-415-inside-207_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 832H768V896H704V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 896V897H769V896H768ZM767 832V896H769V832H767ZM768 895H704V897H768V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-415-inside-207_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-417-inside-208_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 832H832V896H768V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 896V897H833V896H832ZM831 832V896H833V832H831ZM832 895H768V897H832V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-417-inside-208_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-419-inside-209_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 832H896V896H832V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 896V897H897V896H896ZM895 832V896H897V832H895ZM896 895H832V897H896V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-419-inside-209_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-421-inside-210_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 832H960V896H896V832Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 896V897H961V896H960ZM959 832V896H961V832H959ZM960 895H896V897H960V895Z",
            fill: "#D0D5DD",
            mask: "url(#path-421-inside-210_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-423-inside-211_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M0 896H64V960H0V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 960V961H65V960H64ZM63 896V960H65V896H63ZM64 959H0V961H64V959Z", fill: "#D0D5DD", mask: "url(#path-423-inside-211_4940_405682)" }),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-425-inside-212_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M64 896H128V960H64V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M128 960V961H129V960H128ZM127 896V960H129V896H127ZM128 959H64V961H128V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-425-inside-212_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-427-inside-213_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M128 896H192V960H128V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M192 960V961H193V960H192ZM191 896V960H193V896H191ZM192 959H128V961H192V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-427-inside-213_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-429-inside-214_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M192 896H256V960H192V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M256 960V961H257V960H256ZM255 896V960H257V896H255ZM256 959H192V961H256V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-429-inside-214_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-431-inside-215_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M256 896H320V960H256V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M320 960V961H321V960H320ZM319 896V960H321V896H319ZM320 959H256V961H320V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-431-inside-215_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-433-inside-216_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M320 896H384V960H320V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M384 960V961H385V960H384ZM383 896V960H385V896H383ZM384 959H320V961H384V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-433-inside-216_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-435-inside-217_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M384 896H448V960H384V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M448 960V961H449V960H448ZM447 896V960H449V896H447ZM448 959H384V961H448V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-435-inside-217_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-437-inside-218_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 896H512V960H448V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M448 896H512V960H448V896Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M512 960V961H513V960H512ZM511 896V960H513V896H511ZM512 959H448V961H512V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-437-inside-218_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-439-inside-219_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M512 896H576V960H512V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M576 960V961H577V960H576ZM575 896V960H577V896H575ZM576 959H512V961H576V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-439-inside-219_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-441-inside-220_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M576 896H640V960H576V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M640 960V961H641V960H640ZM639 896V960H641V896H639ZM640 959H576V961H640V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-441-inside-220_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-443-inside-221_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M640 896H704V960H640V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M704 960V961H705V960H704ZM703 896V960H705V896H703ZM704 959H640V961H704V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-443-inside-221_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-445-inside-222_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M704 896H768V960H704V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M768 960V961H769V960H768ZM767 896V960H769V896H767ZM768 959H704V961H768V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-445-inside-222_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-447-inside-223_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M768 896H832V960H768V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M832 960V961H833V960H832ZM831 896V960H833V896H831ZM832 959H768V961H832V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-447-inside-223_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-449-inside-224_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M832 896H896V960H832V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M896 960V961H897V960H896ZM895 896V960H897V896H895ZM896 959H832V961H896V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-449-inside-224_4940_405682)"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("mask", { id: "path-451-inside-225_4940_405682", fill: "white", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 896H960V960H896V896Z" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M896 896H960V960H896V896Z", fill: "#F2F4F7" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M960 960V961H961V960H960ZM959 896V960H961V896H959ZM960 959H896V961H960V959Z",
            fill: "#D0D5DD",
            mask: "url(#path-451-inside-225_4940_405682)"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("rect", { x: "0.5", y: "0.5", width: "959", height: "959", stroke: "#D0D5DD" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
      /* @__PURE__ */ jsxRuntime.jsxs(
        "radialGradient",
        {
          id: "paint0_radial_4940_405682",
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(480 -0.000114441) rotate(90) scale(960 501.059)",
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("stop", {}),
            /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0.953125", stopOpacity: "0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: "clip0_4940_405682", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "960", height: "960", fill: "white" }) })
    ] })
  ] });
};
var sizes7 = {
  sm,
  md
};
var sizes8 = {
  xs: { root: "size-7", icon: "size-4" },
  sm: { root: "size-9", icon: "size-5" },
  md: { root: "size-10", icon: "size-5" },
  lg: { root: "size-11", icon: "size-6" }
};
var themes2 = {
  light: "text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring",
  dark: "text-fg-white/70 hover:text-fg-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring"
};
var CloseButton = ({ label, className, size = "sm", theme = "light", ...otherProps }) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactAriaComponents.Button,
    {
      ...otherProps,
      "aria-label": label || "Close",
      className: (state) => cx(
        "flex cursor-pointer items-center justify-center rounded-lg p-2 transition duration-100 ease-linear focus:outline-hidden",
        sizes8[size].root,
        themes2[theme],
        typeof className === "function" ? className(state) : className
      ),
      children: /* @__PURE__ */ jsxRuntime.jsx(icons.X, { "aria-hidden": "true", className: cx("shrink-0 transition-inherit-all", sizes8[size].icon) })
    }
  );
};
var CountdownUnit = ({ value, label }) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1.5", children: [
  /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-w-7 items-center justify-center rounded-md p-1 ring-1 ring-utility-brand-500_alt ring-inset", children: /* @__PURE__ */ jsxRuntime.jsx("p", { className: "min-w-0 flex-1 text-center text-xs font-medium text-primary_on-brand", children: value }) }),
  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-tertiary_on-brand", children: label })
] });
var BannerCountdownBrand = () => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative mx-2 mb-4 flex flex-col gap-3 rounded-xl border-t border-brand_alt bg-brand-section_subtle p-4 shadow-lg md:m-0 md:flex-row md:items-center md:justify-center md:border-t-0 md:border-b md:px-12 md:py-4", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-0.5 md:flex-row md:items-center md:gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "pr-8 text-sm font-semibold text-primary_on-brand md:pr-0", children: "30% off PRO ends soon" }),
      /* @__PURE__ */ jsxRuntime.jsx("hr", { className: "hidden h-4 w-px border-none bg-white/20 md:block" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-tertiary_on-brand", children: "Lock in your annual plan today." })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx(CountdownUnit, { value: 8, label: "hrs" }),
      /* @__PURE__ */ jsxRuntime.jsx(CountdownUnit, { value: 16, label: "mins" }),
      /* @__PURE__ */ jsxRuntime.jsx(CountdownUnit, { value: 24, label: "secs" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute top-2 right-2 flex shrink-0 items-center justify-center md:top-1/2 md:right-2 md:-translate-y-1/2", children: /* @__PURE__ */ jsxRuntime.jsx(CloseButton, { size: "sm", theme: "dark", label: "Dismiss" }) })
  ] });
};
var PaypassIcon = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "20", height: "24", viewBox: "0 0 20 24", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx("g", { clipPath: "url(#clip0_1307_7682)", children: /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M15.1429 1.28571C17.0236 4.54326 18.0138 8.23849 18.0138 12C18.0138 15.7615 17.0236 19.4567 15.1429 22.7143M10.4286 3.64285C11.8956 6.18374 12.6679 9.06602 12.6679 12C12.6679 14.934 11.8956 17.8162 10.4286 20.3571M5.92859 5.80713C6.98933 7.66394 7.54777 9.77022 7.54777 11.9143C7.54777 14.0583 6.98933 16.1646 5.92859 18.0214M1.42859 8.14285C2.19306 9.29983 2.59834 10.6362 2.59834 12C2.59834 13.3638 2.19306 14.7002 1.42859 15.8571",
        stroke: "currentColor",
        strokeWidth: "2.57143",
        strokeLinecap: "round"
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsx("defs", { children: /* @__PURE__ */ jsxRuntime.jsx("clipPath", { id: "clip0_1307_7682", children: /* @__PURE__ */ jsxRuntime.jsx("rect", { width: "20", height: "24", fill: "white" }) }) })
  ] });
};
var MastercardIconWhite = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "30", height: "19", viewBox: "0 0 30 19", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        opacity: "0.5",
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4392C13.3266 17.7699 11.2787 18.5733 9.04092 18.5733C4.04776 18.5733 0 14.5737 0 9.63994C0 4.70619 4.04776 0.706604 9.04092 0.706604C11.2787 0.706604 13.3266 1.50993 14.9053 2.84066C16.484 1.50993 18.5319 0.706604 20.7697 0.706604C25.7629 0.706604 29.8106 4.70619 29.8106 9.63994C29.8106 14.5737 25.7629 18.5733 20.7697 18.5733C18.5319 18.5733 16.484 17.7699 14.9053 16.4392Z",
        fill: "white"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        opacity: "0.5",
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4392C16.8492 14.8007 18.0818 12.3625 18.0818 9.63994C18.0818 6.91733 16.8492 4.47919 14.9053 2.84066C16.484 1.50993 18.5319 0.706604 20.7697 0.706604C25.7628 0.706604 29.8106 4.70619 29.8106 9.63994C29.8106 14.5737 25.7628 18.5733 20.7697 18.5733C18.5319 18.5733 16.484 17.7699 14.9053 16.4392Z",
        fill: "white"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4392C16.8492 14.8007 18.0818 12.3625 18.0818 9.63995C18.0818 6.91736 16.8492 4.47924 14.9053 2.8407C12.9614 4.47924 11.7288 6.91736 11.7288 9.63995C11.7288 12.3625 12.9614 14.8007 14.9053 16.4392Z",
        fill: "white"
      }
    )
  ] });
};
var MastercardIcon = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "30", height: "19", viewBox: "0 0 30 19", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4393C13.3266 17.77 11.2787 18.5733 9.04092 18.5733C4.04776 18.5733 0 14.5737 0 9.64C0 4.70625 4.04776 0.706665 9.04092 0.706665C11.2787 0.706665 13.3266 1.51 14.9053 2.84072C16.484 1.51 18.5319 0.706665 20.7697 0.706665C25.7629 0.706665 29.8106 4.70625 29.8106 9.64C29.8106 14.5737 25.7629 18.5733 20.7697 18.5733C18.5319 18.5733 16.484 17.77 14.9053 16.4393Z",
        fill: "#ED0006"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4393C16.8492 14.8007 18.0818 12.3626 18.0818 9.64C18.0818 6.91739 16.8492 4.47925 14.9053 2.84072C16.484 1.50999 18.5319 0.706665 20.7697 0.706665C25.7628 0.706665 29.8106 4.70625 29.8106 9.64C29.8106 14.5737 25.7628 18.5733 20.7697 18.5733C18.5319 18.5733 16.484 17.77 14.9053 16.4393Z",
        fill: "#F9A000"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M14.9053 16.4393C16.8492 14.8008 18.0818 12.3627 18.0818 9.64007C18.0818 6.91748 16.8492 4.47936 14.9053 2.84082C12.9614 4.47936 11.7288 6.91748 11.7288 9.64007C11.7288 12.3627 12.9614 14.8008 14.9053 16.4393Z",
        fill: "#FF5E00"
      }
    )
  ] });
};
var styles12 = sortCx({
  // Normal
  transparent: {
    root: "bg-black/10 bg-linear-to-br from-white/30 to-transparent backdrop-blur-[6px] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "transparent-gradient": {
    root: "bg-black/10 bg-linear-to-br from-white/30 to-transparent backdrop-blur-[6px] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "brand-dark": {
    root: "bg-linear-to-tr from-brand-900 to-brand-700 before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "brand-light": {
    root: "bg-brand-100 before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-black/10 before:ring-inset",
    company: "text-neutral-700",
    footerText: "text-neutral-700",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white"
  },
  "gray-dark": {
    root: "bg-linear-to-tr from-neutral-900 to-neutral-700 before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "gray-light": {
    root: "bg-neutral-100 before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-black/10 before:ring-inset",
    company: "text-neutral-700",
    footerText: "text-neutral-700",
    paypassIcon: "text-neutral-400",
    cardTypeRoot: "bg-white"
  },
  // Strip
  "transparent-strip": {
    root: "bg-linear-to-br from-white/30 to-transparent backdrop-blur-[6px] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "gray-strip": {
    root: "bg-neutral-100 before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-neutral-700",
    footerText: "text-white",
    paypassIcon: "text-neutral-400",
    cardTypeRoot: "bg-white/10"
  },
  "gradient-strip": {
    root: "bg-linear-to-b from-[#A5C0EE] to-[#FBC5EC] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "salmon-strip": {
    root: "bg-[#F4D9D0] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-neutral-700",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  // Vertical strip
  "gray-strip-vertical": {
    root: "bg-linear-to-br from-white/30 to-transparent before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-neutral-400",
    cardTypeRoot: "bg-white/10"
  },
  "gradient-strip-vertical": {
    root: "bg-linear-to-b from-[#FBC2EB] to-[#A18CD1] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  },
  "salmon-strip-vertical": {
    root: "bg-[#F4D9D0] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-white/30 before:ring-inset",
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10"
  }
});
var STRIP_TYPES = ["transparent-strip", "gray-strip", "gradient-strip", "salmon-strip"];
var VERTICAL_STRIP_TYPES = ["gray-strip-vertical", "gradient-strip-vertical", "salmon-strip-vertical"];
var CARD_WITH_COLOR_LOGO = ["brand-dark", "brand-light", "gray-dark", "gray-light"];
var calculateScale = (desiredWidth, originalWidth, originalHeight) => {
  const scale = desiredWidth / originalWidth;
  const scaledWidth = originalWidth * scale;
  const scaledHeight = originalHeight * scale;
  return {
    scale: scale.toFixed(4),
    // Scale rounded to 4 decimal places
    scaledWidth: scaledWidth.toFixed(2),
    // Width rounded to 2 decimal places
    scaledHeight: scaledHeight.toFixed(2)
    // Height rounded to 2 decimal places
  };
};
var CreditCard = ({
  company = "Untitled.",
  cardNumber = "1234 1234 1234 1234",
  cardHolder = "OLIVIA RHYE",
  cardExpiration = "06/28",
  type = "brand-dark",
  className,
  width
}) => {
  const originalWidth = 316;
  const originalHeight = 190;
  const { scale, scaledWidth, scaledHeight } = React3.useMemo(() => {
    if (!width)
      return {
        scale: 1,
        scaledWidth: originalWidth,
        scaledHeight: originalHeight
      };
    return calculateScale(width, originalWidth, originalHeight);
  }, [width]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      style: {
        width: `${scaledWidth}px`,
        height: `${scaledHeight}px`
      },
      className: cx("relative flex", className),
      children: /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          style: {
            transform: `scale(${scale})`,
            width: `${originalWidth}px`,
            height: `${originalHeight}px`
          },
          className: cx("absolute top-0 left-0 flex origin-top-left flex-col justify-between overflow-hidden rounded-2xl p-4", styles12[type].root),
          children: [
            STRIP_TYPES.includes(type) && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-neutral-800" }),
            VERTICAL_STRIP_TYPES.includes(type) && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-none absolute inset-y-0 right-22 left-0 z-0 bg-neutral-800" }),
            type === "transparent-gradient" && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "absolute -top-4 -left-4 grid grid-cols-2 blur-3xl", children: [
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "size-20 rounded-tl-full bg-pink-500 opacity-30 mix-blend-normal" }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "size-20 rounded-tr-full bg-orange-500 opacity-50 mix-blend-normal" }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "size-20 rounded-bl-full bg-blue-500 opacity-30 mix-blend-normal" }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "bg-green-500 size-20 rounded-br-full opacity-30 mix-blend-normal" })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative flex items-start justify-between px-1 pt-1", children: [
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("text-md leading-[normal] font-semibold", styles12[type].company), children: company }),
              /* @__PURE__ */ jsxRuntime.jsx(PaypassIcon, { className: styles12[type].paypassIcon })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative flex items-end justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-col gap-2", children: [
                /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "p",
                    {
                      style: {
                        wordBreak: "break-word"
                      },
                      className: cx("text-xs leading-snug font-semibold tracking-[0.6px] uppercase", styles12[type].footerText),
                      children: cardHolder
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "p",
                    {
                      className: cx(
                        "ml-auto text-right text-xs leading-[normal] font-semibold tracking-[0.6px] tabular-nums",
                        styles12[type].footerText
                      ),
                      children: cardExpiration
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("text-md leading-[normal] font-semibold tracking-[1px] tabular-nums", styles12[type].footerText), children: [
                  cardNumber,
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "pointer-events-none invisible inline-block w-0 max-w-0 opacity-0", children: "1" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("flex h-8 w-11.5 shrink-0 items-center justify-center rounded", styles12[type].cardTypeRoot), children: CARD_WITH_COLOR_LOGO.includes(type) ? /* @__PURE__ */ jsxRuntime.jsx(MastercardIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(MastercardIconWhite, {}) })
            ] })
          ]
        }
      )
    }
  );
};
var Step1CheckEmail = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "flex min-h-screen flex-1 overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-90 flex-col gap-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-6 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(FeaturedIcon, { icon: icons.Mail01, color: "gray", theme: "modern", size: "lg" }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2 md:gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold text-primary md:text-display-xs", children: "Check your email" }),
        /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "text-md text-tertiary", children: [
          "We sent a verification link to",
          " ",
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-medium", children: "olivia@untitledui.com" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col", children: /* @__PURE__ */ jsxRuntime.jsx(Button, { type: "submit", size: "lg", children: "Enter code manually" }) }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center gap-1 text-center", children: /* @__PURE__ */ jsxRuntime.jsx(
      Button,
      {
        color: "link-gray",
        size: "md",
        href: "#",
        className: "mx-auto",
        iconLeading: icons.ArrowLeft,
        children: "Back to log in"
      }
    ) })
  ] }) });
};
var Step1ForgotPassword = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "min-h-screen overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto flex w-full max-w-90 flex-col gap-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-6 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(FeaturedIcon, { icon: icons.Key01, color: "gray", theme: "modern", size: "lg" }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2 md:gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold text-primary md:text-display-xs", children: "Forgot password?" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "self-stretch text-md text-tertiary", children: "No worries, we'll send you reset instructions." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(
      Form,
      {
        onSubmit: (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.currentTarget));
          console.log("Form data:", data);
        },
        className: "flex flex-col gap-6",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            Input,
            {
              isRequired: true,
              hideRequiredIndicator: true,
              label: "Email",
              type: "email",
              name: "email",
              placeholder: "Enter your email",
              size: "lg"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col gap-4", children: /* @__PURE__ */ jsxRuntime.jsx(Button, { type: "submit", size: "lg", children: "Reset password" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center gap-1 text-center", children: /* @__PURE__ */ jsxRuntime.jsx(
      Button,
      {
        size: "md",
        color: "link-gray",
        href: "#",
        className: "mx-auto",
        iconLeading: icons.ArrowLeft,
        children: "Back to log in"
      }
    ) })
  ] }) });
};
var CreditCardIllustration = ({
  size = "lg",
  ...otherProps
}) => {
  const Pattern = sizes9[size];
  return /* @__PURE__ */ jsxRuntime.jsx(Pattern, { ...otherProps });
};
var sm2 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.AlertCircle, { className: "size-6" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-29.5 w-38", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 152 118",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "21", cy: "5", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "18", cy: "109", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "145", cy: "35", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "134", cy: "8", r: "4", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "76", cy: "52", r: "52", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#credit-card-shadow-sm)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M18 18C18 14.6863 20.6863 12 24 12H127C130.314 12 133 14.6863 133 18V78C133 81.3137 130.314 84 127 84H24C20.6863 84 18 81.3137 18 78V18Z",
                fill: "url(#credit-card-gradient-sm)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M127 11.75C130.452 11.75 133.25 14.5482 133.25 18V78C133.25 81.4518 130.452 84.25 127 84.25H24C20.5482 84.25 17.75 81.4518 17.75 78V18C17.75 14.5482 20.5482 11.75 24 11.75H127Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M28 28C28 26.8954 28.8954 26 30 26H46C47.1046 26 48 26.8954 48 28V39C48 40.1046 47.1046 41 46 41H30C28.8954 41 28 40.1046 28 39V28Z",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "114.667",
                cy: "32.3335",
                r: "8.33333",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "104.667",
                cy: "32.3333",
                r: "8.33333",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M28 73.6667C28 72.7462 28.7462 72 29.6667 72H46.3333C47.2538 72 48 72.7462 48 73.6667C48 74.5871 47.2538 75.3333 46.3333 75.3333H29.6667C28.7462 75.3333 28 74.5871 28 73.6667Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M53 73.6667C53 72.7462 53.7462 72 54.6667 72H71.3333C72.2538 72 73 72.7462 73 73.6667C73 74.5871 72.2538 75.3333 71.3333 75.3333H54.6667C53.7462 75.3333 53 74.5871 53 73.6667Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M78 73.6667C78 72.7462 78.7462 72 79.6667 72H96.3333C97.2538 72 98 72.7462 98 73.6667C98 74.5871 97.2538 75.3333 96.3333 75.3333H79.6667C78.7462 75.3333 78 74.5871 78 73.6667Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M103 73.6667C103 72.7462 103.746 72 104.667 72H121.333C122.254 72 123 72.7462 123 73.6667C123 74.5871 122.254 75.3333 121.333 75.3333H104.667C103.746 75.3333 103 74.5871 103 73.6667Z",
                className: "fill-utility-neutral-300"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "credit-card-shadow-sm",
                x: "0.833333",
                y: "11.5",
                width: "149.333",
                height: "106.333",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "3.33333",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-sm-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "6.66667" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "3.33333" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "credit-card-shadow-sm-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "3.33333",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-sm-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "16.6667" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "10" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "credit-card-shadow-sm-effect1",
                      result: "credit-card-shadow-sm-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "credit-card-shadow-sm-effect2",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "credit-card-gradient-sm",
                x1: "22.0049",
                y1: "83.1477",
                x2: "19.9135",
                y2: "17.2505",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute inset-x-13 bottom-2 z-10 flex size-12 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var md2 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.AlertCircle, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-35.75 w-45", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 180 143",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "90", cy: "64", r: "64", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "24", cy: "6", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "21", cy: "112", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "164", cy: "36", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "153", cy: "9", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#credit-card-shadow-md)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M21 22C21 18.6863 23.6863 16 27 16H153C156.314 16 159 18.6863 159 22V96C159 99.3137 156.314 102 153 102H27C23.6863 102 21 99.3137 21 96V22Z",
                fill: "url(#credit-card-gradient-md)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M153 15.75C156.452 15.75 159.25 18.5482 159.25 22V96C159.25 99.4518 156.452 102.25 153 102.25H27C23.5482 102.25 20.75 99.4518 20.75 96V22C20.75 18.5482 23.5482 15.75 27 15.75H153Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M33 38C33 36.8954 33.8954 36 35 36H55C56.1046 36 57 36.8954 57 38V52C57 53.1046 56.1046 54 55 54H35C33.8954 54 33 53.1046 33 52V38Z",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "137",
                cy: "42",
                r: "10",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "125",
                cy: "42",
                r: "10",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M33 89C33 87.8954 33.8954 87 35 87H55C56.1046 87 57 87.8954 57 89C57 90.1046 56.1046 91 55 91H35C33.8954 91 33 90.1046 33 89Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M63 89C63 87.8954 63.8954 87 65 87H85C86.1046 87 87 87.8954 87 89C87 90.1046 86.1046 91 85 91H65C63.8954 91 63 90.1046 63 89Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M93 89C93 87.8954 93.8954 87 95 87H115C116.105 87 117 87.8954 117 89C117 90.1046 116.105 91 115 91H95C93.8954 91 93 90.1046 93 89Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M123 89C123 87.8954 123.895 87 125 87H145C146.105 87 147 87.8954 147 89C147 90.1046 146.105 91 145 91H125C123.895 91 123 90.1046 123 89Z",
                className: "fill-utility-neutral-300"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "credit-card-shadow-md",
                x: "0.5",
                y: "15.5",
                width: "179",
                height: "127",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-md-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "credit-card-shadow-md-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-md-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "credit-card-shadow-md-effect1",
                      result: "credit-card-shadow-md-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-md-effect3"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "credit-card-shadow-md-effect2",
                      result: "credit-card-shadow-md-effect3"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "credit-card-shadow-md-effect3",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "credit-card-gradient-md",
                x1: "25.8058",
                y1: "100.982",
                x2: "23.3193",
                y2: "22.2707",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-3 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var lg = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.AlertCircle, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-41.75 w-55", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 220 167",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "110", cy: "80", r: "80", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "18", cy: "12", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "198", cy: "142", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "25", cy: "138", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "210", cy: "46", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "191", cy: "11", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#credit-card-shadow-lg)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M27 28C27 24.6863 29.6863 22 33 22H187C190.314 22 193 24.6863 193 28V120C193 123.314 190.314 126 187 126H33C29.6863 126 27 123.314 27 120V28Z",
                fill: "url(#credit-card-gradient-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M187 21.75C190.452 21.75 193.25 24.5482 193.25 28V120C193.25 123.452 190.452 126.25 187 126.25H33C29.5482 126.25 26.75 123.452 26.75 120V28C26.75 24.5482 29.5482 21.75 33 21.75H187Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M41.0698 48.186C41.0698 47.0815 41.9653 46.186 43.0698 46.186H68.0931C69.1977 46.186 70.0931 47.0815 70.0931 48.186V65.9535C70.0931 67.058 69.1977 67.9535 68.0931 67.9535H43.0698C41.9653 67.9535 41.0698 67.058 41.0698 65.9535V48.186Z",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "166.837",
                cy: "53.4419",
                r: "12.093",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "152.325",
                cy: "53.4419",
                r: "12.093",
                className: "fill-utility-neutral-200"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M41.0698 110.279C41.0698 108.943 42.1527 107.86 43.4884 107.86H67.6745C69.0102 107.86 70.0931 108.943 70.0931 110.279C70.0931 111.615 69.0102 112.698 67.6745 112.698H43.4884C42.1527 112.698 41.0698 111.615 41.0698 110.279Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M77.3489 110.279C77.3489 108.943 78.4317 107.86 79.7675 107.86H103.954C105.289 107.86 106.372 108.943 106.372 110.279C106.372 111.615 105.289 112.698 103.954 112.698H79.7675C78.4317 112.698 77.3489 111.615 77.3489 110.279Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M113.628 110.279C113.628 108.943 114.711 107.86 116.047 107.86H140.233C141.568 107.86 142.651 108.943 142.651 110.279C142.651 111.615 141.568 112.698 140.233 112.698H116.047C114.711 112.698 113.628 111.615 113.628 110.279Z",
                className: "fill-utility-neutral-300"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M149.907 110.279C149.907 108.943 150.99 107.86 152.326 107.86H176.512C177.847 107.86 178.93 108.943 178.93 110.279C178.93 111.615 177.847 112.698 176.512 112.698H152.326C150.99 112.698 149.907 111.615 149.907 110.279Z",
                className: "fill-utility-neutral-300"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "credit-card-shadow-lg",
                x: "6.5",
                y: "21.5",
                width: "207",
                height: "145",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-lg-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "credit-card-shadow-lg-effect1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-lg-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "credit-card-shadow-lg-effect1",
                      result: "credit-card-shadow-lg-effect2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "credit-card-shadow-lg-effect3"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "credit-card-shadow-lg-effect2",
                      result: "credit-card-shadow-lg-effect3"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "credit-card-shadow-lg-effect3",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "credit-card-gradient-lg",
                x1: "32.7809",
                y1: "124.769",
                x2: "29.758",
                y2: "29.5842",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-5 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var sizes9 = {
  sm: sm2,
  md: md2,
  lg
};
var ImageCropper = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(ReactCrop__default.default, { ...props, className: cx("rounded-lg", props.className) });
};
var Img = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "img",
    {
      ...props,
      alt: props.alt || "Image to be cropped",
      className: cx("size-full object-contain object-center transition-all duration-200 ease-linear", props.className)
    }
  );
};
var Cropper = ImageCropper;
Cropper.Img = Img;
var GoogleLogo = ({ colorful, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z",
        fill: colorful ? "#4285F4" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M12.24 24.0008C15.4764 24.0008 18.2058 22.9382 20.1944 21.1039L16.3274 18.1055C15.2516 18.8375 13.8626 19.252 12.2444 19.252C9.11376 19.252 6.45934 17.1399 5.50693 14.3003H1.51648V17.3912C3.55359 21.4434 7.70278 24.0008 12.24 24.0008Z",
        fill: colorful ? "#34A853" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M5.50253 14.3003C4.99987 12.8099 4.99987 11.1961 5.50253 9.70575V6.61481H1.51649C-0.18551 10.0056 -0.18551 14.0004 1.51649 17.3912L5.50253 14.3003Z",
        fill: colorful ? "#FBBC04" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M12.24 4.74966C13.9508 4.7232 15.6043 5.36697 16.8433 6.54867L20.2694 3.12262C18.1 1.0855 15.2207 -0.034466 12.24 0.000808666C7.70277 0.000808666 3.55359 2.55822 1.51648 6.61481L5.50252 9.70575C6.45052 6.86173 9.10935 4.74966 12.24 4.74966Z",
        fill: colorful ? "#EA4335" : "currentColor"
      }
    )
  ] });
};
var FigmaLogo = ({ colorful, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M8.00006 24.0001C10.2081 24.0001 12.0001 22.208 12.0001 20V16H8.00006C5.79205 16 4 17.792 4 20C4 22.208 5.79205 24.0001 8.00006 24.0001Z",
        fill: colorful ? "#24CB71" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M4 12C4 9.79203 5.79205 8 8.00006 8H12.0001V16H8.00006C5.79205 16.0001 4 14.208 4 12Z", fill: colorful ? "#874FFF" : "currentColor" }),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M4 4.00003C4 1.79203 5.79205 0 8.00006 0H12.0001V7.99997H8.00006C5.79205 7.99997 4 6.20803 4 4.00003Z",
        fill: colorful ? "#FF3737" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M12 0H16.0001C18.2081 0 20.0001 1.79203 20.0001 4.00003C20.0001 6.20803 18.2081 7.99997 16.0001 7.99997H12V0Z",
        fill: colorful ? "#FF7237" : "currentColor"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M20.0001 12C20.0001 14.208 18.2081 16.0001 16.0001 16.0001C13.792 16.0001 12 14.208 12 12C12 9.79203 13.792 8 16.0001 8C18.2081 8 20.0001 9.79203 20.0001 12Z",
        fill: colorful ? "#00B6FF" : "currentColor"
      }
    )
  ] });
};
var FigmaLogoOutlined = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M8.25 2C7.51349 2 6.81155 2.28629 6.29747 2.78895C5.78414 3.29087 5.5 3.96677 5.5 4.66667C5.5 5.36657 5.78414 6.04247 6.29747 6.54438C6.81155 7.04705 7.51349 7.33333 8.25 7.33333H11V2H8.25ZM13 2V7.33333H15.75C16.1142 7.33333 16.4744 7.26316 16.8097 7.12736C17.145 6.99157 17.4482 6.79311 17.7025 6.54438C17.9569 6.29571 18.1574 6.00171 18.2938 5.67977C18.4301 5.35788 18.5 5.0137 18.5 4.66667C18.5 4.31964 18.4301 3.97545 18.2938 3.65356C18.1574 3.33162 17.9569 3.03763 17.7025 2.78895C17.4482 2.54022 17.145 2.34177 16.8097 2.20598C16.4744 2.07017 16.1142 2 15.75 2H13ZM18.6884 8.33334C18.8324 8.22191 18.9702 8.10211 19.1008 7.9744C19.5429 7.54211 19.8948 7.02769 20.1353 6.45991C20.3759 5.89208 20.5 5.28266 20.5 4.66667C20.5 4.05067 20.3759 3.44126 20.1353 2.87342C19.8948 2.30564 19.5429 1.79122 19.1008 1.35894C18.6587 0.926696 18.1351 0.584984 17.5605 0.352241C16.9858 0.119512 16.3707 0 15.75 0H8.25C6.99738 0 5.79167 0.486331 4.89923 1.35894C4.00603 2.23228 3.5 3.42165 3.5 4.66667C3.5 5.91169 4.00603 7.10105 4.89923 7.9744C5.03021 8.10247 5.16794 8.22222 5.31158 8.33333C5.16794 8.44445 5.03021 8.5642 4.89923 8.69227C4.00603 9.56562 3.5 10.755 3.5 12C3.5 13.245 4.00603 14.4344 4.89923 15.3077C5.03022 15.4358 5.16795 15.5556 5.31159 15.6667C5.16795 15.7778 5.03022 15.8975 4.89923 16.0256C4.00603 16.899 3.5 18.0883 3.5 19.3333C3.5 20.5784 4.00603 21.7677 4.89923 22.6411C5.79167 23.5137 6.99738 24 8.25 24C9.5026 24 10.7083 23.5137 11.6008 22.6411C12.494 21.7677 13 20.5784 13 19.3333V15.8051C13.2922 16.0089 13.6073 16.1799 13.9395 16.3144C14.5142 16.5472 15.1293 16.6667 15.75 16.6667C16.3707 16.6667 16.9858 16.5472 17.5605 16.3144C18.1351 16.0817 18.6587 15.74 19.1008 15.3077C19.5429 14.8754 19.8948 14.361 20.1353 13.7932C20.3759 13.2254 20.5 12.616 20.5 12C20.5 11.384 20.3759 10.7746 20.1353 10.2068C19.8948 9.63898 19.5429 9.12456 19.1008 8.69227C18.9702 8.56456 18.8324 8.44476 18.6884 8.33334ZM11 14.6667V9.33333H8.25C7.51349 9.33333 6.81155 9.61962 6.29747 10.1223C5.78414 10.6242 5.5 11.3001 5.5 12C5.5 12.6999 5.78414 13.3758 6.29747 13.8777C6.81155 14.3804 7.51349 14.6667 8.25 14.6667H11ZM11 16.6667H8.25C7.51349 16.6667 6.81155 16.953 6.29747 17.4556C5.78414 17.9575 5.5 18.6334 5.5 19.3333C5.5 20.0332 5.78414 20.7091 6.29747 21.2111C6.81155 21.7137 7.51349 22 8.25 22C8.98651 22 9.6884 21.7137 10.2025 21.2111C10.7159 20.7091 11 20.0332 11 19.3333V16.6667ZM15.75 9.33333C15.3858 9.33333 15.0256 9.4035 14.6903 9.53931C14.355 9.6751 14.0518 9.87356 13.7975 10.1223C13.5431 10.371 13.3426 10.665 13.2062 10.9869C13.0699 11.3088 13 11.653 13 12C13 12.347 13.0699 12.6912 13.2062 13.0131C13.3426 13.335 13.5431 13.629 13.7975 13.8777C14.0518 14.1264 14.355 14.3249 14.6903 14.4607C15.0256 14.5965 15.3858 14.6667 15.75 14.6667C16.1142 14.6667 16.4744 14.5965 16.8097 14.4607C17.145 14.3249 17.4482 14.1264 17.7025 13.8777C17.9569 13.629 18.1574 13.335 18.2938 13.0131C18.4301 12.6912 18.5 12.347 18.5 12C18.5 11.653 18.4301 11.3088 18.2938 10.9869C18.1574 10.665 17.9569 10.371 17.7025 10.1223C17.4482 9.87356 17.145 9.6751 16.8097 9.53931C16.4744 9.4035 16.1142 9.33333 15.75 9.33333Z",
      fill: "currentColor"
    }
  ) });
};
var DribbleLogo = ({ colorful, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M12 23.625C18.4203 23.625 23.625 18.4203 23.625 12C23.625 5.57969 18.4203 0.375 12 0.375C5.57969 0.375 0.375 5.57969 0.375 12C0.375 18.4203 5.57969 23.625 12 23.625Z",
        fill: colorful ? "#EA4C89" : "none"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M12 0C5.37527 0 0 5.37527 0 12C0 18.6248 5.37527 24 12 24C18.6117 24 24 18.6248 24 12C24 5.37527 18.6117 0 12 0ZM19.9262 5.53145C21.3579 7.27549 22.217 9.50107 22.243 11.9089C21.9046 11.8439 18.5206 11.154 15.1106 11.5835C15.0325 11.4143 14.9675 11.2321 14.8894 11.0499C14.6811 10.5554 14.4469 10.0477 14.2126 9.56618C17.9869 8.0304 19.705 5.81779 19.9262 5.53145ZM12 1.77007C14.603 1.77007 16.9848 2.74621 18.7939 4.34707C18.6117 4.60738 17.0629 6.67679 13.4186 8.04338C11.7397 4.95878 9.87855 2.43384 9.5922 2.04338C10.3601 1.86117 11.1671 1.77007 12 1.77007ZM7.63995 2.73319C7.91325 3.09761 9.73538 5.63558 11.4404 8.65508C6.65076 9.9306 2.42083 9.90458 1.96529 9.90458C2.62907 6.72885 4.77657 4.08676 7.63995 2.73319ZM1.74404 12.0131C1.74404 11.9089 1.74404 11.8048 1.74404 11.7007C2.18655 11.7136 7.15835 11.7787 12.2733 10.243C12.5727 10.8156 12.846 11.4013 13.1063 11.9869C12.9761 12.026 12.8329 12.0651 12.7028 12.1041C7.41865 13.8091 4.60738 18.4685 4.3731 18.859C2.7462 17.0499 1.74404 14.6421 1.74404 12.0131ZM12 22.256C9.6312 22.256 7.44469 21.449 5.71367 20.0954C5.89588 19.718 7.97827 15.7094 13.757 13.692C13.783 13.679 13.7961 13.679 13.8221 13.666C15.2668 17.4013 15.8525 20.5379 16.0087 21.436C14.7722 21.9696 13.4186 22.256 12 22.256ZM17.7136 20.4989C17.6096 19.8742 17.0629 16.8807 15.7223 13.1974C18.9371 12.6898 21.7484 13.5228 22.0998 13.6399C21.6573 16.4902 20.0173 18.9501 17.7136 20.4989Z",
        fill: colorful ? "#C32361" : "currentColor"
      }
    )
  ] });
};
var FacebookLogo = ({ colorful, ...props }) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z",
      fill: colorful ? "#1877F2" : "currentColor"
    }
  ) });
};
var AppleLogo = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      d: "M20.8426 17.1449C20.5099 17.9135 20.1161 18.6211 19.6598 19.2715C19.0379 20.1583 18.5286 20.7721 18.1362 21.113C17.5278 21.6724 16.876 21.959 16.178 21.9753C15.6769 21.9753 15.0726 21.8327 14.3691 21.5434C13.6634 21.2555 13.0148 21.113 12.4218 21.113C11.7998 21.113 11.1328 21.2555 10.4193 21.5434C9.70475 21.8327 9.1291 21.9834 8.68898 21.9984C8.01963 22.0269 7.35246 21.7322 6.6865 21.113C6.26145 20.7422 5.7298 20.1067 5.09291 19.2063C4.40957 18.2449 3.84778 17.13 3.40766 15.8589C2.9363 14.486 2.70001 13.1565 2.70001 11.8694C2.70001 10.3951 3.01859 9.12345 3.65671 8.05784C4.15821 7.20191 4.82539 6.52672 5.66041 6.03105C6.49543 5.53539 7.39768 5.2828 8.36931 5.26664C8.90096 5.26664 9.59815 5.43109 10.4645 5.75429C11.3285 6.07858 11.8832 6.24303 12.1264 6.24303C12.3083 6.24303 12.9245 6.05074 13.9692 5.66738C14.9571 5.31186 15.7909 5.16466 16.474 5.22264C18.3249 5.37202 19.7155 6.10167 20.6403 7.41619C18.9849 8.4192 18.1661 9.82403 18.1824 11.6262C18.1973 13.03 18.7065 14.1981 19.7074 15.1256C20.1609 15.5561 20.6675 15.8888 21.231 16.1251C21.1088 16.4795 20.9798 16.819 20.8426 17.1449ZM16.5976 0.440369C16.5976 1.54062 16.1956 2.56792 15.3944 3.51878C14.4275 4.64917 13.258 5.30236 11.9898 5.19929C11.9737 5.06729 11.9643 4.92837 11.9643 4.78239C11.9643 3.72615 12.4241 2.59576 13.2407 1.67152C13.6483 1.20356 14.1668 0.814453 14.7955 0.504058C15.4229 0.198295 16.0164 0.0292007 16.5745 0.000244141C16.5908 0.147331 16.5976 0.294426 16.5976 0.440355V0.440369Z",
      fill: "currentColor"
    }
  ) });
};
var TwitterLogo = (props) => {
  return /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", ...props, children: /* @__PURE__ */ jsxRuntime.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M15.9455 23L10.396 15.0901L3.44886 23H0.509766L9.09209 13.2311L0.509766 1H8.05571L13.286 8.45502L19.8393 1H22.7784L14.5943 10.3165L23.4914 23H15.9455ZM19.2185 20.77H17.2398L4.71811 3.23H6.6971L11.7121 10.2532L12.5793 11.4719L19.2185 20.77Z",
      fill: "currentColor"
    }
  ) });
};
var styles13 = sortCx({
  common: {
    root: "group disabled:stroke-fg-disabled disabled:text-fg-disabled disabled:*:text-fg-disabled relative inline-flex h-max cursor-pointer items-center justify-center font-semibold whitespace-nowrap outline-focus-ring transition duration-100 ease-linear before:absolute focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed",
    icon: "pointer-events-none shrink-0 transition-inherit-all"
  },
  sizes: {
    md: {
      root: "gap-2 rounded-lg px-3.5 py-2.5 text-sm before:rounded-[7px] data-icon-only:p-3",
      icon: "size-4"
    },
    lg: {
      root: "gap-2.5 rounded-lg px-4 py-2.5 text-md before:rounded-[7px] data-icon-only:p-3",
      icon: "size-5"
    }
  },
  colors: {
    gray: {
      root: "bg-primary text-secondary shadow-xs-skeuomorphic ring-1 ring-primary ring-inset hover:bg-primary_hover hover:text-secondary_hover",
      icon: "text-fg-quaternary group-hover:text-fg-quaternary_hover"
    },
    black: {
      root: "bg-black text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%",
      icon: ""
    },
    facebook: {
      root: "bg-[#1877F2] text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0% hover:bg-[#0C63D4]",
      icon: ""
    },
    dribble: {
      root: "bg-[#EA4C89] text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0% hover:bg-[#E62872]",
      icon: ""
    }
  }
});
var SocialButton = ({
  size = "lg",
  theme = "brand",
  social,
  className,
  children,
  disabled,
  ...otherProps
}) => {
  const href = "href" in otherProps ? otherProps.href : void 0;
  const Component = href ? reactAriaComponents.Link : reactAriaComponents.Button;
  const isIconOnly = !children;
  const socialToColor = {
    google: "gray",
    facebook: "facebook",
    apple: "black",
    twitter: "black",
    figma: "black",
    dribble: "dribble"
  };
  const colorStyles = theme === "brand" ? styles13.colors[socialToColor[social]] : styles13.colors.gray;
  const logos = {
    google: GoogleLogo,
    facebook: FacebookLogo,
    apple: AppleLogo,
    twitter: TwitterLogo,
    figma: theme === "gray" ? FigmaLogoOutlined : FigmaLogo,
    dribble: DribbleLogo
  };
  const Logo = logos[social];
  let props = {};
  if (href) {
    props = {
      ...otherProps,
      href: disabled ? void 0 : href,
      // Since anchor elements do not support the `disabled` attribute and state,
      // we need to specify `data-rac` and `data-disabled` in order to be able
      // to use the `disabled:` selector in classes.
      ...disabled ? { "data-rac": true, "data-disabled": true } : {}
    };
  } else {
    props = {
      ...otherProps,
      type: otherProps.type || "button",
      isDisabled: disabled
    };
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Component,
    {
      isDisabled: disabled,
      ...props,
      "data-icon-only": isIconOnly ? true : void 0,
      className: cx(
        styles13.common.root,
        styles13.sizes[size].root,
        colorStyles.root,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          Logo,
          {
            className: cx(
              styles13.common.icon,
              styles13.sizes[size].icon,
              theme === "gray" ? colorStyles.icon : theme === "brand" && (social === "facebook" || social === "apple" || social === "twitter") ? "text-white" : theme === "color" && (social === "apple" || social === "twitter") ? "text-alpha-black" : ""
            ),
            colorful: theme === "brand" && (social === "google" || social === "figma") || theme === "color" && (social === "google" || social === "facebook" || social === "figma" || social === "dribble") || void 0
          }
        ),
        children
      ]
    }
  );
};
var LoginCardCombined = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "min-h-screen bg-primary px-4 py-12 sm:bg-secondary md:px-8 md:pt-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex w-full flex-col gap-6 bg-primary sm:mx-auto sm:max-w-110 sm:rounded-2xl sm:px-10 sm:py-8 sm:shadow-sm", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-6 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(UntitledLogoMinimal, { className: "size-8" }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2 md:gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold text-primary md:text-display-xs", children: "Welcome back" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-tertiary", children: "Please enter your details." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(
      Form,
      {
        onSubmit: (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.currentTarget));
          console.log("Form data:", data);
        },
        className: "flex flex-col gap-6",
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-5", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                isRequired: true,
                type: "email",
                name: "email",
                placeholder: "Enter your email",
                size: "lg"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                isRequired: true,
                type: "password",
                name: "password",
                size: "lg",
                placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                inputClassName: "placeholder:text-placeholder/50"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center", children: [
            /* @__PURE__ */ jsxRuntime.jsx(Checkbox, { label: "Remember for 30 days", name: "remember" }),
            /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "link-color", size: "md", href: "#", className: "ml-auto", children: "Forgot password" })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntime.jsx(Button, { type: "submit", size: "lg", children: "Sign in" }),
            /* @__PURE__ */ jsxRuntime.jsx(SocialButton, { social: "google", theme: "color", children: "Sign in with Google" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex justify-center gap-1 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-tertiary", children: "Don't have an account?" }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "link-color", size: "md", href: "#", children: "Sign up" })
    ] })
  ] }) });
};
var BoxIllustration = ({ size = "lg", ...otherProps }) => {
  const Pattern = sizes10[size];
  return /* @__PURE__ */ jsxRuntime.jsx(Pattern, { ...otherProps });
};
var sm3 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-6" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-31.5 w-38", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 152 126", fill: "none", className: cx("size-full stroke-inherit text-inherit", svgClassName), children: [
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "76", cy: "60", r: "52", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "21", cy: "27", r: "5", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "18", cy: "111", r: "7", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "145", cy: "43", r: "7", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "134", cy: "16", r: "4", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#box-shadow-sm)", children: [
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M76.0006 92.1898L118 73.5312V20.375L76.3298 2L34 20.375V73.5312L76.0006 92.1898Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M118.5 73.8564L118.203 73.9883L76.2031 92.6465L76.001 92.7373L75.7979 92.6465L33.7969 73.9883L33.5 73.8564V20.0469L33.8008 19.916L76.1309 1.54102L76.3311 1.4541L76.5312 1.54297L118.202 19.918L118.5 20.0488V73.8564Z",
            className: "stroke-border-secondary_alt"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M76 38.0629V92.2344L34 73.5312V20.375L76 38.0629Z", className: "fill-utility-neutral-200" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M76.0008 38.0938V92.2344L118 73.5312V20.375L76.0008 38.0938Z", fill: "url(#box-gradient-sm)" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M76 38.0938L118 20.375L76.3298 2L34 20.375L76 38.0938Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M50.0781 13.3943L91.6722 31.4986L92.0523 44.7698L103.759 39.9395L103.405 26.5846L60.4847 8.88196L50.0781 13.3943Z",
            className: "fill-utility-neutral-200"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(
          "filter",
          {
            id: "box-shadow-sm",
            x: "19.875",
            y: "0.908508",
            width: "112.25",
            height: "118.626",
            filterUnits: "userSpaceOnUse",
            colorInterpolationFilters: "sRGB",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "0.984375", operator: "erode", in: "SourceAlpha", result: "box-shadow-sm-effect1" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "1.96875" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "0.984375" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "box-shadow-sm-effect1" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "2.625", operator: "erode", in: "SourceAlpha", result: "box-shadow-sm-effect2" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "5.25" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "2.625" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-sm-effect1", result: "box-shadow-sm-effect2" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "2.625", operator: "erode", in: "SourceAlpha", result: "box-shadow-sm-effect3" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "13.125" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "7.875" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-sm-effect2", result: "box-shadow-sm-effect3" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "box-shadow-sm-effect3", result: "shape" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "box-gradient-sm", x1: "97", y1: "20.375", x2: "128.011", y2: "74.9366", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "currentColor", className: "text-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "currentColor", className: "text-utility-neutral-200" })
        ] })
      ] })
    ] }),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute inset-x-13 bottom-2 z-10 flex size-12 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var md3 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-37 w-43", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 172 148", fill: "none", className: cx("size-full stroke-inherit text-inherit", svgClassName), children: [
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "86", cy: "74", r: "64", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "20", cy: "30", r: "6", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "17", cy: "122", r: "8", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "160", cy: "46", r: "8", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "149", cy: "19", r: "5", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#box-shadow-md)", children: [
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M86.0007 113.664L138 90.5625V24.75L86.4084 2L34 24.75V90.5625L86.0007 113.664Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M138.5 90.8877L138.203 91.0195L86.2041 114.12L86.001 114.211L85.7979 114.12L33.7969 91.0195L33.5 90.8877V24.4219L33.8008 24.291L86.209 1.54102L86.4102 1.4541L86.6104 1.54297L138.202 24.293L138.5 24.4238V90.8877Z",
            className: "stroke-border-secondary_alt"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M86 46.6493V113.719L34 90.5625V24.75L86 46.6493Z", className: "fill-utility-neutral-200" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M86.001 46.6875V113.719L138 90.5625V24.75L86.001 46.6875Z", fill: "url(#box-gradient-md)" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M86 46.6875L138 24.75L86.4084 2L34 24.75L86 46.6875Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M53.9062 16.1072L105.404 38.5221L105.874 54.9531L120.368 48.9727L119.93 32.438L66.7906 10.5205L53.9062 16.1072Z",
            className: "fill-utility-neutral-200"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(
          "filter",
          {
            id: "box-shadow-md",
            x: "16.75",
            y: "0.908508",
            width: "138.5",
            height: "146.349",
            filterUnits: "userSpaceOnUse",
            colorInterpolationFilters: "sRGB",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "1.21875", operator: "erode", in: "SourceAlpha", result: "box-shadow-md-effect1" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "2.4375" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.21875" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "box-shadow-md-effect1" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "3.25", operator: "erode", in: "SourceAlpha", result: "box-shadow-md-effect2" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "6.5" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "3.25" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-md-effect1", result: "box-shadow-md-effect2" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
              /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "3.25", operator: "erode", in: "SourceAlpha", result: "box-shadow-md-effect3" }),
              /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "16.25" }),
              /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "9.75" }),
              /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-md-effect2", result: "box-shadow-md-effect3" }),
              /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "box-shadow-md-effect3", result: "shape" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "box-gradient-md", x1: "112", y1: "24.75", x2: "150.395", y2: "92.3024", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "currentColor", className: "text-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "currentColor", className: "text-utility-neutral-200" })
        ] })
      ] })
    ] }),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-3 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var lg2 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-45.25 w-55", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 220 181", fill: "none", className: cx("size-full stroke-inherit text-inherit", svgClassName), children: [
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "110", cy: "90", r: "80", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "26", cy: "30", r: "8", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "198", cy: "136", r: "6", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "25", cy: "148", r: "10", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "210", cy: "56", r: "10", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "191", cy: "21", r: "7", className: "fill-utility-neutral-100" }),
      /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#box-shadow-lg)", children: [
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M110.001 139.432L174 111V30L110.503 2L46 30V111L110.001 139.432Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M174.5 111.325L174.203 111.457L110.204 139.889L110.001 139.979L109.798 139.889L45.7969 111.457L45.5 111.325V29.6719L45.8008 29.541L110.304 1.54102L110.504 1.4541L110.704 1.54297L174.202 29.543L174.5 29.6738V111.325Z",
            className: "stroke-border-secondary_alt"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M110 56.9531V139.5L46 111V30.0001L110 56.9531Z", className: "fill-utility-neutral-200" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M110.001 57V139.5L174 111V30L110.001 57Z", fill: "url(#box-gradient-lg)" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M110 57L174 30L110.503 2L46 30L110 57Z", className: "fill-utility-neutral-50" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M70.5 19.3627L133.882 46.9503L134.461 67.173L152.299 59.8125L151.759 39.4622L86.3577 12.4868L70.5 19.3627Z",
            className: "fill-utility-neutral-200"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
        /* @__PURE__ */ jsxRuntime.jsxs("filter", { id: "box-shadow-lg", x: "25", y: "0.908508", width: "170", height: "179.618", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
          /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
          /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "1.5", operator: "erode", in: "SourceAlpha", result: "box-shadow-lg-effect1" }),
          /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
          /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0" }),
          /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "box-shadow-lg-effect1" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
          /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "4", operator: "erode", in: "SourceAlpha", result: "box-shadow-lg-effect2" }),
          /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
          /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0" }),
          /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-lg-effect1", result: "box-shadow-lg-effect2" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
          /* @__PURE__ */ jsxRuntime.jsx("feMorphology", { radius: "4", operator: "erode", in: "SourceAlpha", result: "box-shadow-lg-effect3" }),
          /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
          /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
          /* @__PURE__ */ jsxRuntime.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0" }),
          /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "box-shadow-lg-effect2", result: "box-shadow-lg-effect3" }),
          /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "box-shadow-lg-effect3", result: "shape" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "box-gradient-lg", x1: "142", y1: "30", x2: "189.255", y2: "113.141", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ jsxRuntime.jsx("stop", { stopColor: "currentColor", className: "text-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "1", stopColor: "currentColor", className: "text-utility-neutral-200" })
        ] })
      ] })
    ] }),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-5 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var sizes10 = {
  sm: sm3,
  md: md3,
  lg: lg2
};
var CloudIllustration = ({
  size = "lg",
  ...otherProps
}) => {
  const Pattern = sizes11[size];
  return /* @__PURE__ */ jsxRuntime.jsx(Pattern, { ...otherProps });
};
var sm4 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.SearchLg, { className: "size-6" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-30 w-38", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 152 120",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "76", cy: "52", r: "52", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "21", cy: "19", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "18", cy: "109", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "145", cy: "35", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "134", cy: "8", r: "4", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#filter-01-sm)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M78.6 16C67.8273 16 58.2978 21.3233 52.4987 29.4829C50.605 29.0363 48.6301 28.8 46.6 28.8C32.4615 28.8 21 40.2615 21 54.4C21 68.5385 32.4615 80 46.6 80L110.6 80C122.971 80 133 69.9712 133 57.6C133 45.2288 122.971 35.2 110.6 35.2C109.721 35.2 108.854 35.2506 108.002 35.349C103.098 23.9677 91.7797 16 78.6 16Z",
                className: "fill-bg-secondary"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M78.6 15.5C67.7787 15.5 58.1927 20.7893 52.2864 28.9214C50.4555 28.5145 48.5525 28.3 46.6 28.3C32.1854 28.3 20.5 39.9854 20.5 54.4C20.5 68.8146 32.1854 80.5 46.6 80.5L110.6 80.5C123.247 80.5 133.5 70.2473 133.5 57.6C133.5 44.9527 123.247 34.7 110.6 34.7C109.828 34.7 109.065 34.7382 108.313 34.8128C103.256 23.4354 91.8553 15.5 78.6 15.5Z",
                className: "stroke-border-secondary_alt"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "ellipse",
              {
                cx: "46.6",
                cy: "54.3998",
                rx: "25.6",
                ry: "25.6",
                fill: "url(#cloud-gradient-01-sm)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "78.6", cy: "48", r: "32", fill: "url(#cloud-gradient-02-sm)" }),
            /* @__PURE__ */ jsxRuntime.jsx(
              "ellipse",
              {
                cx: "110.6",
                cy: "57.6002",
                rx: "22.4",
                ry: "22.4",
                fill: "url(#cloud-gradient-03-sm)"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "filter-01-sm",
                x: "0",
                y: "15",
                width: "154",
                height: "106",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-01-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect-01-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-02-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-02-sm", result: "effect-02-sm" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-03-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-02-sm", result: "effect-03-sm" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect-03-sm",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-01-sm",
                x1: "26.9429",
                y1: "37.4855",
                x2: "72.2",
                y2: "79.9998",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-02-sm",
                x1: "54.0286",
                y1: "26.8571",
                x2: "110.6",
                y2: "80",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-03-sm",
                x1: "93.4",
                y1: "42.8002",
                x2: "133",
                y2: "80.0002",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute inset-x-13 bottom-2 z-10 flex size-12 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var md4 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.SearchLg, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-32 w-43", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 182 137",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "91", cy: "64", r: "64", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "25", cy: "20", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "22", cy: "112", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "165", cy: "36", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "154", cy: "9", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#filter-01-md)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M93 16C79.534 16 67.6222 22.6541 60.3733 32.8536C58.0062 32.2954 55.5376 32 53 32C35.3269 32 21 46.3269 21 64C21 81.6731 35.3269 96 53 96H133C148.464 96 161 83.464 161 68C161 52.536 148.464 40 133 40C131.902 40 130.818 40.0633 129.752 40.1863C123.623 25.9596 109.475 16 93 16Z",
                className: "fill-bg-secondary"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M93 15.5C79.4856 15.5 67.5173 22.1198 60.161 32.2916C57.8566 31.7734 55.4599 31.5 53 31.5C35.0507 31.5 20.5 46.0507 20.5 64C20.5 81.9493 35.0507 96.5 53 96.5H133C148.74 96.5 161.5 83.7401 161.5 68C161.5 52.2599 148.74 39.5 133 39.5C132.009 39.5 131.029 39.5506 130.064 39.6495C123.78 25.427 109.55 15.5 93 15.5Z",
                stroke: "black",
                strokeOpacity: "0.08"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "53", cy: "64", r: "32", fill: "url(#cloud-gradient-01-md)" }),
            /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "93", cy: "56", r: "40", fill: "url(#cloud-gradient-02-md)" }),
            /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "133", cy: "68", r: "28", fill: "url(#cloud-gradient-03-md)" })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "filter-01-md",
                x: "0",
                y: "15",
                width: "182",
                height: "122",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-01-md"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect-01-md"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-02-md"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-01-md", result: "effect-02-md" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-03-md"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-02-md", result: "effect-03-md" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect-03-md",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-01-md",
                x1: "28.4286",
                y1: "42.8571",
                x2: "85",
                y2: "96",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-02-md",
                x1: "62.2857",
                y1: "29.5714",
                x2: "133",
                y2: "95.9999",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-03-md",
                x1: "111.5",
                y1: "49.5",
                x2: "161",
                y2: "96",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-3 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var lg3 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.SearchLg, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-40 w-55", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 220 160",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "110", cy: "80", r: "80", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "26", cy: "20", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "198", cy: "126", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "25", cy: "138", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "210", cy: "46", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "191", cy: "11", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#filter-01-lg)", children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "mask",
              {
                id: "path-01-lg",
                maskUnits: "userSpaceOnUse",
                x: "23",
                y: "15",
                width: "176",
                height: "102",
                fill: "black",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("rect", { fill: "white", x: "23", y: "15", width: "176", height: "102" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      clipRule: "evenodd",
                      d: "M113.486 16C96.7495 16 81.9448 24.2701 72.9354 36.9466C69.9934 36.2528 66.9253 35.8857 63.7714 35.8857C41.8063 35.8857 24 53.692 24 75.6571C24 97.6223 41.8063 115.429 63.7714 115.429H163.2C182.42 115.429 198 99.8481 198 80.6286C198 61.4091 182.42 45.8286 163.2 45.8286C161.835 45.8286 160.488 45.9072 159.164 46.0601C151.546 28.3784 133.961 16 113.486 16Z"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M113.486 16C96.7495 16 81.9448 24.2701 72.9354 36.9466C69.9934 36.2528 66.9253 35.8857 63.7714 35.8857C41.8063 35.8857 24 53.692 24 75.6571C24 97.6223 41.8063 115.429 63.7714 115.429H163.2C182.42 115.429 198 99.8481 198 80.6286C198 61.4091 182.42 45.8286 163.2 45.8286C161.835 45.8286 160.488 45.9072 159.164 46.0601C151.546 28.3784 133.961 16 113.486 16Z",
                className: "fill-bg-secondary"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M72.9354 36.9466L72.7059 37.9199L73.3607 38.0744L73.7505 37.5259L72.9354 36.9466ZM63.7714 115.429V116.429V115.429ZM159.164 46.0601L158.245 46.4558L158.54 47.1389L159.279 47.0535L159.164 46.0601ZM73.7505 37.5259C82.5804 25.102 97.0869 17 113.486 17V15C96.412 15 81.3092 23.4382 72.1203 36.3673L73.7505 37.5259ZM63.7714 36.8857C66.8474 36.8857 69.8386 37.2437 72.7059 37.9199L73.1649 35.9733C70.1483 35.2619 67.0031 34.8857 63.7714 34.8857V36.8857ZM25 75.6571C25 54.2443 42.3586 36.8857 63.7714 36.8857V34.8857C41.254 34.8857 23 53.1397 23 75.6571H25ZM63.7714 114.429C42.3586 114.429 25 97.07 25 75.6571H23C23 98.1746 41.254 116.429 63.7714 116.429V114.429ZM163.2 114.429H63.7714V116.429H163.2V114.429ZM197 80.6286C197 99.2958 181.867 114.429 163.2 114.429V116.429C182.972 116.429 199 100.4 199 80.6286H197ZM163.2 46.8286C181.867 46.8286 197 61.9613 197 80.6286H199C199 60.8568 182.972 44.8286 163.2 44.8286V46.8286ZM159.279 47.0535C160.565 46.905 161.873 46.8286 163.2 46.8286V44.8286C161.796 44.8286 160.411 44.9094 159.049 45.0667L159.279 47.0535ZM113.486 17C133.548 17 150.78 29.1277 158.245 46.4558L160.082 45.6644C152.312 27.6291 134.375 15 113.486 15V17Z",
                className: "fill-border-secondary_alt",
                mask: "url(#path-01-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "63.7714",
                cy: "75.6572",
                r: "39.7714",
                fill: "url(#cloud-gradient-01-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "113.486",
                cy: "65.7143",
                r: "49.7143",
                fill: "url(#cloud-gradient-02-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "circle",
              {
                cx: "163.2",
                cy: "80.6286",
                r: "34.8",
                fill: "url(#cloud-gradient-03-lg)"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "filter-01-lg",
                x: "3",
                y: "15",
                width: "216",
                height: "141.429",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-01-lg"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect-01-lg"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-02-lg"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-01-lg", result: "effect-02-lg" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect-03-lg"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feBlend", { mode: "normal", in2: "effect-02-lg", result: "effect-03-lg" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect-03-lg",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-01-lg",
                x1: "33.2326",
                y1: "49.3796",
                x2: "103.543",
                y2: "115.429",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-02-lg",
                x1: "75.3122",
                y1: "32.8673",
                x2: "163.2",
                y2: "115.428",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "cloud-gradient-03-lg",
                x1: "136.479",
                y1: "57.6357",
                x2: "198",
                y2: "115.429",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-200"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "0.350715",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-5 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var sizes11 = {
  sm: sm4,
  md: md4,
  lg: lg3
};
var DocumentsIllustration = ({
  size = "lg",
  ...otherProps
}) => {
  const Pattern = sizes12[size];
  return /* @__PURE__ */ jsxRuntime.jsx(Pattern, { ...otherProps });
};
var sm5 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-6" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-30 w-40.25", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 161 120",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "27", cy: "11", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "24", cy: "109", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "151", cy: "35", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "140", cy: "8", r: "4", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "82", cy: "52", r: "52", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-01-sm)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M47.7267 79.1102L80.9652 63.6108C82.634 62.8326 83.356 60.8489 82.5778 59.1801L62.9485 17.0849L49.6564 12.2469L22.4612 24.9282C20.7924 25.7064 20.0704 27.6901 20.8486 29.359L43.296 77.4975C44.0741 79.1663 46.0578 79.8883 47.7267 79.1102Z",
                fill: "url(#documents-gradient-01-sm)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M82.8045 59.0745C83.6409 60.8685 82.8648 63.0009 81.071 63.8374L47.8323 79.3368C46.0384 80.1733 43.906 79.3971 43.0694 77.6033L20.622 29.4646L20.5484 29.2952C19.8352 27.5384 20.6177 25.5121 22.3555 24.7017L49.6448 11.9765L63.1313 16.8852L82.8045 59.0745Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M49.6569 12.2471L62.949 17.085L53.884 21.3121L49.6569 12.2471Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-02-sm)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M63.6162 67.7831H100.291C102.132 67.7831 103.625 66.2904 103.625 64.4491V18.0022L93.6227 8H63.6162C61.7748 8 60.2821 9.49271 60.2821 11.3341V64.4491C60.2821 66.2904 61.7748 67.7831 63.6162 67.7831Z",
                fill: "url(#documents-gradient-02-sm)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M103.875 64.4492C103.875 66.4285 102.27 68.0332 100.291 68.0332H63.6161C61.6368 68.0332 60.0322 66.4285 60.0321 64.4492V11.334L60.037 11.1494C60.1331 9.25583 61.6986 7.75004 63.6161 7.75H93.7264L103.875 17.8984V64.4492Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M93.6226 8L103.625 18.0022H93.6226V8Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-03-sm)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M82.4745 63.5909L115.713 79.0903C117.382 79.8685 119.366 79.1465 120.144 77.4777L139.773 35.3825L134.935 22.0903L107.74 9.40903C106.071 8.63085 104.087 9.35286 103.309 11.0217L80.8619 59.1602C80.0837 60.8291 80.8057 62.8128 82.4745 63.5909Z",
                fill: "url(#documents-gradient-03-sm)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M120.37 77.5835C119.534 79.3773 117.401 80.1535 115.607 79.317L82.3688 63.8176C80.5749 62.981 79.7988 60.8486 80.6352 59.0547L103.083 10.916L103.165 10.7507C104.053 9.0752 106.108 8.37211 107.846 9.18243L135.135 21.9076L140.044 35.3941L120.37 77.5835Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M134.936 22.0903L139.774 35.3825L130.708 31.1554L134.936 22.0903Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-01-sm",
                x: "-0.560448",
                y: "8.0199",
                width: "104.547",
                height: "112.499",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_1949",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_1949",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_1949",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-02-sm",
                x: "39.7821",
                y: "7.5",
                width: "84.3428",
                height: "100.783",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_1949",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_1949",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_1949",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-03-sm",
                x: "59.4529",
                y: "8",
                width: "104.547",
                height: "112.499",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_1949",
                      result: "effect2_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_1949",
                      result: "effect3_dropShadow_1182_1949"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_1949",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-01-sm",
                x1: "45.7739",
                y1: "79.2399",
                x2: "19.2854",
                y2: "31.4527",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-02-sm",
                x1: "61.7915",
                y1: "67.0755",
                x2: "57.9806",
                y2: "12.571",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-03-sm",
                x1: "81.1199",
                y1: "62.1785",
                x2: "100.701",
                y2: "11.17",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute inset-x-13 bottom-2 z-10 flex size-12 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var md5 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-34.25 w-46.25", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 185 137",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "95", cy: "64", r: "64", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "29", cy: "12", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "26", cy: "112", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "173", cy: "96", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "158", cy: "9", r: "5", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-01-md)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M53.9372 95.3137L93.8147 76.7185C95.8169 75.7848 96.6831 73.4049 95.7495 71.4028L72.1994 20.8995L56.2523 15.0953L23.6252 30.3095C21.6231 31.2431 20.7569 33.6231 21.6905 35.6252L48.6215 93.3789C49.5551 95.3811 51.935 96.2473 53.9372 95.3137Z",
                fill: "url(#documents-gradient-01-md)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M95.9762 71.2975C96.9679 73.4247 96.0477 75.9536 93.9206 76.9455L54.043 95.5407C51.9159 96.5326 49.3872 95.612 48.3951 93.485L21.4639 35.7309C20.4719 33.6036 21.3923 31.0749 23.5196 30.0829L56.2405 14.8249L72.3823 20.7001L95.9762 71.2975Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M56.2523 15.0952L72.1994 20.8995L61.3237 25.9709L56.2523 15.0952Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-02-md)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M73 81.7241H117C119.209 81.7241 121 79.9333 121 77.7241V22L109 10H73C70.7909 10 69 11.7909 69 14V77.7241C69 79.9333 70.7909 81.7241 73 81.7241Z",
                fill: "url(#documents-gradient-02-md)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M121.25 77.7246C121.25 80.0716 119.347 81.9746 117 81.9746H73C70.6529 81.9746 68.7503 80.0716 68.75 77.7246V14C68.75 11.6528 70.6528 9.75 73 9.75H109.104L121.25 21.8965V77.7246Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M109 10L121 22H109V10Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-03-md)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M95.6253 76.6946L135.503 95.2898C137.505 96.2234 139.885 95.3572 140.819 93.3551L164.369 42.8518L158.564 26.9047L125.937 11.6905C123.935 10.7569 121.555 11.6231 120.622 13.6252L93.6906 71.3789C92.7569 73.3811 93.6232 75.761 95.6253 76.6946Z",
                fill: "url(#documents-gradient-03-md)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M141.045 93.4611C140.053 95.5881 137.524 96.5087 135.397 95.5168L95.5195 76.9216C93.3923 75.9297 92.4721 73.4009 93.4638 71.2737L120.395 13.5196C121.387 11.3923 123.916 10.4719 126.043 11.4639L158.764 26.7219L164.639 42.8637L141.045 93.4611Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M158.564 26.9048L164.369 42.8519L153.493 37.7805L158.564 26.9048Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-01-md",
                x: "0",
                y: "10.0238",
                width: "117.44",
                height: "126.98",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2009",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2009",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2009",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-02-md",
                x: "48.5",
                y: "9.5",
                width: "93",
                height: "112.724",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2009",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2009",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2009",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-03-md",
                x: "72.0001",
                y: "10",
                width: "117.44",
                height: "126.98",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2009",
                      result: "effect2_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2009",
                      result: "effect3_dropShadow_1182_2009"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2009",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-01-md",
                x1: "51.5944",
                y1: "95.4694",
                x2: "19.8151",
                y2: "38.1371",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-02-md",
                x1: "70.8109",
                y1: "80.8751",
                x2: "66.2388",
                y2: "15.484",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-03-md",
                x1: "94.0001",
                y1: "75",
                x2: "117.492",
                y2: "13.8032",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-3 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var lg4 = ({
  className,
  svgClassName,
  childrenClassName,
  children = /* @__PURE__ */ jsxRuntime.jsx(icons.UploadCloud02, { className: "size-7" }),
  ...otherProps
}) => {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ...otherProps, className: cx("relative h-41.5 w-57.5", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 230 166",
        fill: "none",
        className: cx("size-full stroke-inherit text-inherit", svgClassName),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "118", cy: "80", r: "80", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "34", cy: "20", r: "8", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "206", cy: "126", r: "6", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "33", cy: "138", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "218", cy: "38", r: "10", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "199", cy: "11", r: "7", className: "fill-utility-neutral-100" }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-01-lg)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M64.0781 124.214L116.529 99.7552C119.163 98.5272 120.302 95.3969 119.074 92.7634L88.0986 26.3361L67.1232 18.7017L24.2085 38.7132C21.5751 39.9412 20.4357 43.0715 21.6637 45.7049L57.0863 121.669C58.3143 124.302 61.4446 125.442 64.0781 124.214Z",
                fill: "url(#documents-gradient-01-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M119.301 92.6576C120.587 95.4162 119.394 98.6959 116.635 99.9823L64.1844 124.44C61.4258 125.727 58.1461 124.533 56.8597 121.775L21.4374 45.811C20.151 43.0524 21.3447 39.7727 24.1033 38.4864L67.1114 18.4314L67.2087 18.4668L88.1843 26.1006L88.2816 26.136L119.301 92.6576Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M67.123 18.7017L88.0984 26.3361L73.7935 33.0066L67.123 18.7017Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-02-lg)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M89.1516 106.339H147.025C149.931 106.339 152.286 103.984 152.286 101.078V27.7837L136.503 12H89.1516C86.2459 12 83.8904 14.3555 83.8904 17.2612V101.078C83.8904 103.984 86.2459 106.339 89.1516 106.339Z",
                fill: "url(#documents-gradient-02-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M152.537 101.078C152.537 104.122 150.069 106.59 147.025 106.59H89.1521C86.1083 106.59 83.6404 104.122 83.6404 101.078V17.2617C83.6404 14.2179 86.1083 11.75 89.1521 11.75H136.606L136.679 11.8232L152.464 27.6064L152.537 27.6797V101.078Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M136.503 12L152.286 27.7837H136.503V12Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("g", { filter: "url(#documents-shadow-03-lg)", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M118.911 99.724L171.362 124.182C173.996 125.41 177.126 124.271 178.354 121.638L209.329 55.2103L201.695 34.2349L158.78 14.2235C156.147 12.9955 153.017 14.1348 151.789 16.7683L116.366 92.7322C115.138 95.3657 116.277 98.496 118.911 99.724Z",
                fill: "url(#documents-gradient-03-lg)"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M178.581 121.743C177.295 124.502 174.015 125.696 171.256 124.409L118.805 99.9512C116.047 98.6649 114.853 95.3851 116.139 92.6265L151.562 16.6631C152.848 13.9045 156.128 12.7108 158.886 13.9971L201.894 34.0521L201.93 34.1494L209.565 55.1245L209.6 55.2219L178.581 121.743Z",
                className: "stroke-border-secondary_alt",
                strokeWidth: "0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "path",
              {
                d: "M201.695 34.2349L209.329 55.2102L195.024 48.5398L201.695 34.2349Z",
                className: "fill-utility-neutral-200"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-01-lg",
                x: "-0.559753",
                y: "12.0312",
                width: "141.857",
                height: "154.406",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2741",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2741",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2741",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-02-lg",
                x: "63.3904",
                y: "11.5",
                width: "109.396",
                height: "135.339",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2741",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2741",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2741",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "filter",
              {
                id: "documents-shadow-03-lg",
                x: "94.1425",
                y: "12",
                width: "141.857",
                height: "154.406",
                filterUnits: "userSpaceOnUse",
                colorInterpolationFilters: "sRGB",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "1.5",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "3" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "1.5" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.04 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "BackgroundImageFix",
                      result: "effect1_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "8" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "4" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.03 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect1_dropShadow_1182_2741",
                      result: "effect2_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      in: "SourceAlpha",
                      type: "matrix",
                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                      result: "hardAlpha"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feMorphology",
                    {
                      radius: "4",
                      operator: "erode",
                      in: "SourceAlpha",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx("feOffset", { dy: "20" }),
                  /* @__PURE__ */ jsxRuntime.jsx("feGaussianBlur", { stdDeviation: "12" }),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feColorMatrix",
                    {
                      type: "matrix",
                      values: "0 0 0 0 0.0392157 0 0 0 0 0.0496732 0 0 0 0 0.0705882 0 0 0 0.08 0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in2: "effect2_dropShadow_1182_2741",
                      result: "effect3_dropShadow_1182_2741"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "feBlend",
                    {
                      mode: "normal",
                      in: "SourceGraphic",
                      in2: "effect3_dropShadow_1182_2741",
                      result: "shape"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-01-lg",
                x1: "60.9966",
                y1: "124.418",
                x2: "19.197",
                y2: "49.0089",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-02-lg",
                x1: "86.2723",
                y1: "105.223",
                x2: "80.2585",
                y2: "19.2131",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              "linearGradient",
              {
                id: "documents-gradient-03-lg",
                x1: "116.773",
                y1: "97.4951",
                x2: "147.672",
                y2: "17.0024",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      stopColor: "currentColor",
                      className: "text-utility-neutral-100"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    "stop",
                    {
                      offset: "1",
                      stopColor: "currentColor",
                      className: "text-utility-neutral-50"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    children && /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        className: cx(
          "absolute bottom-5 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
          childrenClassName
        ),
        children
      }
    )
  ] });
};
var sizes12 = {
  sm: sm5,
  md: md5,
  lg: lg4
};
var types = {
  box: BoxIllustration,
  cloud: CloudIllustration,
  documents: DocumentsIllustration,
  "credit-card": CreditCardIllustration
};
var Illustration = (props) => {
  const { type } = props;
  const Component = types[type];
  return /* @__PURE__ */ jsxRuntime.jsx(Component, { ...props });
};
var NotFoundIllustration01 = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "grid min-h-screen flex-1 bg-primary py-16 md:py-24", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-auto grid h-full max-w-container grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-8", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex h-full flex-1 flex-col items-start gap-8 md:justify-center md:gap-12 md:pr-8", children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "md:hidden", children: /* @__PURE__ */ jsxRuntime.jsx(Illustration, { type: "cloud", size: "sm", children: /* @__PURE__ */ jsxRuntime.jsx(icons.SearchLg, {}) }) }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-start gap-4 md:gap-6", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-md font-semibold text-brand-secondary", children: "404 error" }),
          /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-display-md font-semibold text-primary md:text-display-lg lg:text-display-xl", children: "Page not found" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "max-w-120 text-lg text-tertiary md:text-xl", children: [
          "Sorry, the page you are looking for doesn't exist.",
          " ",
          /* @__PURE__ */ jsxRuntime.jsx("br", { className: "max-md:hidden" }),
          " Here are some helpful links:"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col-reverse gap-3 self-stretch md:flex-row md:self-auto", children: [
        /* @__PURE__ */ jsxRuntime.jsx(Button, { color: "secondary", size: "xl", iconLeading: icons.ArrowLeft, children: "Go back" }),
        /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "xl", children: "Take me home" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative hidden h-full flex-1 items-center justify-center px-14 md:flex", children: /* @__PURE__ */ jsxRuntime.jsx(
      Illustration,
      {
        type: "cloud",
        size: "lg",
        className: "h-64 w-100 shrink-0 xl:h-87.25 xl:w-120",
        childrenClassName: "size-22 xl:size-30.5",
        children: /* @__PURE__ */ jsxRuntime.jsx(icons.SearchLg, { className: "size-12 xl:size-15" })
      }
    ) })
  ] }) });
};
var SignupCardCombined = () => {
  const [password, setPassword] = React3.useState("");
  return /* @__PURE__ */ jsxRuntime.jsx("section", { className: "min-h-screen bg-primary px-4 py-12 sm:bg-secondary md:px-8 md:pt-24 md:pb-[270px]", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex w-full flex-col gap-6 bg-primary sm:mx-auto sm:max-w-110 sm:rounded-2xl sm:px-10 sm:py-8 sm:shadow-sm", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-6 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx(UntitledLogoMinimal, {}),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2 md:gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold text-primary md:text-display-xs", children: "Start your free trial" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-md text-tertiary", children: "Sign up in less than 2 minutes." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(
      Form,
      {
        onSubmit: (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.currentTarget));
          console.log("Form data:", data);
        },
        className: "flex flex-col gap-6",
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-5", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                isRequired: true,
                name: "name",
                placeholder: "Enter your name",
                size: "lg",
                "aria-label": "Name"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                isRequired: true,
                type: "email",
                name: "email",
                placeholder: "Enter your email",
                size: "lg",
                "aria-label": "Email"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              TextField,
              {
                "aria-label": "Password",
                isRequired: true,
                size: "lg",
                name: "password",
                value: password,
                onChange: setPassword,
                minLength: 8,
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(InputBase, { type: "password", placeholder: "Create a password" }),
                  /* @__PURE__ */ jsxRuntime.jsxs(HintText, { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntime.jsx(
                      icons.CheckCircle,
                      {
                        className: cx(
                          "size-4 stroke-[2.25px] text-fg-quaternary group-invalid:text-fg-error-secondary",
                          password.length >= 8 && "text-fg-success-primary"
                        )
                      }
                    ),
                    "Must be at least 8 characters."
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntime.jsx(Button, { type: "submit", size: "lg", children: "Get started" }),
            /* @__PURE__ */ jsxRuntime.jsx(SocialButton, { social: "google", theme: "color", children: "Sign up with Google" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex justify-center gap-1 text-center", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-tertiary", children: "Already have an account?" }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { href: "#", color: "link-color", size: "md", children: "Log in" })
    ] })
  ] }) });
};
var screens = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
};
var useBreakpoint = (size) => {
  const [matches, setMatches] = React3.useState(typeof window !== "undefined" ? window.matchMedia(`(min-width: ${screens[size]})`).matches : true);
  React3.useEffect(() => {
    const breakpoint = window.matchMedia(`(min-width: ${screens[size]})`);
    setMatches(breakpoint.matches);
    const handleChange = (value) => setMatches(value.matches);
    breakpoint.addEventListener("change", handleChange);
    return () => breakpoint.removeEventListener("change", handleChange);
  }, [size]);
  return matches;
};

exports.AppGalleryButton = AppGalleryButton;
exports.AppStoreButton = AppStoreButton;
exports.AvatarLabelGroup = AvatarLabelGroup;
exports.BadgeGroup = BadgeGroup;
exports.BannerCountdownBrand = BannerCountdownBrand;
exports.Button = Button;
exports.ButtonGroup = ButtonGroup;
exports.ButtonGroupItem = ButtonGroupItem;
exports.CTAAbstractImagesBrand = CTAAbstractImagesBrand;
exports.Card = Card;
exports.CardContent = CardContent;
exports.CardHeader = CardHeader;
exports.CardTitle = CardTitle;
exports.CareersSimple01Brand = CareersSimple01Brand;
exports.Checkbox = Checkbox;
exports.CheckboxBase = CheckboxBase;
exports.ContactCenteredMap = ContactCenteredMap;
exports.ContentLargeImage01 = ContentLargeImage01;
exports.CreditCard = CreditCard;
exports.CreditCardIllustration = CreditCardIllustration;
exports.Dot = Dot;
exports.DropdownAccountBreadcrumb = DropdownAccountBreadcrumb;
exports.DropdownMenuFeatureCard = DropdownMenuFeatureCard;
exports.FAQAccordion01Brand = FAQAccordion01Brand;
exports.FeaturedIcon = FeaturedIcon;
exports.FeaturesAlternatingLayout01 = FeaturesAlternatingLayout01;
exports.FileTrigger = FileTrigger;
exports.FolderIcon = FolderIcon;
exports.FooterLarge01Brand = FooterLarge01Brand;
exports.FormField = FormField;
exports.GalaxyStoreButton = GalaxyStoreButton;
exports.GooglePlayButton = GooglePlayButton;
exports.GooglePlayWhiteButton = GooglePlayWhiteButton;
exports.GradientScan = GradientScan;
exports.GridCheck = GridCheck;
exports.HeaderCenteredBrand = HeaderCenteredBrand;
exports.HintText = HintText;
exports.HookForm = HookForm;
exports.IPhoneMockup = IPhoneMockup;
exports.ImageCropper = ImageCropper;
exports.Img = Img;
exports.Input = Input;
exports.LoginCardCombined = LoginCardCombined;
exports.MetricsCardGrayLight = MetricsCardGrayLight;
exports.NewsletterIPhoneMockup01 = NewsletterIPhoneMockup01;
exports.NotFoundIllustration01 = NotFoundIllustration01;
exports.PlayButtonIcon = PlayButtonIcon;
exports.PricingAbstractAngles = PricingAbstractAngles;
exports.ProgressBarCircle = ProgressBarCircle;
exports.ProgressBarHalfCircle = ProgressBarHalfCircle;
exports.QRCode = QRCode;
exports.RadioButton = RadioButton;
exports.RadioButtonBase = RadioButtonBase;
exports.RadioGroup = RadioGroup;
exports.RatingBadge = RatingBadge;
exports.RatingStars = RatingStars;
exports.SectionDivider = SectionDivider;
exports.Select = _Select;
exports.SignupCardCombined = SignupCardCombined;
exports.Slider = Slider;
exports.SocialProofCardBrand = SocialProofCardBrand;
exports.StarIcon = StarIcon;
exports.Step1CheckEmail = Step1CheckEmail;
exports.Step1ForgotPassword = Step1ForgotPassword;
exports.Tag = Tag;
exports.TagAvatar = TagAvatar;
exports.TagGroup = TagGroup;
exports.TagList = TagList;
exports.TeamSectionSimple01 = TeamSectionSimple01;
exports.TestimonialCardBrand = TestimonialCardBrand;
exports.TextArea = TextArea;
exports.TextAreaBase = TextAreaBase;
exports.ThemeProvider = ThemeProvider;
exports.Toggle = Toggle;
exports.ToggleBase = ToggleBase;
exports.Tooltip = Tooltip;
exports.TooltipTrigger = TooltipTrigger;
exports.UntitledLogo = UntitledLogo;
exports.Wreath = Wreath;
exports.agencyOsTheme = agencyOsTheme;
exports.cn = cn;
exports.cx = cx;
exports.defaultTheme = defaultTheme;
exports.isClassComponent = isClassComponent;
exports.isForwardRefComponent = isForwardRefComponent;
exports.isFunctionComponent = isFunctionComponent;
exports.isReactComponent = isReactComponent;
exports.neutralTheme = neutralTheme;
exports.sortCx = sortCx;
exports.themeNames = themeNames;
exports.themes = themes;
exports.useBreakpoint = useBreakpoint;
exports.useClipboard = useClipboard;
exports.useTheme = useTheme;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map