import { Box, Tabs } from "@chakra-ui/react";
import { useTranslation } from "react-i18next";
import ServicesCard from "./ServicesCard";

// Tabs of link cards, styled like Chakra v2's "enclosed" tabs
export default function ServiceTabs({ groups }) {
  const { t } = useTranslation();

  return (
    <Box>
      <Tabs.Root
        defaultValue={groups[0]?.tabNameKey}
        variant="plain"
        fontFamily="Syne"
      >
        <Tabs.List
          display="flex"
          flex="1"
          minH="0"
          mb="-1px"
          borderBottom="1px solid"
          borderColor="inherit"
        >
          {groups.map(({ tabNameKey }) => (
            <Tabs.Trigger
              key={tabNameKey}
              value={tabNameKey}
              h="auto"
              minW="0"
              px={4}
              py={2}
              fontSize="md"
              lineHeight="1.5"
              fontWeight="normal"
              color="inherit"
              border="1px solid"
              borderColor="transparent"
              borderRadius="0"
              borderTopRadius="md"
              mb="-1px"
              cursor="pointer"
              _selected={{
                color: "inherit",
                borderColor: "inherit",
                borderBottomColor: { base: "white", _dark: "#1A202C" },
              }}
            >
              {t(tabNameKey)}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {groups.map(({ tabNameKey, services }) => (
          <Tabs.Content key={tabNameKey} value={tabNameKey} p={4}>
            {services.map((service) => (
              <ServicesCard
                srv={{ ...service, title: t(service.titleKey) }}
                key={service.url}
              />
            ))}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Box>
  );
}
