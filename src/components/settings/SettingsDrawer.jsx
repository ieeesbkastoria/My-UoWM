import { Drawer, Portal, Flex, Box, Button } from "@chakra-ui/react";
import { useColorModeValue } from "../ui/color-mode";
import {
    FaQuestionCircle,
    FaInfoCircle,
    FaFileAlt,
    FaShareAlt,
    FaGitlab,
    FaBook,
    FaRegComment,
    FaCookieBite,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { CloseIcon } from "../../assets/icons";
import { useTranslation } from "react-i18next";
import LanguagePicker from "./LanguagePicker";
import SettingsOption from "./SettingsOption";
import ThemeToggle from "./ThemeToggle";
import { colors } from "../../theme/theme";
import { resetConsent } from "../../analytics";

export function SettingsDrawer({ isOpen, onClose }) {
    const { t } = useTranslation();
    const handleShare = (e) => {
        const shareOpts = {
            title: "my-UWoM",
            url: "https://github.com/ieeesbkastoria/My-UoWM",
        };
        // on PCs the function does not exist we can define another behavior
        if (navigator.canShare) {
            if (navigator.canShare(shareOpts)) {
                navigator.share(shareOpts);
            }
        }


    };
    return (
        <Drawer.Root
            placement="end"
            open={isOpen}
            onOpenChange={(e) => {
                if (!e.open) onClose();
            }}
            size={{ base: "full", sm: "md", md: "lg" }}
        >
            <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
            <Drawer.Content>
                <Drawer.Header
                    color={useColorModeValue(colors.primary, colors.lightBg)}
                    backgroundColor={useColorModeValue(colors.lightBg, "black")}
                    borderBottomWidth="1px"
                    fontFamily="Syne"
                >
                    {t("settings_title")}
                </Drawer.Header>
                <Drawer.Body
                    backgroundColor={useColorModeValue(colors.lightBg, "black")}
                    fontFamily="Syne"
                >
                    <Flex
                        direction="column"
                        fontFamily="Syne"
                        justifyItems={"center"}
                        color={useColorModeValue(colors.primary, colors.lightBg)}
                        borderRadius="0.5rem"
                        my={"2rem"}
                    >
                        <LanguagePicker />
                    </Flex>
                    <Box>
                        <Flex
                            w="100%"
                            alignItems="flex-start"
                            justifyContent={"space-between"}
                            color={useColorModeValue(colors.primary, colors.lightBg)}
                            my={"2rem"}
                        >
                            <ThemeToggle />
                        </Flex>

                        <Box
                            color={useColorModeValue(colors.primary, colors.lightBg)}
                            alignItems="flex-start"
                            justifyContent={"space-between"}
                        >
                            <Link to={"/faq"}>
                                <SettingsOption Icon={FaQuestionCircle} onClick={onClose} text={t("frequent_questions")} />
                            </Link>

                            <Link to={"/about"}>
                                <SettingsOption Icon={FaInfoCircle} onClick={onClose} text={t("about_us")} />
                            </Link>

                            <a
                                href="https://gitlab.com/opensourceuom/myUoM/-/blob/main/LICENSE"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <SettingsOption Icon={FaFileAlt} onClick={onClose} text={t("license")} />
                            </a>
                            <a
                                href={t("app_manual_link")}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <SettingsOption Icon={FaBook} onClick={onClose} text={t("app_manual")} />

                            </a>
                            {/* <SettingsOption Icon={FaShareAlt} onClick={handleShare} text={t("share_app")} /> */}
                            <a
                                href="https://netsim.cs.uowm.gr/gitlab/ieee-lab/my.cs.uowm"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <SettingsOption Icon={FaGitlab} onClick={onClose} text={t("gitlab_contribute")} />
                            </a>
                            <a
                                href="https://forms.gle/FhbS51RGeBb1xzKi7"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <SettingsOption Icon={FaRegComment} onClick={onClose} text={t("form_feedback")} />
                            </a>
                            {/* Reload so an already loaded GA script is dropped and the banner asks again */}
                            <SettingsOption
                                as="button"
                                Icon={FaCookieBite}
                                onClick={() => {
                                    resetConsent();
                                    window.location.reload();
                                }}
                                text={t("consent_settings")}
                            />
                        </Box>
                    </Box>
                </Drawer.Body>

                <Drawer.Footer
                    backgroundColor={useColorModeValue(colors.lightBg, "black")}
                    color={useColorModeValue(colors.primary, colors.lightBg)}
                    justifyContent={"center"}
                >
                    <Button
                        onClick={onClose}
                        variant="ghost"
                        fontWeight="bold"
                        fontFamily="Syne"
                        fontSize={{ base: "sm", lg: "lg" }}
                        _hover={{ bg: "transparent" }}
                    >
                        <Box ml="0.5rem" pt="0.4rem">
                            <CloseIcon />
                        </Box>
                        {t("close")}
                    </Button>
                </Drawer.Footer>
            </Drawer.Content>
            </Drawer.Positioner>
            </Portal>
        </Drawer.Root>);
}
