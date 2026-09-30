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
import React from 'react';
import { Flex, Box, Text, Button } from "@chakra-ui/react";
import { useColorModeValue } from "../components/ui/color-mode";
import { useTranslation } from "react-i18next";
import { TimeIcon, PhoneIcon } from "../assets/icons";
import { LIBRARY_OPENING_HOURS, LIBRARY_PHONE_LIST } from "../assets/data/Library";
import { colors } from "../theme/theme";

export default function LibraryPage() {
  const { t } = useTranslation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Flex
      w="100vw"
      overflowX="hidden"
      flexDirection="column"
      alignItems="center"
    >
      {/* Wrapper container */}
      <Flex
        textAlign="center"
        flexDirection={{ base: "column", lg: "row" }}
        columnGap={"3rem"}
        alignItems="center"
        justifyContent={"center"}
        width={{ sm: "100%", lg: "fit-content" }}
        height="100%"
        paddingX="16px"
        margin={{sm: "1rem", lg: "5rem 0 10rem 0"}}
      >
        {/* Ωράριο */}
        <Box
          border="2px"
          borderRadius="1rem"
          bg={useColorModeValue(colors.primary, colors.lightBg)}
          borderColor={useColorModeValue(colors.primary, colors.lightBg)}
          marginBottom={{ base: "1rem", lg: "0" }}
          marginTop="1rem"
          px="1.5rem"
          py="1.5rem"
          width="100%"
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          height="auto"
        >
          <Flex
            flexDirection={"column"}
            alignItems="center"
            h="fit-content"
            fontFamily="Syne"
            w="100%"
            fontSize={{ base: "md", lg: "xl" }}
            color={useColorModeValue(colors.lightBg, "black")}
          >
            <Flex flexDirection={"row"} alignItems="center">
              <TimeIcon size={30} />
              <Text
                fontSize={{ base: "lg", lg: "2xl" }}
                ml="1rem"
                as="span"
                fontWeight={"bold"}
              >
                {t("orario")}
              </Text>
            </Flex>
            <Flex mt="1rem" flexDirection={"row"} alignItems="center">
              <Box mx="0.5rem">
                <Text as="" fontWeight={"bold"}>
                  {t("defPar")}
                </Text>{" "}
              </Box>
              <Box mx="0.5rem">
                {LIBRARY_OPENING_HOURS.on_weekdays.start}-
                {LIBRARY_OPENING_HOURS.on_weekdays.end}
              </Box>
            </Flex>
            <Flex mt="1rem" flexDirection={"row"} alignItems="center">
              <Box mx="1rem">
                <Text as="" fontWeight={"bold"}>
                  {t("on_weekend")}
                </Text>{" "}
              </Box>
              <Box mx="0.5rem">
                {LIBRARY_OPENING_HOURS.on_weekend.start
                  ? `${LIBRARY_OPENING_HOURS.on_weekend.start}-${LIBRARY_OPENING_HOURS.on_weekend.end}`
                  : t("kleista")}
              </Box>
            </Flex>
          </Flex>
        </Box>
        {/* Επικοινωνία  */}
        <Box
          border="2px"
          borderRadius="1rem"
          borderColor={useColorModeValue(colors.primary, colors.lightBg)}
          bg={useColorModeValue(colors.primary, colors.lightBg)}
          marginBottom={{ base: "1rem", lg: "0" }}
          marginTop="1rem"
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          py="1rem"
          px="0.75rem"
          width="100%"
          height="auto"
        >
          <Flex
            mx="1rem"
            flexDirection={"column"}
            alignItems="center"
            rowGap={"0.75rem"}
            alignContent={"center"}
            justifyContent={"center"}
            columnGap={"1rem"}
            color={useColorModeValue(colors.lightBg, "black")}
            fontFamily="Syne"
            w="auto"
            fontSize={{ base: "md", lg: "2xl" }}
          >
            <Flex flexDirection={"row"} justifyContent="center">
              <PhoneIcon size={27} />
              <Text
                fontSize={{ base: "lg", lg: "2xl" }}
                ml="1rem"
                as="span"
                fontWeight={"bold"}
              >
                {t("epikoinonia")}
              </Text>
            </Flex>

            <Flex
              flexDirection={"column"}
              alignItems="center"
              justifyContent="center"
              w="100%"
              fontSize={{ base: "md", lg: "xl" }}
            >
              <Text>
                {LIBRARY_PHONE_LIST[0]}
              </Text>
              <Text>
                {LIBRARY_PHONE_LIST[1]}
              </Text>
            </Flex>
            <Flex
              flexDirection={"column"}
              alignItems="center"
              justifyContent="center"
              w="100%"
              fontSize={{ base: "md", lg: "xl" }}
            >
              <Text>
                {LIBRARY_PHONE_LIST[2]}
              </Text>
              <Text>
                {LIBRARY_PHONE_LIST[3]}
              </Text>
            </Flex>
          </Flex>
        </Box>
      </Flex>
      <Flex
        display={"flex"}
        flexDirection={"column"}
        gap={{ base: "1rem", lg: "2rem" }}>
        <Button
          color={useColorModeValue(colors.primary, colors.lightBg)}
          variant="ghost"
          fontWeight="bold"
          fontFamily="Syne"
          fontSize={{ base: "lg", lg: "2xl" }}
          rightIcon={
            <Box ml="0.5rem">
              <svg
                width="15px"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.873535 9L8.91951 1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  stroke={useColorModeValue(colors.primary, colors.lightBg)}
                />
                <path
                  d="M0.873535 1H8.91951V9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  stroke={useColorModeValue(colors.primary, colors.lightBg)}
                />
              </svg>
            </Box>
          }
          onClick={(e) => {
            window.open("https://library.uowm.gr/?page_id=854", "_blank", "noopener,noreferrer");
          }}
          justifyContent="center"
        >
          {t("istoselidaVivliothikis")}
        </Button>
        <Button
          color={useColorModeValue(colors.primary, colors.lightBg)}
          variant="ghost"
          fontWeight="bold"
          fontFamily="Syne"
          fontSize={{ base: "lg", lg: "2xl" }}
          rightIcon={
            <Box ml="0.5rem">
              <svg
                width="15px"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.873535 9L8.91951 1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  stroke={useColorModeValue(colors.primary, colors.lightBg)}
                />
                <path
                  d="M0.873535 1H8.91951V9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  stroke={useColorModeValue(colors.primary, colors.lightBg)}
                />
              </svg>
            </Box>
          }
          onClick={(e) => {
            window.open("https://uowm-opac.seab.gr/", "_blank", "noopener,noreferrer");
          }}
          justifyContent="center"
        >
          {t("katalogosbibliothikis")}
        </Button>
      </Flex>
    </Flex>
  );
}
