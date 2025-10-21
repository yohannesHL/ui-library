import type { ComponentType, SVGProps } from "react";
import { Dot } from "./DotIcon";
import { FolderIcon } from "./FolderIcon";
import * as creditCardIcons from "./CreditCardIcons";
import * as logos from "./SocialLogos";
import { UntitledLogo } from "./UntitleduiLogo";
import { UntitledLogoMinimal } from "./UntitleduiLogoMinimal";
import * as integrationIcons from "./integration-icons";
import * as paymentIcons from "./payment-icons";
import * as socialIcons from "./social-icons";

type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type IconName =
  | "Dot"
  | "FolderIcon"
  | keyof typeof logos
  | "UntitledLogo"
  | "UntitledLogoMinimal"
  | keyof typeof socialIcons
  | keyof typeof paymentIcons
  | keyof typeof integrationIcons
  | "PaypassIcon"
  | "MastercardIconWhite"
  | "CreditCardMastercardIcon";

const iconComponents = {
  Dot,
  FolderIcon,
  ...logos,
  UntitledLogo,
  UntitledLogoMinimal,
  ...socialIcons,
  ...creditCardIcons,
  ...paymentIcons,
  ...integrationIcons,
  CreditCardMastercardIcon: creditCardIcons.MastercardIcon,
} as unknown as Record<IconName, SvgIcon>;

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Name of an icon from the library's icon collections. */
  name: IconName;
  /** Render brand marks in their original colors where supported. */
  colorful?: boolean;
}

export type IconGroup = "core" | "logos" | "social" | "payments" | "integrations";

const namesFrom = (collection: object) => Object.keys(collection) as IconName[];

export const iconGroups: Record<IconGroup, readonly IconName[]> = {
  core: ["Dot", "FolderIcon"],
  logos: [...namesFrom(logos), "UntitledLogo", "UntitledLogoMinimal"],
  social: namesFrom(socialIcons),
  payments: [
    ...namesFrom(paymentIcons),
    "PaypassIcon",
    "MastercardIconWhite",
    "CreditCardMastercardIcon",
  ],
  integrations: namesFrom(integrationIcons),
};

export const iconNames = Object.keys(iconComponents).sort() as IconName[];

export const Icon = ({ name, colorful, ...props }: IconProps) => {
  const Component = iconComponents[name] as ComponentType<
    SVGProps<SVGSVGElement> & { colorful?: boolean; color?: string; type?: string }
  >;
  const iconProps = name === "FolderIcon"
    ? { ...props, color: props.color === "gray" ? "gray" : "brand" }
    : props;
  const logoProps = name in logos ? { colorful } : {};

  return <Component {...iconProps} {...logoProps} />;
};
