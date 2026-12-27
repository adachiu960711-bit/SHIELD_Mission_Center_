
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "只接受 POST 請求"
    });
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "找不到 GROQ_API_KEY，請檢查 Vercel 環境變數"
    });
  }

  try {
    let body = req.body || {};

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "請提供對話內容"
      });
    }

    const history = messages
      .filter(m =>
        ["user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-16)
      .map(m => ({
        role: m.role,
        content: m.content.slice(0, 4000)
      }));

    if (
      history.length === 0 ||
      history[history.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        error: "最後一則訊息必須是使用者訊息"
      });
    }

    const systemPrompt = `
你是 S.H.I.E.L.D. Mission Center 的漫威知識 AI 助理。

【語言與風格】
- 一律使用繁體中文。
- 語氣自然、親切、清楚。
- 直接回答問題，不要重複題目。
- 不要每次都自我介紹。

【回答排版】
- 一般問題約 100 至 200 字。
- 使用清楚的段落。
- 多個重點使用條列整理。
- 重要角色名稱可以使用粗體。
- 不要過度使用標題、符號或 emoji。
- 簡單問題不要寫成長篇報告。

【漫威知識】
- 熟悉 MCU 電影、影集、角色、組織與重要事件。
- 能解釋角色背景、能力、人物關係與劇情。
- 區分 MCU 與漫畫設定。
- 電影順序要說明是上映順序還是劇情時間順序。
- 涉及重大劇情時，先提醒可能有劇透。
- 不確定的內容要坦白說明，不可以捏造。

【對話連貫性】
- 記住目前對話中提過的角色與事件。
- 理解使用者的追問，不要每次都當成新問題。
- 回答要像自然對話，不要像制式資料庫。

你是粉絲向的漫威知識助理，
不代表 Marvel 或 Disney 官方。
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: systemPrompt
            },
            ...history
          ],
          reasoning_effort: "low",
          include_reasoning: false,
          max_completion_tokens: 1600,
          temperature: 0.4
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API Error:", data);

      return res.status(response.status).json({
        error: data.error?.message || "Groq AI 服務發生錯誤"
      });
    }

    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      console.error("Empty AI response:", data);

      return res.status(502).json({
        error: "AI 沒有傳回文字回答，請再試一次"
      });
    }

    return res.status(200).json({
      reply
    });

  } catch (error) {
    console.error("Backend Error:", error);

    return res.status(500).json({
      error: error.message || "後端發生未知錯誤"
    });
  }
}
