import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

type Message = {
  id: string;
  role: "bot" | "user";
  content: string;
};

const INITIAL_MESSAGE: Message = {
  id: "1",
  role: "bot",
  content: "Hi there! I'm CareerBot. I can help you explore career paths, prepare for interviews, or build a learning roadmap. What's on your mind?",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(userMsg.content);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "bot", content: botResponse },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all z-50 flex items-center justify-center"
          >
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] bg-background border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-primary p-4 flex items-center justify-between text-primary-foreground">
              <div className="flex items-center gap-2">
                <Bot size={24} />
                <h3 className="font-semibold text-lg">CareerBot</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-primary-foreground/20 p-1 rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-muted text-foreground rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground rounded-2xl rounded-tl-sm p-3 flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="text-xs text-muted-foreground">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 border-t bg-background/50 backdrop-blur-sm">
              <div className="relative flex items-center">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  className="pr-10 rounded-full"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="absolute right-1 w-8 h-8 rounded-full hover:bg-primary/10 hover:text-primary"
                >
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function generateBotResponse(input: string): string {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes("ai engineer") || lowerInput.includes("machine learning")) {
    return "AI Engineering is a fantastic path right now. Focus on Python, Mathematics, and libraries like TensorFlow or PyTorch. Salaries often start around $95k and go up quickly!";
  }
  if (lowerInput.includes("data analyst") || lowerInput.includes("data analytics")) {
    return "For Data Analytics, your core tools are SQL, Excel, and Python (or R). A great way to start is by building projects on Kaggle or taking the Google Data Analytics certificate.";
  }
  if (lowerInput.includes("web dev") || lowerInput.includes("frontend") || lowerInput.includes("backend")) {
    return "Web development is highly accessible. Start with HTML, CSS, and basic JavaScript. Then move to React or Node.js. freeCodeCamp is an excellent free resource for this!";
  }
  if (lowerInput.includes("product manager") || lowerInput.includes("pm")) {
    return "Product Management is about leading without authority. You'll need strong communication, an understanding of Agile, and the ability to talk to both users and engineers.";
  }
  if (lowerInput.includes("ui") || lowerInput.includes("ux") || lowerInput.includes("design")) {
    return "UI/UX Designers need empathy and visual skills. Learn Figma, study user research, and build a strong portfolio. It's more about solving problems than just making things look pretty.";
  }
  if (lowerInput.includes("interview")) {
    return "For interviews, I recommend the STAR method (Situation, Task, Action, Result) for behavioral questions. Always practice explaining your thought process out loud!";
  }
  if (lowerInput.includes("salary") || lowerInput.includes("pay") || lowerInput.includes("money")) {
    return "Tech salaries vary by location, but generally: Web Devs ($70k-120k), AI Engineers ($95k-160k), and UX Designers ($65k-115k). Focus on skills first, the money will follow.";
  }
  if (lowerInput.includes("long") || lowerInput.includes("time") || lowerInput.includes("how many months")) {
    return "It usually takes 6 to 9 months of consistent learning (15-20 hours a week) to become job-ready for an entry-level role, depending on your background.";
  }
  if (lowerInput.includes("free") || lowerInput.includes("learn") || lowerInput.includes("course")) {
    return "Some of the best free resources are freeCodeCamp, Coursera (audit mode), YouTube (Traversy Media, Programming with Mosh), and Codecademy.";
  }
  if (lowerInput.includes("hi") || lowerInput.includes("hello") || lowerInput.includes("hey")) {
    return "Hello! How can I help you with your career journey today? You can ask me about roles like Data Analyst or Web Developer, or ask for interview tips!";
  }
  if (lowerInput.includes("thanks") || lowerInput.includes("thank you")) {
    return "You're very welcome! I'm here anytime you need advice or a quick confidence boost. You've got this!";
  }
  
  return "That's an interesting question! While I might not have the exact answer, I'd suggest focusing on your core skills or checking out some of our career paths above. What specific role are you leaning towards?";
}
