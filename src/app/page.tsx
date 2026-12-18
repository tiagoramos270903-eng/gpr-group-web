import { Hero } from "@/components/home/Hero";
import { Solutions } from "@/components/home/Solutions";
import { HowItWorks } from "@/components/home/HowItWorks";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <HowItWorks />
      <About />
      <Contact />
    </>
  );
}
