import {
  FormLabel,
  Switch,
  Text,
} from "@chakra-ui/react";
import { useColorMode } from "../ui/color-mode";
import { useTranslation } from "react-i18next";

export default function ThemeToggle() {
    const { t } = useTranslation();
    const { colorMode, toggleColorMode } = useColorMode();
    // not sure if the whole form thing needed
    return (<>
        <FormLabel htmlFor="switch-color-mode" mb="0">
            <Text as="span" fontWeight={"bold"}>
                {t("toggle_dark_theme")}
            </Text>
        </FormLabel>
        <Switch
            id="switch-color-mode"
            onChange={toggleColorMode}
            isChecked={colorMode === "dark"} />
    </>);
}
