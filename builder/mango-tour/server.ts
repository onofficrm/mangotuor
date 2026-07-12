import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/summarize", async (req, res) => {
    try {
      const { text } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `다음은 세부 여행 커뮤니티의 게시글 내용입니다. 
이 내용을 읽고 3줄로 핵심 내용을 요약해주세요. 
답변은 다음과 같은 포맷으로 출력해주세요. 
다른 말은 덧붙이지 마세요.

✨ AI 요약:
- [요약 1]
- [요약 2]
- [요약 3]

게시글 내용:
${text}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("AI Summarize Error:", error);
      res.status(500).json({ error: "요약을 생성하는 중 오류가 발생했습니다." });
    }
  });

  // AI 추천 일정
  app.post("/api/itinerary", async (req, res) => {
    try {
      const { days, style, companions } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `당신은 세부(Cebu) 여행 전문가 망고투어 AI입니다.
사용자가 요청한 여행 조건에 맞춰 맞춤형 여행 일정을 추천해주세요.

여행 기간: ${days}일
여행 스타일: ${style}
동행인: ${companions}

답변은 마크다운 형식으로 보기 좋게 정리해서 제공해주세요. 
세부의 실제 관광지(예: 막탄, 오슬롭, 모알보알, 보홀 등)와 식당, 마사지 등을 포함해서 현실적인 일정으로 짜주세요.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("AI Itinerary Error:", error);
      res.status(500).json({ error: "일정을 생성하는 중 오류가 발생했습니다." });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
