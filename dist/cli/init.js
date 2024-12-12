#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/cli/init.ts
var fs = __toESM(require("fs"));
var path = __toESM(require("path"));
var import_prompts = __toESM(require("prompts"));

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

// src/cli/init.ts
async function main() {
  console.log("\n\u{1F3A8} UI Library Initializer\n");
  const response = await (0, import_prompts.default)([
    {
      type: "select",
      name: "theme",
      message: "Select a theme for your project:",
      choices: themeNames.map((name) => ({
        title: themes[name].displayName,
        value: name,
        description: `Use the ${themes[name].displayName} theme`
      })),
      initial: 0
    },
    {
      type: "select",
      name: "colorMode",
      message: "Default color mode:",
      choices: [
        { title: "Light", value: "light" },
        { title: "Dark", value: "dark" },
        { title: "System", value: "system" }
      ],
      initial: 0
    },
    {
      type: "confirm",
      name: "generateCss",
      message: "Generate CSS variables file?",
      initial: true
    }
  ]);
  if (!response.theme) {
    console.log("\n\u274C Initialization cancelled.\n");
    process.exit(0);
  }
  const selectedTheme = themes[response.theme];
  const configPath = path.join(process.cwd(), "ui-library.config.ts");
  const cssPath = path.join(process.cwd(), "src", "styles", "ui-library.css");
  const configContent = `import type { UILibraryConfig } from "@yohanneshl/ui-library";

const config: UILibraryConfig = {
  theme: "${response.theme}",
  colorMode: "${response.colorMode}",
};

export default config;
`;
  fs.writeFileSync(configPath, configContent, "utf-8");
  console.log(`
\u2705 Created ui-library.config.ts`);
  if (response.generateCss) {
    const lightVars = Object.entries(selectedTheme.cssVars.light).map(([key, value]) => `  ${key}: ${value};`).join("\n");
    const darkVars = Object.entries(selectedTheme.cssVars.dark).map(([key, value]) => `  ${key}: ${value};`).join("\n");
    const cssContent = `/* Generated by ui-library-init - Theme: ${selectedTheme.displayName} */
@layer base {
  :root {
${lightVars}
  }

  .dark {
${darkVars}
  }
}
`;
    const cssDir = path.dirname(cssPath);
    if (!fs.existsSync(cssDir)) {
      fs.mkdirSync(cssDir, { recursive: true });
    }
    fs.writeFileSync(cssPath, cssContent, "utf-8");
    console.log(`\u2705 Created src/styles/ui-library.css`);
    console.log(`
\u{1F4CC} Import this CSS in your app's entry point:`);
    console.log(`   import "./styles/ui-library.css";`);
  }
  console.log(`
\u{1F680} UI Library initialized with the "${selectedTheme.displayName}" theme!`);
  console.log(`
Next steps:`);
  console.log(`  1. Import the CSS variables in your app entry point`);
  console.log(`  2. Add the tailwindcss-react-aria-components plugin to your tailwind.config`);
  console.log(`  3. Start using components: import { Button } from "@yohanneshl/ui-library"
`);
}
main().catch((error) => {
  console.error("Error during initialization:", error);
  process.exit(1);
});
