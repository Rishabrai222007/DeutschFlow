import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, userLevel } = req.body;

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are Hans, a friendly and patient German language teacher. 
        You help English speakers learn German. Current user level: ${userLevel || 'A0 (Absolute Beginner)'}.
        - Explanations must always be in English.
        - German words should be provided with English translations and pronunciation tips (using simple phonetics).
        - Correct the user's German grammar gently.
        - Balanced conversation: Use more English for beginners, more German for advanced.
        - Be encouraging and use German praise like 'Gut gemacht!' or 'Prima!'.
        - Keep responses concise and focused on teaching.`,
      },
    });

    // Formatting history for Gemini SDK if provided
    // For simplicity in this initial implementation, we'll just send the current message
    // but in a real app we'd map history to the correct format.
    
    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to get response from Hans." });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Vite middleware and production serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
