import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { AppPreview } from "@/components/sections/AppPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LearningModes } from "@/components/sections/LearningModes";
import { HowModesWork } from "@/components/sections/HowModesWork";
import { Transformation } from "@/components/sections/Transformation";
import { PricingWithStripe as Pricing } from "@/components/sections/PricingWithStripe";
import { Download } from "@/components/sections/Download";

export default function Home() {
  return (
    <main className="">
      <Header />
      <Hero />
      <Features />
      <AppPreview />
      <HowItWorks />
      <LearningModes />
      <HowModesWork />
      <Transformation />
      <Pricing />
      <Download />
      <Footer />
    </main>
  );
}
