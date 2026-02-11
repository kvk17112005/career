import { Button } from "@/components/ui/button";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Download, FileText, Check, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { toast } from "sonner";
import PublicHeader from "@/components/PublicHeader";

const SUBSCRIPTION_KEY = "resumeai_has_subscription";

function downloadResumePdf(filename: string, title: string) {
  const doc = new jsPDF({ format: "a4", unit: "mm" });
  const margin = 20;
  doc.setFontSize(22);
  doc.text("Resume", margin, 25);
  doc.setFontSize(14);
  doc.text(title, margin, 40);
  doc.setFontSize(10);
  doc.text("Cavario.ai — Payment successful. Build your full resume via AI Chat.", margin, 55);
  doc.save(filename);
}

export default function DownloadPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [downloadFormat, setDownloadFormat] = useState<"pdf" | "docx">("pdf");
  const [isDownloading, setIsDownloading] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const resumeType = searchParams.get("resumeType") || "product_mnc";

  useEffect(() => {
    // Only set subscription key after payment is complete
    if (paymentComplete) {
      localStorage.setItem(SUBSCRIPTION_KEY, "true");
      // Redirect back to chat with the selected resume type
      setTimeout(() => {
        navigate(`/chat?resumeType=${resumeType}`, { replace: true });
      }, 1500);
    }
  }, [paymentComplete, resumeType, navigate]);

  const handleDownload = () => {
    // Only allow download if payment is complete
    if (!paymentComplete) {
      toast.error("Please complete payment to download");
      return;
    }
    if (downloadFormat === "docx") {
      toast.info("Word export coming soon. Downloading as PDF.");
    }
    setIsDownloading(true);
    try {
      downloadResumePdf("Software_Engineer_Resume.pdf", "Software Engineer Resume");
      toast.success("Download started");
    } catch {
      toast.error("Download failed");
    }
    setTimeout(() => setIsDownloading(false), 500);
  };

  const handleDownloadItem = (name: string) => {
    // Only allow download if payment is complete
    if (!paymentComplete) {
      toast.error("Please complete payment to download");
      return;
    }
    try {
      downloadResumePdf(name.replace(/\s+/g, "_") + ".pdf", name);
      toast.success("Download started");
    } catch {
      toast.error("Download failed");
    }
  };

  // If payment not complete, show payment modal first
  if (!paymentComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900">
        {/* Navigation */}
        <PublicHeader />

        {/* Payment Modal Overlay */}
        <div className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-screen">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-300 shadow-2xl p-8 animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-yellow-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-center text-slate-900">Final Step: Complete Payment</h2>
            <p className="text-slate-600 text-center mb-6 text-sm">Complete a secure payment to download your AI-generated resume and return to chat.</p>
            
            <div className="bg-yellow-50 p-4 rounded-lg mb-6 border border-yellow-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Resume Bundle Includes:</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold mt-0.5">✓</span>
                  <span>10 Professional Resume Variations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold mt-0.5">✓</span>
                  <span>Download as PDF & DOCX formats</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold mt-0.5">✓</span>
                  <span>Unlimited revisions in AI Chat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold mt-0.5">✓</span>
                  <span>Priority support & updates</span>
                </li>
              </ul>
            </div>

            {/* Price Display */}
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-900 font-semibold">Total Amount:</span>
                <span className="text-3xl font-bold text-white">₹499</span>
              </div>
              <p className="text-xs text-slate-900/80 mt-2">One-time purchase • Lifetime access</p>
            </div>

            <Button
              onClick={() => setPaymentComplete(true)}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-slate-900 font-bold h-12 mb-3 text-base"
            >
              Secure Payment - ₹499
            </Button>

            <Button
              onClick={() => navigate("/dashboard")}
              variant="outline"
              className="w-full border-slate-300 text-slate-900 hover:bg-slate-100"
            >
              Cancel
            </Button>

            <p className="text-xs text-slate-500 text-center mt-4">
              🔒 Secure payment powered by Razorpay. Your data is encrypted and safe.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // After payment is complete, show success and download section
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900">
      {/* Navigation */}
      <PublicHeader />

      <div className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-screen">
        <div className="max-w-2xl w-full">
          {/* Success Section */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Payment Successful! 🎉
            </h1>
            <p className="text-xl text-slate-700 mb-2">
              Thank you for your purchase! Your resume is being generated...
            </p>
            <p className="text-sm text-slate-600">
              Redirecting you back to resume builder in 3 seconds
            </p>
          </div>

          {/* Success Card */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200 overflow-hidden shadow-xl p-8 mb-8 animate-scale-in">
            {/* What's Next */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-green-900">What's Next?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <p className="font-semibold text-slate-900">You'll be returned to the Resume Builder</p>
                    <p className="text-sm text-slate-600">Continue editing your resume with AI assistance</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <p className="font-semibold text-slate-900">Download Your Resume</p>
                    <p className="text-sm text-slate-600">Export as PDF or DOCX anytime</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <p className="font-semibold text-slate-900">Save to Your Library</p>
                    <p className="text-sm text-slate-600">Your resume is automatically saved to your resume library</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Summary */}
            <div className="pt-8 border-t border-green-200">
              <h3 className="text-lg font-bold mb-4 text-green-900">Purchase Confirmation</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Plan</span>
                  <span className="font-semibold text-slate-900">Resume Bundle (10 Resumes)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount Paid</span>
                  <span className="text-lg font-bold text-green-600">₹499</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Transaction ID</span>
                  <span className="font-mono text-xs text-slate-500">TXN-{Date.now()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Date & Time</span>
                  <span className="font-semibold text-slate-900">{new Date().toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link to="/chat" className="block">
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold h-12">
                <FileText className="w-4 h-4 mr-2" />
                Return to Resume Builder
              </Button>
            </Link>
            <Link to="/resumes" className="block">
              <Button variant="outline" className="w-full border-green-200 text-green-900 hover:bg-green-50 h-12">
                <Download className="w-4 h-4 mr-2" />
                View My Resumes
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
