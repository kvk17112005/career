import { Mail, Twitter, Linkedin, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div>
            <h4 className="font-bold text-lg">Contact Us</h4>
            <p className="text-slate-600 mt-1">Email: <a href="mailto:contact@cavario.ai" className="text-yellow-600 hover:underline">contact@cavario.ai</a></p>
            <p className="text-slate-600 mt-1">Phone: <a href="tel:+919876543210" className="text-slate-700">+91 98765 43210</a></p>
          </div>

          <div className="flex flex-col items-start">
            <h4 className="font-bold text-lg">Follow Us</h4>
            <div className="flex gap-3 mt-2">
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter" className="text-slate-600 hover:text-blue-500">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-600 hover:text-blue-700">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-slate-600 hover:text-blue-600">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-slate-600 hover:text-pink-500">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="text-slate-600 text-sm">
            <div>© {new Date().getFullYear()} Cavario.ai</div>
            <div className="mt-1">Built with care • <Link to="/about" className="text-yellow-600 hover:underline">About</Link></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
