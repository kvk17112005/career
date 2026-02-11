import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import PublicHeader from "@/components/PublicHeader";

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: "Choose Your Path",
      description: "Select between AI-guided chat, manual builder, or quick generation based on your preference."
    },
    {
      number: 2,
      title: "Build Your Resume",
      description: "Add your experience, education, skills, and achievements. AI suggestions help optimize content."
    },
    {
      number: 3,
      title: "Customize & Perfect",
      description: "Fine-tune formatting, colors, and layout. Preview your resume in real-time."
    },
    {
      number: 4,
      title: "Download & Apply",
      description: "Export as PDF or use directly for applications. Your resume is ATS-optimized by default."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900">
      {/* Navigation */}
      <PublicHeader />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-20">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent">How It Works</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">Our simple 4-step process makes creating a professional resume easy and fast</p>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-6 items-start bg-white/60 backdrop-blur-sm p-8 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 text-white font-bold text-2xl shadow-lg">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">{step.title}</h3>
                  <p className="text-slate-700 text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mt-24">
            <h2 className="text-4xl font-bold mb-16 text-center text-slate-900">Why Choose Cavario.ai?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4 bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-200 hover:shadow-lg transition-shadow">
                <CheckCircle2 className="w-8 h-8 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-slate-900">ATS-Optimized</h3>
                  <p className="text-slate-700">Your resume passes applicant tracking systems to reach hiring managers.</p>
                </div>
              </div>

              <div className="flex gap-4 bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-200 hover:shadow-lg transition-shadow">
                <CheckCircle2 className="w-8 h-8 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-slate-900">AI-Powered Suggestions</h3>
                  <p className="text-slate-700">Get intelligent recommendations to improve your content and impact.</p>
                </div>
              </div>

              <div className="flex gap-4 bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-shadow">
                <CheckCircle2 className="w-8 h-8 text-purple-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-slate-900">Multiple Paths</h3>
                  <p className="text-slate-700">Choose AI guidance, manual creation, or instant generation - whatever works for you.</p>
                </div>
              </div>

              <div className="flex gap-4 bg-gradient-to-br from-pink-50 to-white p-6 rounded-xl border border-pink-200 hover:shadow-lg transition-shadow">
                <CheckCircle2 className="w-8 h-8 text-pink-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-slate-900">Professional Templates</h3>
                  <p className="text-slate-700">Choose from industry-standard designs that impress recruiters.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-24 text-center">
            <Link to="/signin">
              <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold px-8 py-6 text-lg shadow-lg">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
