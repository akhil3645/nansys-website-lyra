import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InfrastructureOverview from "@/components/InfrastructureOverview";
import CalculationEngine from "@/components/CalculationEngine";
import DataIntegrations from "@/components/DataIntegrations";
import ReportingAnalytics from "@/components/ReportingAnalytics";
import EnterpriseControls from "@/components/EnterpriseControls";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InfrastructureOverview />
        <CalculationEngine />
        <DataIntegrations />
        <ReportingAnalytics />
        <EnterpriseControls />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
