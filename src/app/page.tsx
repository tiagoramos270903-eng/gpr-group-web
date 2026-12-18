import { Hero } from "@/components/home/Hero";
import { Solutions } from "@/components/home/Solutions";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Ecosystem } from "@/components/home/Ecosystem";
import { About } from "@/components/home/About";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <HowItWorks />
      <Ecosystem />
      <About />
      <ClosingCta />
    </>
  );
}
