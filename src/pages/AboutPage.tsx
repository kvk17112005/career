import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900">
      {/* Navigation */}
      <PublicHeader />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent">About Cavario.ai</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Empowering job seekers with AI-powered resume building</p>
          </div>

          <div className="max-w-none mb-12 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg">
            <p className="text-lg text-slate-700 leading-relaxed mb-8 first-letter:text-xl font-medium">
              Cavario.ai is a modern, AI-powered resume builder designed to help job seekers create compelling, ATS-optimized resumes that actually get noticed by recruiters and hiring managers.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
                <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">Our Mission</h2>
                <p className="text-slate-700 leading-relaxed">
                  We believe everyone deserves a professional resume that showcases their unique skills and achievements. Our mission is to democratize resume building by providing intelligent tools that make the process simple, fast, and effective.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-200">
                <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Why Cavario.ai?</h2>
                <p className="text-slate-700 leading-relaxed">
                  Founded by career professionals and AI enthusiasts, we've combined human expertise with artificial intelligence to create the most intuitive resume builder available.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-16 mb-8 text-center text-slate-900">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="flex gap-4 bg-gradient-to-br from-yellow-50 to-white p-4 rounded-lg border border-yellow-100">
                <span className="text-2xl">✨</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">AI-powered chat assistant</h3>
                  <p className="text-slate-600 text-sm">Personalized guidance for every step</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-blue-50 to-white p-4 rounded-lg border border-blue-100">
                <span className="text-2xl">👁️</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Real-time preview</h3>
                  <p className="text-slate-600 text-sm">Live editing and instant updates</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-orange-50 to-white p-4 rounded-lg border border-orange-100">
                <span className="text-2xl">⚡</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">ATS-optimized</h3>
                  <p className="text-slate-600 text-sm">Pass applicant tracking systems</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-purple-50 to-white p-4 rounded-lg border border-purple-100">
                <span className="text-2xl">📥</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Multiple formats</h3>
                  <p className="text-slate-600 text-sm">PDF, DOCX, and more</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-pink-50 to-white p-4 rounded-lg border border-pink-100">
                <span className="text-2xl">💡</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Smart suggestions</h3>
                  <p className="text-slate-600 text-sm">Content optimization tips</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-green-50 to-white p-4 rounded-lg border border-green-100">
                <span className="text-2xl">♾️</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Unlimited storage</h3>
                  <p className="text-slate-600 text-sm">Create and manage multiple resumes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-10 text-white text-center shadow-xl transform hover:scale-105 transition-transform">
            <h2 className="text-3xl font-bold mb-4">Ready to Build Your Perfect Resume?</h2>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of job seekers who've landed their dream jobs with Cavario.ai
            </p>
            <Link to="/signin">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-slate-100 font-bold text-base">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
