import Decoder from "@/components/decoder";


export default function HeroSection() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center mb-20">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-12  leading-tight">
        <Decoder text="Build AI Agents in Instantly." animateOn="view" sequential={true} revealDirection="start" speed={60} maxIterations={10} /><br />
        <Decoder text="No Code Required." animateOn="view" sequential={true} revealDirection="start" speed={60} maxIterations={10} /><br />
      </h1>

      {/* Call-to-Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a 
          href="#join-waitlist"
          className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Join the Waitlist
        </a>
      </div>
    </div>
  );
}