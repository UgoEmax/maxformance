import Hero from "@/components/Hero";
import SubjectSelection from "@/components/SubjectSelection";
import Features from "@/components/Features";
import HowItWorks from "@/components/How-it-works";

export default function page() {
  return (
    <div className="min-h-screen">
      <Hero />
      <SubjectSelection />
      <Features />
      <HowItWorks />
    </div>
  )
}
