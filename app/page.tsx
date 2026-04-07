import { HeroSection } from "../components/HeroSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { EventsSection } from "../components/EventsSection";
import { HerePhotosSection } from "../components/HerePhotosSection";
import { VideoSection } from "../components/VideoSection";
import { DonorsSection } from "../components/DonorsSection";
import { JoiningSection } from "../components/JoiningSection";
import { ReadySection } from "../components/ReadySection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <EventsSection />
      <HerePhotosSection />
      <VideoSection />
      <DonorsSection />
      <JoiningSection />
      <ReadySection />
      <Footer />
    </main>
  );
}
