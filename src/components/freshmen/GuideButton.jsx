import React from "react";
import { RightArrowIcon } from "../../assets/icons";
import { Flex, Spacer, Heading } from "@chakra-ui/react";
import { useColorModeValue } from "../ui/color-mode";
import { colors } from "../../theme/theme";

const GuideButton = ({ text, guidePath, onClick }) => {
  return (
    <Flex
      as="button"
      type="button"
      w="100%"
      textAlign="left"
      align="center"
      color="red"
      paddingY={5}
      cursor="pointer"
      onClick={() => onClick(guidePath)}
      paddingX={4}
    >
      <Heading
        as="span"
        display="block"
        fontSize={{ sm: 16, md: 18, lg: 20 }}
        w="100%"
        color={useColorModeValue("black", colors.lightBg)}
        fontWeight="normal"
        fontFamily="Syne"
        userSelect="none"
      >
        {text}
      </Heading>
      <Spacer />
      <RightArrowIcon
        width={16}
        stroke={useColorModeValue("black", colors.lightBg)}
      />
    </Flex>
  );
};

export default GuideButton;
