import { ThemeProvider, useTheme } from "next-themes";

// Chakra v3 leaves color mode to next-themes. The storage key and values match
// Chakra v2's, so users keep the theme they picked before the upgrade.
export function ColorModeProvider(props) {
  return (
    <ThemeProvider
      attribute="class"
      storageKey="chakra-ui-color-mode"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      {...props}
    />
  );
}

export function useColorMode() {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme();
  const colorMode = forcedTheme || resolvedTheme;
  const toggleColorMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };
  return { colorMode, setColorMode: setTheme, toggleColorMode };
}

export function useColorModeValue(light, dark) {
  const { colorMode } = useColorMode();
  return colorMode === "dark" ? dark : light;
}
