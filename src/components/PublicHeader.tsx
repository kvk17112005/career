import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

export default function PublicHeader() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:shadow-yellow-500/50 transition-all">
              <FileText className="w-5 h-5 text-slate-900" />
            </div>
            <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600">Cavario.ai</span>
          </Link>
          <div className="flex gap-2 sm:gap-4">
            <Link to="/">
              <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 transition-all">
                Home
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 transition-all">
                About
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 transition-all">
                How It Works
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 transition-all">
                Pricing
              </Button>
            </Link>
            <Link to="/signin">
              <Button variant="outline" className="border-slate-300 text-slate-900 hover:bg-slate-100 transition-all">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-slate-900 font-semibold transition-all shadow-md hover:shadow-lg">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
