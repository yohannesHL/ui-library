import type { ComponentType } from "react";
import type { IllustrationProps as BaseIllustrationProps } from "./illustrations/BoxIllustration";
import { BoxIllustration } from "./illustrations/BoxIllustration";
import { CloudIllustration } from "./illustrations/CloudIllustration";
import { CreditCardIllustration } from "./illustrations/CreditCardIllustration";
import { DocumentsIllustration } from "./illustrations/DocumentsIllustration";

const illustrations = {
  box: BoxIllustration,
  cloud: CloudIllustration,
  documents: DocumentsIllustration,
  "credit-card": CreditCardIllustration,
} satisfies Record<string, ComponentType<BaseIllustrationProps>>;

export type IllustrationName = keyof typeof illustrations;

export interface IllustrationProps extends BaseIllustrationProps {
  /** Name of the illustration to render. */
  name: IllustrationName;
}

export const Illustration = ({ name, ...props }: IllustrationProps) => {
  const Component = illustrations[name];

  return <Component {...props} />;
};
