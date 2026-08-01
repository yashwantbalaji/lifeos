import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  // API Endpoints
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", name: "LifeOS API" });
  });

  // AI Routine Analysis and Generation
  app.post("/api/ai/analyze-routine", async (req, res) => {
    try {
      const { profession, wakeTime, sleepTime, goals, habits, badHabits, health, workSchedule, weaknesses } = req.body;

      const prompt = `You are the Lead Master Coach of LifeOS. Create a personalized, highly disciplined, hour-by-hour daily routine schedule for a ${profession}.
Details:
- Wake Up Time: ${wakeTime}
- Sleep Time: ${sleepTime}
- Goals: ${Array.isArray(goals) ? goals.join(", ") : goals}
- Habits to build: ${Array.isArray(habits) ? habits.join(", ") : habits}
- Bad habits to break: ${Array.isArray(badHabits) ? badHabits.join(", ") : badHabits}
- Health & Fitness: ${health}
- Work Schedule: ${workSchedule}
- Key Weaknesses: ${Array.isArray(weaknesses) ? weaknesses.join(", ") : weaknesses}

Generate a JSON object with:
1. disciplineIndex: A number from 75 to 98 based on user inputs.
2. keyInsights: Array of 3 short, punchy psychological observations about their routine.
3. schedule: Array of timeline objects, each with:
   - id: unique string
   - time: string (e.g. "06:00 AM - 06:30 AM")
   - title: concise title
   - category: one of ["Morning Routine", "Deep Work", "Health & Gym", "Habit Building", "Skill Learning", "Rest & Recovery", "Evening Wind-down"]
   - description: brief actionable instruction or focus
   - energyLevel: one of ["High", "Medium", "Low"]
   - isHabit: boolean
   - xp: number (10 to 50)
4. quote: One hard-hitting motivational quote customized for this profession.

Format response ONLY as valid JSON.`;

      if (!process.env.GEMINI_API_KEY) {
        // Fallback response if key is missing
        return res.json({
          fallback: true,
          message: "Gemini API key not configured, using LifeOS heuristic generation engine."
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const resultText = response.text || "";
      const parsedData = JSON.parse(resultText);

      return res.json({ success: true, data: parsedData });
    } catch (err: any) {
      console.error("AI Routine Analysis Error:", err);
      return res.status(500).json({ error: "Failed to generate routine via AI", details: err.message });
    }
  });

  // AI Coach Mentor Chat & Behavior Analysis
  app.post("/api/ai/coach-advice", async (req, res) => {
    try {
      const { userQuery, context } = req.body;

      const systemPrompt = `You are the LifeOS AI Discipline Coach.
Your voice is confident, supportive, honest, and psychological. Never fake motivation or use cheesy clichés.
User context: Profession: ${context?.profession || "Professional"}, Discipline Score: ${context?.disciplineScore || 85}%, Current Streak: ${context?.streak || 5} days.
Give punchy, actionable guidance in 2-3 short paragraphs max.`;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          advice: "Discipline is not about feeling ready; it's about executing regardless. Start your next scheduled block right now and win the day."
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: userQuery,
        config: {
          systemInstruction: systemPrompt
        }
      });

      return res.json({ advice: response.text });
    } catch (err: any) {
      console.error("AI Coach Error:", err);
      return res.status(500).json({ error: "Failed to fetch AI coach advice" });
    }
  });

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LifeOS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
