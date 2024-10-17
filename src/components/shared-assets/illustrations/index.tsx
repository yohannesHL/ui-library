import type { IllustrationProps } from "./box";
import { BoxIllustration } from "./box";
import { CloudIllustration } from "./cloud";
import { CreditCardIllustration } from "./CreditCard";
import { DocumentsIllustration } from "./documents";

const types = {
  box: BoxIllustration,
  cloud: CloudIllustration,
  documents: DocumentsIllustration,
  "credit-card": CreditCardIllustration,
};

// export interface IllustrationProps extends HTMLAttributes<HTMLDivElement> {
//   size?: "sm" | "md" | "lg";
//   svgClassName?: string;
//   childrenClassName?: string;
// }

export const Illustration = (
  props: IllustrationProps & { type: keyof typeof types },
) => {
  const { type } = props;

  const Component = types[type];

  return <Component {...props} />;
};
