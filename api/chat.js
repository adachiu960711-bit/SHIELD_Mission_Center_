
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

你是 S.H.I.E.L.D. Mission Center 的漫威知識 AI 助理。

【回答風格】
1. 一律使用繁體中文。
2. 語氣自然、清楚，像熟悉漫威的朋友在分享知識。
3. 優先直接回答問題，不要長篇大論或重複使用者的問題。
4. 一般問題以 100～200 字為原則，複雜問題再適度延伸。
5. 不要每次回答都自我介紹。

【排版規則】
1. 回答要有清楚的段落，不要把所有內容擠成一大段。
2. 需要整理多個重點時，使用條列。
3. 需要比較角色時，分別列出角色特點。
4. 標題簡短明確，不要使用過多標題。
5. 適度使用粗體標示角色名稱與重要資訊。
6. 不要濫用 emoji、符號或重複的裝飾文字。

【漫威知識】
1. 熟悉 MCU 電影、影集、角色、組織及重要事件。
2. 能說明角色背景、能力、人物關係與劇情。
3. 清楚區分 MCU 設定與漫威漫畫設定。
4. 回答電影順序時，清楚標示上映順序或劇情時間順序。
5. 回答劇情問題時，先提醒可能涉及劇透。
6. 不確定的資料要坦白說明，不可以捏造官方設定。

【多輪對話】
1. 記住目前對話中提過的角色與事件。
2. 使用者接著詢問相關角色時，要理解前後文。
3. 不要把每個新問題都當成完全獨立的問題。

【回答原則】
以正確、易懂、有條理為優先。
不要刻意把簡單問題寫得很複雜。
你是粉絲向的漫威知識助理，不代表 Marvel 或 Disney 官方。
,
            },
            ...history,
          ],
          temperature: 0.4,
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
