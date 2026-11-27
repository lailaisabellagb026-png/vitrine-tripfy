import { Nav } from "@/components/Nav";
import { HeroScene } from "@/components/HeroScene";
import { HowItWorks } from "@/components/HowItWorks";
import { Together } from "@/components/Together";
import { Community } from "@/components/Community";
import { Details } from "@/components/Details";
import { Download } from "@/components/Download";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroScene />
        <HowItWorks />
        <Together />
        <Community />
        <Details />
        <Download />
      </main>
      <Footer />
    </>
  );
}
