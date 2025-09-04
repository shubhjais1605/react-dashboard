import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Predefined help questions and answers
const helpData = [
  { question: "How to reset my password?", answer: "Go to Account Settings → Reset Password → Follow the instructions." },
  { question: "How to contact support?", answer: "Reach support via email at support@example.com or call 123-456-7890." },
  { question: "How to upgrade my plan?", answer: "Go to Billing → Upgrade Plan and select the plan you want." }
];

export default function ChatButton() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Send user message
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { from: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Check for predefined help answer
    const helpReply = helpData.find(h =>
      input.toLowerCase().includes(h.question.toLowerCase().replace("?", ""))
    );

    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      const reply = helpReply
        ? helpReply.answer
        : "Sorry, I am a mock AI. Try one of the help questions!";
      setMessages(prev => [...prev, { from: "ai", text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Chat Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-xl transition transform hover:scale-110"
      >
        💬 Chat with AI
      </button>

      {/* Chat Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="flex justify-between items-center bg-blue-600 text-white p-4 rounded-t-3xl">
              <h2 className="text-lg font-semibold">💬 AI Chat</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-white hover:text-gray-200 text-xl font-bold"
              >
                ✖
              </button>
            </div>

            {/* Predefined Help Questions */}
            <div className="flex flex-col p-4 space-y-2 bg-gray-50 border-b">
              <h3 className="font-semibold text-gray-700 mb-2">Help Questions:</h3>
              <div className="flex flex-col gap-2">
                {helpData.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setMessages(prev => [...prev, { from: "user", text: h.question }]);
                      setIsTyping(true);
                      setTimeout(() => {
                        setMessages(prev => [...prev, { from: "ai", text: h.answer }]);
                        setIsTyping(false);
                      }, 1000);
                    }}
                    className="text-left bg-gray-200 px-3 py-2 rounded-lg hover:bg-gray-300 transition"
                  >
                    {h.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50" style={{ minHeight: "250px" }}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: m.from === "user" ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.from === "ai" && (
                    <div className="flex-shrink-0 mr-2">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">
                        AI
                      </div>
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-3 rounded-xl shadow ${
                      m.from === "user"
                        ? "bg-blue-500 text-white rounded-br-none"
                        : "bg-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.from === "user" && (
                    <div className="flex-shrink-0 ml-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        U
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-start items-center gap-2"
                  >
                    <div className="flex-shrink-0 mr-2">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">
                        AI
                      </div>
                    </div>
                    <div className="bg-gray-200 rounded-xl px-4 py-2 flex items-center gap-1">
                      <span className="animate-bounce">.</span>
                      <span className="animate-bounce delay-150">.</span>
                      <span className="animate-bounce delay-300">.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2 p-4 border-t bg-white">
              <input
                className="flex-1 border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
              />
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
