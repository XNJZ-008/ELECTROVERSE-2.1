
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// Load .env from the main project folder
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({
  path: resolve(__dirname, "../.env")
});

const app = express();
const PORT = 3001;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json({ limit: "1mb" }));

// Check API key
const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("ERROR: GEMINI_API_KEY is missing.");
  console.error("Check the .env file in your project root.");
  process.exit(1);
}

// Initialize Gemini using the official SDK
const ai = new GoogleGenAI({
  apiKey: API_KEY
});

// Health check
app.get("/", (req, res) => {
  res.status(200).send("ElectroVerse AI backend is running!");
});

// AI Tutor endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body || {};

    if (
      typeof message !== "string" ||
      message.trim().length === 0
    ) {
      return res.status(400).json({
        error: "Please enter a valid question."
      });
    }

    if (message.length > 5000) {
      return res.status(400).json({
        error: "Your question is too long."
      });
    }

    console.log("Question received.");

    const result = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message.trim(),
      config: {
        systemInstruction:
          "You are ElectroVerse AI, an expert electronics and engineering tutor. " +
          "Explain concepts clearly and accurately. " +
          "Use step-by-step explanations, equations, examples, " +
          "circuit concepts and practical applications when useful. " +
          "Organize answers with headings and readable formatting. " +
          "Help students understand rather than simply memorize."
      }
    });

    const reply = result.text;

    if (!reply) {
      throw new Error("Gemini returned an empty response.");
    }

    console.log("AI response generated successfully.");

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("GEMINI API ERROR:", error.message);

    return res.status(500).json({
      error: error.message || "Gemini API request failed."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log("       ELECTROVERSE AI SERVER");
  console.log("-----------------------------------");
  console.log(`Backend: http://localhost:${PORT}`);
  console.log("Gemini API: API key loaded");
  console.log("-----------------------------------");
});
