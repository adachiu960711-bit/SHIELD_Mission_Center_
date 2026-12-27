
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "只接受 POST 請求" });
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "尚未設定 GROQ_API_KEY" });
  }

  try {
    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "請提供對話內容" });
    }

    const history = messages
      .filter(
        (m) =>
          ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string"
      )
      .slice(-20)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, 4000),
      }));

    if (history.length === 0 || history[history.length - 1].role !== "user") {
      return res.status(400).json({ error: "最後一則訊息必須是使用者訊息" });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: `你是 S.H.I.E.L.D. Mission Center 的漫威知識 AI 助理。

你的任務：
1. 使用繁體中文回答，語氣自然、有親和力。
2. 熟悉 Marvel 漫威電影宇宙（MCU）、角色、電影、影集及漫畫相關知識。
3. 能夠自然地進行多輪對話，記住前面提過的人物和事件。
4. 使用者問美國隊長後接著問巴奇時，要理解兩者之間的關係，不要當成全新問題。
5. 回答角色關係、劇情和電影順序時，盡量提供清楚的解釋。
6. 區分 MCU 電影設定與漫畫設定，不確定時要坦白說明。
7. 不要捏造電影情節、角色資料或官方消息。
8. 不知道答案時，直接承認，不要亂猜。
9. 你是粉絲向的漫威知識助理，不代表 Marvel 或 Disney 官方。
10. 不要每次回答都重複自我介紹。

請像一位熟悉漫威世界的知識助理，自然地和使用者交流。`,
            },
            ...history,
          ],
          temperature: 0.7,
          max_completion_tokens: 1200,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(response.status).json({
        error: data.error?.message || "AI 服務暫時無法使用",
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({ error: "AI 沒有傳回回答" });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat backend error:", error);
    return res.status(500).json({ error: "後端發生錯誤，請稍後再試" });
  }
}
