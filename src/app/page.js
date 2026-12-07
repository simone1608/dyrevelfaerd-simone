import HomeHero from "../components/HomeHero";
import Newsletter from "../components/Newsletter";
import EmergencyBanner from "../components/EmergencyBanner";

export default function Home() {
  return (
    <main className="home">
      <HomeHero />
      <Newsletter />
      <EmergencyBanner />
    </main>
  );
}
