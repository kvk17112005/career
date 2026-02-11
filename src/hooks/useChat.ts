import { useState, useCallback } from "react";
import { toast } from "sonner";

type Message = { role: "user" | "assistant"; content: string };

export type ResumeCategory = "product_mnc" | "service_it" | "startup" | "overseas_ats";

// Use mock AI by default if backend is not available
const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL || "http://localhost:3000"}/functions/v1/resume-chat`;
const USE_MOCK_AI = true; // Set to false when Supabase backend is deployed

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [category, setCategory] = useState<ResumeCategory | null>(null);

  const initializeChat = useCallback(async (selectedCategory: ResumeCategory) => {
    if (isInitialized || isLoading) return;

    setCategory(selectedCategory);
    setIsLoading(true);
    setIsInitialized(true);

    let assistantSoFar = "";

    const upsertAssistant = (nextChunk: string) => {
      assistantSoFar += nextChunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      await streamChat({
        messages: [],
        category: selectedCategory,
        onDelta: upsertAssistant,
        onDone: () => setIsLoading(false),
      });
    } catch (error) {
      console.error("Failed to initialize chat:", error);
      setIsLoading(false);
      toast.error("Failed to connect. Please refresh and try again.");
    }
  }, [isInitialized, isLoading]);

  const sendMessage = useCallback(async (input: string) => {
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    let assistantSoFar = "";
    
    const upsertAssistant = (nextChunk: string) => {
      assistantSoFar += nextChunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      await streamChat({
        messages: [...messages, userMsg],
        category: category ?? undefined,
        onDelta: upsertAssistant,
        onDone: () => setIsLoading(false),
      });
    } catch (error) {
      console.error("Failed to send message:", error);
      setIsLoading(false);
      toast.error("Failed to send message. Please try again.");
    }
  }, [messages, category]);

  const resetChat = useCallback(() => {
    setMessages([]);
    setIsInitialized(false);
    setCategory(null);
  }, []);

  return { messages, isLoading, sendMessage, initializeChat, resetChat, isInitialized, category };
}

async function streamChat({
  messages,
  category,
  onDelta,
  onDone,
}: {
  messages: Message[];
  category?: ResumeCategory;
  onDelta: (deltaText: string) => void;
  onDone: () => void;
}) {
  // Use mock AI if enabled or if backend is not available
  if (USE_MOCK_AI) {
    await mockStreamChat({ messages, category, onDelta, onDone });
    return;
  }

  // Otherwise use real Supabase backend
  const resp = await fetch(CHAT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify({ messages, category }),
  });

  if (!resp.ok) {
    const errorData = await resp.json().catch(() => ({}));
    if (resp.status === 429) {
      throw new Error(errorData.error || "Rate limit exceeded. Please wait a moment.");
    }
    if (resp.status === 402) {
      throw new Error(errorData.error || "Usage limit reached.");
    }
    throw new Error(errorData.error || "Failed to connect to AI service");
  }

  if (!resp.body) throw new Error("No response body");

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let textBuffer = "";
  let streamDone = false;

  while (!streamDone) {
    const { done, value } = await reader.read();
    if (done) break;
    textBuffer += decoder.decode(value, { stream: true });

    let newlineIndex: number;
    while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
      let line = textBuffer.slice(0, newlineIndex);
      textBuffer = textBuffer.slice(newlineIndex + 1);

      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (line.startsWith(":") || line.trim() === "") continue;
      if (!line.startsWith("data: ")) continue;

      const jsonStr = line.slice(6).trim();
      if (jsonStr === "[DONE]") {
        streamDone = true;
        break;
      }

      try {
        const parsed = JSON.parse(jsonStr);
        const content = parsed.choices?.[0]?.delta?.content as string | undefined;
        if (content) onDelta(content);
      } catch {
        textBuffer = line + "\n" + textBuffer;
        break;
      }
    }
  }

  if (textBuffer.trim()) {
    for (let raw of textBuffer.split("\n")) {
      if (!raw) continue;
      if (raw.endsWith("\r")) raw = raw.slice(0, -1);
      if (raw.startsWith(":") || raw.trim() === "") continue;
      if (!raw.startsWith("data: ")) continue;
      const jsonStr = raw.slice(6).trim();
      if (jsonStr === "[DONE]") continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const content = parsed.choices?.[0]?.delta?.content as string | undefined;
        if (content) onDelta(content);
      } catch { /* ignore */ }
    }
  }

  onDone();
}

// Mock AI responses for testing without backend
async function mockStreamChat({
  messages,
  category,
  onDelta,
  onDone,
}: {
  messages: Message[];
  category?: ResumeCategory;
  onDelta: (deltaText: string) => void;
  onDone: () => void;
}) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const userMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
  const messageCount = messages.length;

  let response = "";

  // Initial greeting
  if (messageCount === 1) {
    if (category === "product_mnc") {
      response = "Great! I'll help you build a professional resume tailored for Product-Based MNCs like Google, Microsoft, Amazon, and Meta.\n\nLet's start with the basics. What's your full name and best contact email?";
    } else if (category === "service_it") {
      response = "Perfect! I'm here to help you create a resume optimized for Service-Based IT companies like TCS, Infosys, and Accenture.\n\nFirst, what's your full name and email address?";
    } else if (category === "startup") {
      response = "Excellent! I'll craft a resume that highlights your startup mindset and ownership.\n\nLet's begin. What's your full name and contact email?";
    } else {
      response = "Great! I'll help you build a resume optimized for overseas ATS systems and international applications.\n\nWhat's your full name and email address?";
    }
  }
  // Follow-up questions based on conversation flow
  else if (messageCount === 3) {
    if (userMessage.includes("years") || userMessage.includes("experience")) {
      response = "Thanks! Now, what's your current or last job title and company? Also, how many years of experience do you have in total?";
    } else {
      response = "Perfect! Now tell me about your professional experience. What's your current or last job title, and how many years have you been working?";
    }
  } else if (messageCount === 5) {
    if (category === "product_mnc") {
      response = "Excellent! Now, let's talk about your achievements. Can you share 2-3 key accomplishments with metrics? For example, 'Improved API response time by 40%' or 'Led a team that shipped features to 2M+ users'.";
    } else if (category === "service_it") {
      response = "Great! What tech stack and frameworks have you worked with? (e.g., Java, Python, React, SQL Server, AWS, etc.)";
    } else {
      response = "Perfect! What's a project or initiative you owned end-to-end? Tell me about your biggest win and what made it successful.";
    }
  } else if (messageCount === 7) {
    response = "That's impressive! What's your educational background? Please share your degree, institution, and graduation year.";
  } else if (messageCount === 9) {
    response = "Wonderful! Do you have any relevant certifications, awards, or special achievements? (If none, just let me know!)";
  } else if (messageCount === 11) {
    response = "Perfect! I have all the information I need. Let me compile your professional resume now.\n\n---\n\n**RESUME GENERATED**\n\nYour resume has been created with:\n• Clear professional experience with metrics\n• Organized skills section\n• Education details\n• Achievements highlighted\n\nYour resume is now ready! Click 'Generate Resume' to proceed with payment and download.";
  }
  // Random follow-ups for additional messages
  else {
    const followUps = [
      "Got it! Anything else you'd like to add or modify about that?",
      "Thanks for sharing that. Do you have any certifications or awards worth including?",
      "Perfect! Let me note that down. What's next?",
      "Understood. Any other achievements or projects you'd like highlighted?",
      "Great information! Anything else I should know?",
    ];
    response = followUps[messageCount % followUps.length];
  }

  // Stream the response character by character
  for (const char of response) {
    onDelta(char);
    // Small delay for realistic streaming effect
    await new Promise(resolve => setTimeout(resolve, 15));
  }

  onDone();
}
