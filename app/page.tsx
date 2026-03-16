import { AuroraBackground } from "@/components/AuroraBackground";
import { NoiseTexture } from "@/components/NoiseTexture";
import { PageShell } from "@/components/PageShell";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-text-primary">
      <AuroraBackground />
      <NoiseTexture />
      <PageShell />
    </main>
  );
}
