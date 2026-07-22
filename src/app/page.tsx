import { MatchTicker } from "@/components/MatchTicker";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StadiumStrip } from "@/components/StadiumStrip";
import { FixturesDashboard } from "@/components/FixturesDashboard";
import { YouthCup } from "@/components/YouthCup";
import { Squad } from "@/components/Squad";
import { FanZone } from "@/components/FanZone";
import { News } from "@/components/News";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <MatchTicker />
      <Navbar />
      <main>
        <Hero />
        <StadiumStrip />
        <FixturesDashboard />
        <YouthCup />
        <Squad />
        <FanZone />
        <News />
      </main>
      <Footer />
    </>
  );
}
