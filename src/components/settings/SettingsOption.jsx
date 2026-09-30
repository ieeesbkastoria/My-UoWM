import { Text, Box } from "@chakra-ui/react";

// Pass as="button" when the option is not already wrapped in a link
export default function SettingsOption({ Icon, text, onClick, as }) {
    return (
        <Box
            as={as}
            type={as === "button" ? "button" : undefined}
            display="flex"
            my={"1.5rem"}
            onClick={onClick}
            cursor={"pointer"}
        >
            <Icon size="1.5rem" aria-hidden="true" />
            <Text
                as="span"
                fontWeight={"bold"}
                fontSize="xl"
                ml="0.5rem"
            >
                {text}
            </Text>
        </Box>
    );
}
