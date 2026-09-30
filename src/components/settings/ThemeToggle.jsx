import { Switch } from "@chakra-ui/react";
import { useColorMode } from "../ui/color-mode";
import { useTranslation } from "react-i18next";

export default function ThemeToggle() {
    const { t } = useTranslation();
    const { colorMode, toggleColorMode } = useColorMode();
    return (
        <Switch.Root
            w="100%"
            justifyContent="space-between"
            alignItems="flex-start"
            // v2 switch: 34x20 track, 16px thumb
            css={{ "--switch-width": "34px", "--switch-height": "20px" }}
            checked={colorMode === "dark"}
            onCheckedChange={toggleColorMode}
        >
            <Switch.HiddenInput />
            <Switch.Label fontSize="md" lineHeight="1.5" fontWeight="bold">
                {t("toggle_dark_theme")}
            </Switch.Label>
            <Switch.Control
                bg={{ base: "gray.300", _dark: "whiteAlpha.400" }}
                _checked={{ bg: { base: "blue.500", _dark: "blue.200" } }}
            >
                <Switch.Thumb boxShadow="none" />
            </Switch.Control>
        </Switch.Root>
    );
}
