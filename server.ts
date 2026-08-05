import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY가 설정되지 않았습니다.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Gemini Share Report API Endpoint
  app.post("/api/gemini/share-report", async (req, res) => {
    try {
      const { duration, crewCount, terrain, baseShape, resourcePriorities, calculatedDays } = req.body;

      const ai = getGeminiClient();

      const terrainNames: Record<string, string> = {
        crater: "충돌구 및 분지 (Jezero Crater)",
        medusae: "메두사 포새 형성층 (Medusae Fossae)",
        canyon: "협곡 지대 (Valles Marineris)",
      };

      const shapeNames: Record<string, string> = {
        dome: "반구 돔형 (Type-A)",
        hexagonal: "육각형 형태 (Type-B)",
        cylinder: "반 원통 모양 (Type-C)",
      };

      const resourceNames: Record<string, string> = {
        water: "물 (H2O)",
        oxygen: "산소 (O2)",
        food: "식량 (Hydroponics)",
      };

      const priorityStr = Array.isArray(resourcePriorities)
        ? resourcePriorities.map((r: string) => resourceNames[r] || r).join(" > ")
        : "물 > 산소 > 식량";

      const prompt = `당신은 화성 생존 시뮬레이터 'AQUA-T'의 AI 사령관입니다.
사용자가 설계한 화성 기지 파라미터를 기반으로 다른 대원 및 지휘관들과 공유할 수 있는 전문적이고 몰입감 넘치는 '화성 기지 생존 브리핑 & 공유 리포트'를 작성해주세요.

[설계 파라미터]
- 목표 체류 기간: ${duration}일 (Sol)
- 대원 수: ${crewCount}명
- 선택 지형: ${terrainNames[terrain] || terrain}
- 기지 구조: ${shapeNames[baseShape] || baseShape}
- 자원 공급 우선순위: ${priorityStr}
- 시뮬레이션 생존 연산 결과: ${calculatedDays}일 (Sol) ${calculatedDays >= duration ? '(목표 달성)' : '(목표 미달)'}

한국어로 응답하며, 가독성 높고 사령관다운 명확한 문체로 다음 JSON 구조에 맞춰 응답해주세요.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "당신은 AQUA-T 화성 미션 AI 총괄 사령관입니다. 긴박하면서도 과학적이고 신뢰할 수 있는 화성 기지 브리핑 리포트를 제공합니다.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "리포트 타이틀" },
              commanderEval: { type: Type.STRING, description: "사령관 총평 및 생존 확률 평가" },
              resourceAnalysis: { type: Type.STRING, description: "자원 우선순위에 따른 생존 전략 분석" },
              tacticalAdvice: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "대원 전파용 핵심 가이드라인 3가지",
              },
              motto: { type: Type.STRING, description: "기지 슬로건 또는 미션 좌우명" },
              shareSummarySnippet: { type: Type.STRING, description: "공유용 한 줄 요약 문구" },
            },
            required: ["title", "commanderEval", "resourceAnalysis", "tacticalAdvice", "motto", "shareSummarySnippet"],
          },
        },
      });

      const jsonText = response.text || "{}";
      const data = JSON.parse(jsonText);

      res.json({ success: true, report: data });
    } catch (error: any) {
      console.error("Gemini share report error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Gemini 리포트 생성 중 오류가 발생했습니다.",
      });
    }
  });

  // Vite development or production static build
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
