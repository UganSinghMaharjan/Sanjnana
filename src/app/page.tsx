import HeroSection from "./components/Herosection";
import ServiceClusters from "./components/Serviceclusters";
import OurApproach from "./components/Ourapproach";
import ProvenImpact from "./components/Provenimpact";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceClusters />
      <OurApproach />
      <ProvenImpact />
    </>
  );
}
