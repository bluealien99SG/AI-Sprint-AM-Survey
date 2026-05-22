import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Define data types directly or use the created ones
interface SurveyResponse {
  email: string;
  division: string;
  confidenceBefore: number;
  confidenceAfter: number;
  govTech: number;
  vibe: number;
  overallValue: number;
  comments: string;
  timestamp: string;
}

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyzx7hQm-rsBM0iGi5l4GwlbJLLe8TOr0PdNKmN_iK4KFD7hwk3xjlOLgwXzB8cR9Em/exec";

// In-memory persistent database store initialized with realistic public officer seed data
const responsesDB: SurveyResponse[] = [
  {
    email: "sharon.tan@mddi.gov.sg",
    division: "ICO",
    confidenceBefore: 2,
    confidenceAfter: 4,
    govTech: 5,
    vibe: 4,
    overallValue: 4,
    comments: "The live demo on building lightweight web apps with Gemini was eye-opening. We can automate our routine tracking pipelines using these rapid prototyping systems.",
    timestamp: "2026-05-21T09:15:00Z"
  },
  {
    email: "wei_jie@mddi.gov.sg",
    division: "REACH",
    confidenceBefore: 3,
    confidenceAfter: 5,
    govTech: 4,
    vibe: 5,
    overallValue: 5,
    comments: "Vibe coding is literally a game changer for non-developer policy officers. Being able to natural-language-prompt a responsive feedback loop app will accelerate our citizen engagement prototypes.",
    timestamp: "2026-05-21T09:20:00Z"
  },
  {
    email: "priya_nair@mddi.gov.sg",
    division: "JCC",
    confidenceBefore: 1,
    confidenceAfter: 3,
    govTech: 3,
    vibe: 4,
    overallValue: 3,
    comments: "Loved the hands-on feel. Would benefit from more basic boilerplate templates because some in our division are new to code. The GovTech team explained the concepts clearly.",
    timestamp: "2026-05-21T09:25:00Z"
  },
  {
    email: "hafiz@mddi.gov.sg",
    division: "RDD",
    confidenceBefore: 4,
    confidenceAfter: 5,
    govTech: 4,
    vibe: 5,
    overallValue: 5,
    comments: "Excellent morning session. We are exploring integrating AI-driven sentiment analysis for media reports, and this Vibe Coding 101 framework gives us a concrete way to mock things up quickly.",
    timestamp: "2026-05-21T09:30:00Z"
  },
  {
    email: "elena.lim@mddi.gov.sg",
    division: "PCD",
    confidenceBefore: 2,
    confidenceAfter: 4,
    govTech: 5,
    vibe: 4,
    overallValue: 5,
    comments: "The GovTech sharing was highly structured. Showed exactly how to bypass local complexity and build scalable proof of concepts in a secure cloud container.",
    timestamp: "2026-05-21T09:32:00Z"
  },
  {
    email: "gordon.teo@mddi.gov.sg",
    division: "MD",
    confidenceBefore: 3,
    confidenceAfter: 4,
    govTech: 4,
    vibe: 3,
    overallValue: 4,
    comments: "Interesting ideas around AI-first design. Let's schedule a longer session to dive deeper into practical API integrations on the MDDI intranet portal.",
    timestamp: "2026-05-21T09:35:00Z"
  }
];

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Create survey submission
  app.post("/api/survey", async (req, res) => {
    try {
      const { email, division, confBefore, confAfter, govTech, vibe, overallValue, comments } = req.body;

      if (!email || !division) {
        return res.status(400).json({ error: "Email and Division are required" });
      }

      const newResponse: SurveyResponse = {
        email,
        division,
        confidenceBefore: Number(confBefore) || 3,
        confidenceAfter: Number(confAfter) || 3,
        govTech: Number(govTech) || 3,
        vibe: Number(vibe) || 3,
        overallValue: Number(overallValue) || 3,
        comments: comments || "",
        timestamp: new Date().toISOString()
      };

      // Save locally to in-memory store
      responsesDB.push(newResponse);

      // Forward to Google Apps Script SCRIPT_URL in background/async safely to prevent blocking with strict timeout
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        fetch(SCRIPT_URL, {
          method: "POST",
          body: JSON.stringify({
            email,
            division,
            confBefore,
            confAfter,
            govTech,
            vibe,
            overallValue,
            comments
          }),
          signal: controller.signal
        }).then(r => {
          clearTimeout(timeoutId);
          console.log("Response forwarded successfully to centralized workbook");
        }).catch(err => {
          clearTimeout(timeoutId);
          console.error("Centralized workbook submission skipped/degraded: ", err.message);
        });
      } catch (fError) {
        console.error("Non-blocking fetch forward trigger error: ", fError);
      }

      return res.json({ success: true, message: "Response captured successfully" });
    } catch (error: any) {
      console.error("Survey submission failure: ", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // API Route: Read feedback analytical data
  app.get("/api/dashboard", async (req, res) => {
    try {
      const selectedDivision = req.query.division as string || "Overall";
      
      // Filter the pooled database
      const filtered = selectedDivision === "Overall" 
        ? responsesDB 
        : responsesDB.filter(r => r.division === selectedDivision);

      if (filtered.length === 0) {
        return res.json({
          count: 0,
          avgBefore: 0,
          avgAfter: 0,
          uplift: 0,
          followUpCount: 0,
          govTechAvg: 0,
          vibeAvg: 0,
          overallValueAvg: 0,
          comments: [],
          aiInsight: "Provide some feedback submissions first to trigger actionable insights."
        });
      }

      const count = filtered.length;
      const sumBefore = filtered.reduce((acc, curr) => acc + curr.confidenceBefore, 0);
      const sumAfter = filtered.reduce((acc, curr) => acc + curr.confidenceAfter, 0);
      const avgBefore = Number((sumBefore / count).toFixed(1));
      const avgAfter = Number((sumAfter / count).toFixed(1));
      const uplift = Number((avgAfter - avgBefore).toFixed(1));

      const followUpCount = filtered.filter(curr => curr.confidenceAfter <= 3).length;

      const govTechAvg = Number((filtered.reduce((acc, curr) => acc + curr.govTech, 0) / count).toFixed(1));
      const vibeAvg = Number((filtered.reduce((acc, curr) => acc + curr.vibe, 0) / count).toFixed(1));
      const overallValueAvg = Number((filtered.reduce((acc, curr) => acc + curr.overallValue, 0) / count).toFixed(1));

      const comments = filtered
        .filter(curr => curr.comments.trim().length > 0)
        .map(curr => ({
          text: curr.comments,
          division: curr.division
        }));

      // Generate AI Actionable Insight using Gemini 3.5-flash
      let aiInsight = "Excellent progress! The continuous training flow is showing uniform momentum.";
      const client = getGeminiClient();

      if (client && comments.length > 0) {
        try {
          const systemInstruction = 
            "You are a helpful survey assistant. Review the user feedback comments and key metrics, and produce exactly 1 short, clean, helpful sentence summarizing the most important takeaway or action item for future sessions. Be very direct and positive. Do not mention any prompt details or metadata.";

          const textComments = comments.map(c => `[${c.division}]: ${c.text}`).join("\n");
          const prompt = `Analyze feedback from Singapore public officers on 'AI First Sprints':
- Total Responses: ${count}
- Confidence Uplift: +${uplift}
- GovTech Sharing Rating: ${govTechAvg}/5.0
- Vibe Coding Rating: ${vibeAvg}/5.0

Comments:
${textComments}

Provide exactly one concise, brilliant actionable insight sentence.`;

          const aiResponse = await client.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
            config: {
              systemInstruction,
              temperature: 0.7,
            }
          });

          if (aiResponse.text) {
            aiInsight = aiResponse.text.trim();
          }
        } catch (gemError: any) {
          console.error("Gemini context analytics skipped, using fallback heuristic: ", gemError.message);
          // Fallback logic
          if (uplift >= 1.2) {
            aiInsight = `Strong positive momentum across ${selectedDivision}! Focus on offering structured hands-on sandbox sessions.`;
          } else if (vibeAvg > govTechAvg) {
            aiInsight = "Session feedback highlights deep interest in Vibe Coding templates and interactive practical exercises.";
          } else {
            aiInsight = `Confidence uplift is positive (+${uplift}). Let's reinforce progress with clean boilerplates and pre-cleared templates.`;
          }
        }
      } else {
        // Simple heuristic fallback if Gemini is offline or no reviews
        if (uplift >= 1.2) {
          aiInsight = `Strong positive momentum identified across ${selectedDivision}. organize structured sandbox environments to continue practice.`;
        } else {
          aiInsight = "Feedback indicates healthy initial momentum. Future sprints will focus on quick templates and easy starter recipes.";
        }
      }

      return res.json({
        count,
        avgBefore,
        avgAfter,
        uplift,
        followUpCount,
        govTechAvg,
        vibeAvg,
        overallValueAvg,
        comments,
        aiInsight
      });
    } catch (error) {
      console.error("Analytical report summary failed: ", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // Serve Vite app in dev mode, static build folder in prod mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express dev-proxy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
