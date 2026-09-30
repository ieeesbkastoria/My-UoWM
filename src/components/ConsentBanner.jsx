import { useState } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { useColorModeValue } from "./ui/color-mode";
import { useTranslation } from "react-i18next";
import {
  CONSENT_DENIED,
  CONSENT_GRANTED,
  getConsent,
  setConsent,
} from "../analytics";
import { colors } from "../theme/theme";

export default function ConsentBanner() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(() => getConsent() === null);
  const bg = useColorModeValue("white", "gray.900");
  const buttonColor = useColorModeValue(colors.primary, colors.lightBg);
  const buttonTextColor = useColorModeValue("white", "black");

  if (!isOpen) return null;

  const choose = (value) => {
    setConsent(value);
    setIsOpen(false);
  };

  return (
    <Box
      role="dialog"
      aria-live="polite"
      aria-label={t("consent_title")}
      position="fixed"
      left={0}
      right={0}
      bottom={{ sm: "60px", lg: 0 }}
      zIndex={100}
      bg={bg}
      borderTop="2px"
      borderColor={buttonColor}
      px={{ sm: 4, lg: 8 }}
      py={4}
      fontFamily="Syne"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        direction={{ sm: "column", md: "row" }}
        align={{ sm: "stretch", md: "center" }}
        gap={4}
      >
        <Text flex="1" fontSize={{ sm: "sm", lg: "md" }}>
          {t("consent_message")}
        </Text>
        <Flex gap={3} justify="flex-end">
          <Button
            variant="outline"
            color={buttonColor}
            borderColor={buttonColor}
            onClick={() => choose(CONSENT_DENIED)}
          >
            {t("consent_decline")}
          </Button>
          <Button
            bg={buttonColor}
            color={buttonTextColor}
            _hover={{ opacity: 0.85 }}
            onClick={() => choose(CONSENT_GRANTED)}
          >
            {t("consent_accept")}
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}
