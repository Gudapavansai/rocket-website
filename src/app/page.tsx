import { Navbar } from "@/components/Navbar";
import RocketScrollytelling from "@/components/RocketScrollytelling";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505] text-white selection:bg-accent-blue/30">
      <Navbar />
      
      {/* Hero / Scrollytelling Section */}
      <RocketScrollytelling />

      {/* Footer / Final Stats */}
      <section className="relative z-10 py-32 px-12 md:px-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-24">
          <Stat label="Total Height" value="120m" />
          <Stat label="Payload to LEO" value="100t" />
          <Stat label="Thrust" value="12MN" />
        </div>
        <div className="mt-48 text-center text-white/20 text-sm tracking-widest uppercase">
          © 2026 Stellaris Aerospace. All rights reserved.
        </div>
      </section>
    </main>
  );
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col items-center md:items-start">
    <span className="text-white/40 uppercase tracking-widest text-xs font-bold mb-2">
      {label}
    </span>
    <span className="text-5xl md:text-7xl font-bold tracking-tighter">
      {value}
    </span>
  </div>
);
