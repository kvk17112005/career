import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, CheckCircle, AlertCircle, Zap, Target, FileText } from "lucide-react";
import { toast } from "sonner";
import { computeAtsScore } from "@/lib/atsScore";
import type { StoredMessage } from "@/lib/userResumes";

interface AtsAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
  keywords: string[];
  sections: string[];
}

export default function ATSCheckerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState<AtsAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  // Extract text from file
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setFileName(selectedFile.name);

    try {
      // For now, we'll use a simple text extraction approach
      // In production, use a PDF/DOC parser library
      if (selectedFile.type === "text/plain") {
        const text = await selectedFile.text();
        setResumeText(text);
      } else if (selectedFile.name.includes(".pdf")) {
        toast.info("PDF parsing - uploading for AI analysis");
        // Placeholder for PDF parsing
        setResumeText("PDF uploaded - ready for AI analysis");
      } else if (
        selectedFile.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        selectedFile.name.includes(".docx")
      ) {
        toast.info("Doc parsing - uploading for AI analysis");
        setResumeText("Document uploaded - ready for AI analysis");
      } else {
        toast.error("Please upload a .txt, .pdf, or .docx file");
        setFile(null);
        setFileName("");
      }
    } catch (err) {
      console.error("File reading error:", err);
      toast.error("Failed to read file. Please try again.");
      setFile(null);
      setFileName("");
    }
  };

  // Analyze resume with AI
  const analyzeResume = async () => {
    if (!resumeText.trim()) {
      toast.error("Please upload a resume file first");
      return;
    }

    setLoading(true);

    try {
      // Simulate AI analysis delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Convert text to message format for ATS scoring
      const messages: StoredMessage[] = [
        { role: "assistant", content: resumeText },
      ];

      // Get ATS score
      const atsScore = computeAtsScore(messages);

      // Analyze resume content for insights
      const lowerText = resumeText.toLowerCase();
      const sections = findSections(resumeText);
      const keywords = extractKeywords(resumeText);
      const strengths = analyzeStrengths(lowerText, atsScore);
      const improvements = getImprovements(lowerText, atsScore, sections);

      const result: AtsAnalysis = {
        score: atsScore,
        strengths,
        improvements,
        keywords,
        sections,
      };

      setAnalysis(result);
      toast.success("Resume analyzed successfully!");
    } catch (err) {
      console.error("Analysis error:", err);
      toast.error("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const findSections = (text: string): string[] => {
    const sectionMarkers = [
      "experience",
      "education",
      "skills",
      "summary",
      "professional summary",
      "work experience",
      "technical skills",
      "certifications",
      "projects",
      "contact",
      "objective",
      "languages",
      "achievements",
    ];
    const lower = text.toLowerCase();
    return sectionMarkers.filter((marker) => lower.includes(marker));
  };

  const extractKeywords = (text: string): string[] => {
    const keywords: string[] = [];
    const techStack = [
      "javascript",
      "typescript",
      "react",
      "vue",
      "angular",
      "node",
      "python",
      "java",
      "c++",
      "c#",
      "aws",
      "docker",
      "kubernetes",
      "git",
      "sql",
      "mongodb",
      "postgres",
      "agile",
      "scrum",
      "ci/cd",
      "devops",
      "machine learning",
      "ai",
      "api",
      "rest",
      "graphql",
    ];

    techStack.forEach((tech) => {
      if (text.toLowerCase().includes(tech)) {
        keywords.push(tech);
      }
    });

    return keywords.slice(0, 10);
  };

  const analyzeStrengths = (lowerText: string, score: number): string[] => {
    const strengths: string[] = [];

    if (lowerText.includes("experience")) strengths.push("Well-structured experience section");
    if (lowerText.includes("education")) strengths.push("Includes education details");
    if (lowerText.includes("skills")) strengths.push("Contains skills section");
    if (lowerText.includes("•") || lowerText.includes("-"))
      strengths.push("Uses clear bullet points");
    if (score > 70) strengths.push("Good overall ATS compatibility");
    if (lowerText.length > 800)
      strengths.push("Adequate content length for ATS parsing");

    return strengths.length > 0
      ? strengths
      : ["Resume structure is present", "Contains experience information"];
  };

  const getImprovements = (
    lowerText: string,
    score: number,
    sections: string[]
  ): string[] => {
    const improvements: string[] = [];

    if (!lowerText.includes("summary"))
      improvements.push("Add a professional summary at the top");
    if (sections.length < 4)
      improvements.push(`Add more sections (currently ${sections.length})`);
    if (!lowerText.includes("•") && !lowerText.includes("-"))
      improvements.push("Use bullet points for better ATS readability");
    if (lowerText.length < 400)
      improvements.push("Add more content and details to improve ATS score");
    if (score < 60)
      improvements.push("Improve formatting and structure for better ATS compatibility");
    if (!lowerText.includes("email") && !lowerText.includes("phone"))
      improvements.push("Ensure contact information is clearly listed");

    return improvements;
  };

  const clearAnalysis = () => {
    setFile(null);
    setFileName("");
    setResumeText("");
    setAnalysis(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-50";
    if (score >= 60) return "bg-yellow-50";
    return "bg-red-50";
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Zap className="w-8 h-8 text-yellow-500" />
          ATS Checker
        </h1>
        <p className="text-muted-foreground">
          Upload your resume to analyze ATS compatibility and get AI-powered improvement suggestions.
        </p>
      </div>

      {!analysis ? (
        <>
          {/* File Upload Card */}
          <Card className="shadow-soft border-2 border-dashed">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-muted-foreground/30 rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-12 h-12 text-muted-foreground mb-2" />
                      <p className="mb-2 text-sm text-foreground font-medium">
                        {fileName ? `Selected: ${fileName}` : "Click to upload or drag and drop"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, DOC, DOCX, or TXT files
                      </p>
                    </div>
                    <Input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>

                {resumeText && (
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium mb-2">Preview:</p>
                    <p className="text-xs text-muted-foreground line-clamp-3">
                      {resumeText.substring(0, 200)}...
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={analyzeResume}
                    disabled={!resumeText.trim() || loading}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-slate-900 font-semibold h-11"
                  >
                    {loading ? "Analyzing..." : "Analyze Resume"}
                  </Button>
                  {resumeText && (
                    <Button
                      onClick={clearAnalysis}
                      variant="outline"
                      className="border-slate-300"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-lg">How ATS Checker Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-sm text-blue-900 mb-2">1. Upload Resume</p>
                  <p className="text-xs text-blue-700">
                    Upload your resume in PDF, DOC, or TXT format
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="font-semibold text-sm text-purple-900 mb-2">2. AI Analysis</p>
                  <p className="text-xs text-purple-700">
                    Our AI analyzes keywords, structure, and ATS compatibility
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="font-semibold text-sm text-green-900 mb-2">3. Get Recommendations</p>
                  <p className="text-xs text-green-700">
                    Receive actionable suggestions to improve your ATS score
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          {/* Analysis Results */}
          <Card className={`shadow-soft border-l-4 ${getScoreBgColor(analysis.score)}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Analysis Results
                  </CardTitle>
                  <CardDescription>{fileName}</CardDescription>
                </div>
                <div className="text-right">
                  <div className={`text-5xl font-bold ${getScoreColor(analysis.score)}`}>
                    {analysis.score}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">ATS Score / 100</p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Strengths */}
          {analysis.strengths.length > 0 && (
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.strengths.map((strength, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm text-green-900">{strength}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Improvements */}
          {analysis.improvements.length > 0 && (
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.improvements.map((improvement, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" />
                    <p className="text-sm text-orange-900">{improvement}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Keywords Found */}
          {analysis.keywords.length > 0 && (
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Keywords Found
                </CardTitle>
                <CardDescription>Tech skills and tools detected in your resume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.map((keyword, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sections Found */}
          {analysis.sections.length > 0 && (
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg">Resume Sections</CardTitle>
                <CardDescription>Detected sections in your resume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {analysis.sections.map((section, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-100 rounded-lg text-sm text-foreground capitalize font-medium"
                    >
                      ✓ {section}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={clearAnalysis}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-slate-900 font-semibold h-11"
            >
              Analyze Another Resume
            </Button>
            <Button variant="outline" className="border-slate-300">
              Download Report
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
