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

import { Accordion, Text, Box } from "@chakra-ui/react";
import { ChevronDownIcon } from "../assets/icons";
import { useColorModeValue } from "./ui/color-mode";
import { colors } from "../theme/theme";

export default function FAQCard({ data }) {
  return (
    <Box mx={"0.5rem"} mb={"1rem"}>
      <Accordion.Item value={data.question} border="none">
        <Accordion.ItemTrigger
          _hover={{ bgColor: "transparent" }}
          margin="0 auto"
          width="80vw"
          textAlign="center"
          marginBottom="0.3em"
          color={useColorModeValue("black", "white")}
          border={"solid 2px"}
          borderRadius="1rem"
          borderColor={useColorModeValue(colors.primary, colors.lightBg)}
          bgColor="transparent"
        >
          <Box flex="1" textAlign="center">
            <Text fontFamily="Syne" as={"span"}>
              {data.question}
            </Text>
          </Box>
          <Accordion.ItemIndicator>
            <ChevronDownIcon />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>
          <Accordion.ItemBody>
            <Box margin="0 auto" width="80vw" fontFamily="Syne" border="none">
              {data.panel}
            </Box>
          </Accordion.ItemBody>
        </Accordion.ItemContent>
      </Accordion.Item>
    </Box>
  );
}
