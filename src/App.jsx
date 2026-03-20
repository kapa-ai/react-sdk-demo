import React, { useState } from "react";
import { KapaProvider } from "@kapaai/react-sdk";
import ChatbotApp from "./components/ChatbotApp";
import "./index.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <KapaProvider
      integrationId="your_integration_id"
      callbacks={{
        askAI: {
          onQuerySubmit: (data) => {
            console.log("Question asked:", data.question);
          },
          onAnswerGenerationCompleted: (data) => {
            console.log("Answer generated:", {
              questionId: data.questionAnswerId,
              question: data.question,
              answer: data.answer,
            });
          },
          onFeedbackSubmit: (data) => {
            console.log("Feedback submitted:", {
              questionId: data.questionAnswerId,
              reaction: data.reaction,
              comment: data.comment,
            });
          },
          onConversationReset: (data) => {
            console.log("Conversation reset");
          },
        },
      }}
    >
      {/* Trigger button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-6 left-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4 py-3 shadow-lg z-40"
      >
        Ask AI
      </button>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[420px] z-50 shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ChatbotApp onClose={() => setSidebarOpen(false)} />
      </div>
    </KapaProvider>
  );
}

export default App;
