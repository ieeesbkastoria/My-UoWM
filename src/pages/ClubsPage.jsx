import {
  Box,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import { useColorModeValue } from "../components/ui/color-mode";
import { useTranslation } from "react-i18next";
import ServicesCard from "../components/ServicesCard";
import { useClubs } from "../hooks"
import { colors } from "../theme/theme";
export default function ClubsPage() {
  const { t } = useTranslation();
  const services = useClubs();

  return (
    <Box>
      <Tabs
        fontFamily="Syne"
        variant="enclosed"
        colorScheme={useColorModeValue(colors.primary, colors.lightBg)}
      >
        <TabList flex="1">
          {services.map((service) => (
            <Tab key={service.tabNameKey}>{t(service.tabNameKey)}</Tab>
          ))}
        </TabList>
        <TabPanels>
          {services.map(({ tabNameKey, services: items }) => (
            <TabPanel key={tabNameKey}>
              {items.map((service) => (
                <ServicesCard
                  srv={{ ...service, title: t(service.titleKey) }}
                  key={service.url}
                />
              ))}
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Box>
  );
}
