import { Accordion, Box, Image, Text, Flex } from "@chakra-ui/react";
import { ChevronDownIcon } from "../assets/icons";
import { useColorModeValue } from "./ui/color-mode";
import { SocialIcon } from "react-social-icons";
import { colors } from "../theme/theme";

export default function ProjectMembersCard({ data }) {
  const SelectBorderColor = () => {
    return useColorModeValue(colors.primary, colors.lightBg);
  };

  const SelectItemColor = () => {
    return useColorModeValue("black", "white");
  };

  return (
    <Box
      w={{ sm: "95%", md: "75%", lg: "50%" }}
      mx="auto"
      borderRadius="20px"
      overflow="hidden"
      border="2px"
      marginBottom={"10px"}
      borderColor={SelectBorderColor()}
    >
      <Accordion.Item value={data.name} border="none" w="100%">
        <Flex>
          <Accordion.ItemTrigger
            display="flex"
            direction="row"
            alignItems="center"
            justifyContent="start"
            _hover={{ bg: "transparent" }}
            w="100%"
            h="100%"
            outline="none"
            textAlign="left"
            bgColor="transparent"
            color={SelectItemColor()}
            fontFamily="Syne"
            border="none"
            overflow="hidden"
            gap={3}
          >
            <Image
              src={data.img}
              alt=""
              width="60px"
              height="60px"
              borderRadius="full"
            />
            <Text
              w="100%"
              display="flex"
              direction="row"
              alignItems="center"
              justifyContent="start"
              fontWeight="bold"
              fontSize={{ sm: 14, md: 16, lg: 18 }}
            >
              {data.name}
            </Text>
            {(data.email || data.socialMedia) && (
              <Accordion.ItemIndicator>
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            )}
          </Accordion.ItemTrigger>
        </Flex>
        {data.email || data.socialMedia ? (
          <Accordion.ItemContent>
          <Accordion.ItemBody bgColor="transparent" pb={0}>
            <Flex direction="row" alignItems="start" fontFamily="Syne">
              {data.email && (
                <SocialIcon
                  url={data.email}
                  style={{ marginRight: "0.5rem", marginBottom: "1rem" }}
                />
              )}
              {data.socialMedia && (
                <SocialIcon
                  url={data.socialMedia}
                  style={{ marginRight: "0.5rem",marginBottom: "1rem"  }}
                />
              )}
            </Flex>
          </Accordion.ItemBody>
          </Accordion.ItemContent>
        ) : null}
      </Accordion.Item>
    </Box>
  );
}
