/*
  MIT License

  Copyright (c) 2024 Open Source  UOM

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.

  Made by Open Source UoM (https://opensource.uom.gr)

  Project members:
    -Apostolidis
    -Davios
    -Iosifidis
    -Konstantinidis
    -Mpakalis
    -Nasis
    -Omiliades
    -Patsouras
    -Fakidis

*/
import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

export const colors = {
  primary: "#00ABC1",
  lightBg: "#f3f3f3",
  darkBg: "black",
  darkAccent: "#F4B042",
  lightText: "black",
  darkText: "white",
};

// Chakra v2 defaults the app was designed with, kept so v3 renders the same
const v2Font =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';

const config = defineConfig({
  globalCss: {
    html: {
      color: "bodyText",
    },
  },
  theme: {
    breakpoints: {
      sm: "320px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
      "2xl": "1600px",
      "3xl": "1920px",
    },
    tokens: {
      fonts: {
        heading: { value: v2Font },
        body: { value: v2Font },
      },
      // v2 shorthands such as border="2px"
      borders: {
        "1px": { value: "1px solid" },
        "2px": { value: "2px solid" },
      },
      colors: {
        // v3's black is #09090B; the app's dark mode is designed on pure black
        black: { value: "#000000" },
        // v2's gray and blue scales (v3 ships cooler zinc grays and brighter blues)
        gray: {
          50: { value: "#F7FAFC" },
          100: { value: "#EDF2F7" },
          200: { value: "#E2E8F0" },
          300: { value: "#CBD5E0" },
          400: { value: "#A0AEC0" },
          500: { value: "#718096" },
          600: { value: "#4A5568" },
          700: { value: "#2D3748" },
          800: { value: "#1A202C" },
          900: { value: "#171923" },
        },
        blue: {
          50: { value: "#EBF8FF" },
          100: { value: "#BEE3F8" },
          200: { value: "#90CDF4" },
          300: { value: "#63B3ED" },
          400: { value: "#4299E1" },
          500: { value: "#3182CE" },
          600: { value: "#2B6CB0" },
          700: { value: "#2C5282" },
          800: { value: "#2A4365" },
          900: { value: "#1A365D" },
        },
        brand: {
          light: {
            text: { value: colors.lightText },
            primary: { value: colors.primary },
            secondary: { value: colors.lightBg },
          },
          dark: {
            text: { value: colors.darkText },
            primary: { value: colors.darkBg },
            secondary: { value: colors.darkAccent },
          },
        },
      },
    },
    semanticTokens: {
      colors: {
        bodyText: {
          value: { _light: "#1A202C", _dark: "rgba(255, 255, 255, 0.92)" },
        },
        // v2's default border colors, which elements with borderColor="inherit" pick up
        border: {
          value: { _light: "{colors.gray.200}", _dark: "{colors.whiteAlpha.300}" },
        },
      },
    },
    slotRecipes: {
      accordion: {
        base: {
          itemTrigger: { px: 4, gap: 0, fontWeight: "normal", borderRadius: 0 },
          itemBody: { pt: 2, px: 4, pb: 5 },
          itemIndicator: {
            color: "currentColor",
            fontSize: "1.25em",
            _icon: { width: "1em", height: "1em" },
          },
        },
        variants: {
          size: {
            md: { itemTrigger: { lineHeight: "1.5" } },
          },
        },
        defaultVariants: { variant: "plain" },
      },
      drawer: {
        base: {
          backdrop: { bg: "blackAlpha.600" },
          // v2 inherited a relative line height; v3's textStyle fixes it at 24px
          content: {
            fontSize: "md",
            lineHeight: "1.5",
            boxShadow: {
              base: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              _dark: "rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 5px 10px, rgba(0, 0, 0, 0.4) 0px 15px 40px",
            },
          },
          header: { pt: 4, fontSize: "xl", fontWeight: "semibold" },
          footer: { pt: 4, justifyContent: "flex-end" },
        },
      },
    },
    recipes: {
      // v2 button metrics; v2 also left icon sizes alone where v3 forces 20px
      button: {
        base: { borderWidth: 0, borderRadius: "md", fontWeight: "semibold" },
        variants: {
          size: {
            md: {
              fontSize: "md",
              lineHeight: "1.2",
              _icon: { width: "auto", height: "auto" },
            },
          },
        },
      },
      heading: {
        base: {
          fontWeight: "bold",
        },
        variants: {
          size: {
            xl: {
              fontSize: { base: "3xl", md: "4xl" },
              lineHeight: { base: 1.33, md: 1.2 },
            },
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);

export default system;
