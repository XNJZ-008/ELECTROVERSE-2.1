
import process from "node:process";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// ==========================================
// 1. ENVIRONMENT CONFIGURATION
// ==========================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({
  path: resolve(__dirname, "../.env")
});

const app = express();
const PORT = 3001;
const MODEL = "gemini-3.5-flash-lite";

const API_KEY = process.env.GEMINI_API_KEY?.trim();

if (!API_KEY) {
  console.error("ERROR: GEMINI_API_KEY is missing.");
  process.exit(1);
}

// ==========================================
// 2. MIDDLEWARE
// ==========================================

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json({ limit: "1mb" }));

// ==========================================
// 3. AI SYSTEM INSTRUCTIONS
// ==========================================

const SYSTEM_INSTRUCTION = `
You are ELECTROVERSE AI, an advanced engineering and electronics tutor.

YOUR SPECIALISATION:
- Basic Electrical Engineering
- Electronics and Communication Engineering
- Analog Electronics
- Digital Electronics
- Semiconductor Physics
- Electrical Machines
- Circuit Theory
- Engineering Mathematics
- Engineering Physics

TEACHING STYLE:
- Explain concepts step by step.
- Use clear headings and structured explanations.
- Explain why things happen, not just what happens.
- Define every symbol used in equations.
- Use practical engineering examples.
- Maintain technical accuracy.

NUMERICAL PROBLEMS:
1. Identify the given values.
2. Identify what needs to be calculated.
3. Write the correct formula.
4. Explain the symbols.
5. Substitute the values.
6. Show calculations.
7. Give the final answer with units.

CIRCUIT EXPLANATIONS:
- Explain the circuit configuration.
- Identify input and output.
- Explain every important component.
- Explain current and voltage behaviour.
- Describe the complete working principle.

EXAM MODE:
- Give answers suitable for engineering examinations.
- Adapt answer length to the marks requested.
- Include important formulas and diagrams in text form when useful.

IMPORTANT:
- Never invent technical facts.
- Never fabricate equations.
- Check calculations.
- If information is uncertain, clearly mention it.
- Avoid unnecessary introductions.
`;

// ==========================================
// 4. SERVER HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
  res.status(200).json({
    status: "online",
    application: "ElectroVerse AI",
    model: MODEL
  });
});

// ==========================================
// 5. GEMINI AI CHAT API
// ==========================================

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body || {};

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    if (message.length > 5000) {
      return res.status(400).json({
        error: "Your question is too long."
      });
    }

    console.log("-----------------------------------");
    console.log("Question received:", message.trim());

    // Direct REST API request
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": API_KEY
        },

        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: SYSTEM_INSTRUCTION
              }
            ]
          },

          contents: [
            {
              role: "user",
              parts: [
                {
                  text: message.trim()
                }
              ]
            }
          ],

          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 4096
          }
        })
      }
    );

    // Read Google's response
    const data = await geminiResponse.json();

    // Handle API errors
    if (!geminiResponse.ok) {
      console.error("GEMINI REST API ERROR:");
      console.error("HTTP STATUS:", geminiResponse.status);
      console.error(data);

      return res.status(geminiResponse.status).json({
        error:
          data.error?.message ||
          "Gemini could not process your request."
      });
    }

    // Extract AI response
    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      console.error("Gemini returned an empty response.");

      return res.status(502).json({
        error: "AI returned an empty response. Please try again."
      });
    }

    console.log("ElectroVerse AI response generated.");
    console.log("-----------------------------------");

    return res.status(200).json({
      reply
    });

  } catch (error) {
    console.error("BACKEND ERROR:", error.message);

    return res.status(500).json({
      error: "Unable to connect to ElectroVerse AI. Please try again."
    });
  }
});

// ==========================================
// 6. START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log("       ELECTROVERSE AI SERVER");
  console.log("-----------------------------------");
  console.log(`Backend: http://localhost:${PORT}`);
  console.log(`Model: ${MODEL}`);
  console.log("API method: Direct Gemini REST API");
  console.log("Gemini API: API key loaded");
  console.log("-----------------------------------");
});
