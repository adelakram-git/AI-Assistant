'use client';

import { ChatBot } from "vha-chatbot/dist/index.esm.js";
import "vha-chatbot/dist/styles.css";

export default function Home() {
  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <ChatBot sessionId="test-session" email_id="test@example.com" />
    </div>
  );
}