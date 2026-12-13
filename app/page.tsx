import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/How-it-works";

export default function page() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <HowItWorks />
    </div>
  )
}
