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

import { useEffect } from "react";
import {
  useDisclosure,
  Box,
} from "@chakra-ui/react";
import { SettingsIcon } from "../../assets/icons";
import { SettingsDrawer } from "./SettingsDrawer";
import { useTranslation } from "react-i18next";
export default function MenuButton() {
  const { t } = useTranslation();
  const { open: isOpen, onOpen, onClose } = useDisclosure();
  // Close the drawer when the user presses the browser's back button
  useEffect(() => {
    window.addEventListener("popstate", onClose);
    return () => window.removeEventListener("popstate", onClose);
  }, [onClose]);

  const handleClick = () => {
    window.history.pushState(null, "", window.location.href);
    onOpen();
  };

  return (
    <>
      <Box
        as="button"
        type="button"
        display="block"
        w={{ sm: "30px", lg: "40px" }}
        cursor="pointer"
        aria-label={t("settings_title")}
        onClick={handleClick}
        fontFamily="Syne"
      >
        <SettingsIcon />
      </Box>
      {/* Settings Page */}
      <SettingsDrawer isOpen={isOpen} onClose={onClose} />
    </>
  );
}


