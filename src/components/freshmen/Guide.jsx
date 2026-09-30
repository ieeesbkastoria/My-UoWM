import ReactMarkdown from "react-markdown";
import { LeftArrowIcon } from "../../assets/icons";
import { Flex, Divider, Heading } from "@chakra-ui/react";
import { useColorModeValue } from "../ui/color-mode";
import { useTranslation } from "react-i18next";
import { useScrollToTopOnLoad } from "../../hooks/useScrollToTopOnLoad";
import { colors } from "../../theme/theme";

// react-markdown >= 9 dropped the linkTarget prop
const markdownComponents = {
  a: ({ node, ...props }) => (
    <a {...props} target="_blank" rel="noopener noreferrer" />
  ),
};

const Guide = ({ guideContent, onClick }) => {
  const { t } = useTranslation();
  useScrollToTopOnLoad();
  return (
    <Flex direction="column" paddingX={4} align="center">
      <Divider
        borderColor={useColorModeValue(colors.primary, colors.lightBg)}
        w={{ sm: "100%", md: "90%", lg: "80%", "2xl": "60%", "3xl": "50%" }}
        borderBottomWidth={2}
        opacity={1}
      />
      <Flex
        as="button"
        type="button"
        textAlign="left"
        direction="row"
        paddingY={5}
        paddingX={4}
        cursor="pointer"
        onClick={() => onClick()}
        w={{ sm: "100%", md: "90%", lg: "80%", "2xl": "60%", "3xl": "50%" }}
      >
        <LeftArrowIcon
          width={16}
          stroke={useColorModeValue("black", colors.lightBg)}
        />
        <Heading
          as="span"
          display="block"
          paddingLeft={4}
          w="100%"
          fontSize={{ sm: 18, md: 22, lg: 26, xl: 32 }}
          color={useColorModeValue("black", colors.lightBg)}
          fontWeight="normal"
          fontFamily="Syne"
          userSelect="none"
        >
          {t("return_to_guides_list")}
        </Heading>
      </Flex>
      <Divider
        borderColor={useColorModeValue(colors.primary, colors.lightBg)}
        w={{ sm: "100%", md: "90%", lg: "80%", "2xl": "60%", "3xl": "50%" }}
        borderBottomWidth={2}
        opacity={1}
      />
      <Flex
        direction="column"
        paddingX={4}
        paddingTop={5}
        fontFamily="Syne"
        w={{ sm: "100%", md: "90%", lg: "80%", "2xl": "60%", "3xl": "50%" }}
      >
        <div className="markdown-body">
          <ReactMarkdown components={markdownComponents}>
            {guideContent}
          </ReactMarkdown>
        </div>
      </Flex>
    </Flex>
  );
};

export default Guide;
