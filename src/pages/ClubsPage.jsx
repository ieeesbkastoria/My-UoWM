import ServiceTabs from "../components/ServiceTabs";
import { useClubs } from "../hooks";

export default function ClubsPage() {
  return <ServiceTabs groups={useClubs()} />;
}
