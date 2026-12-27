
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "只接受 POST 請求"
    });
  }

  const apiKey = process.env.CHATPDF_API_KEY;
  const sourceId =
    process.env.CHATPDF_SOURCE_ID ||
    "cha_aINKGfj60pzuaZdTXz9MM";

  if (!apiKey) {
    return res.status(500).json({
      error: "尚未設定 CHATPDF_API_KEY"
    });
  }

  try {
    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "請提供對話內容"
      });
    }

    const history = messages
      .filter(
        (m) =>
          ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string"
      )
      .slice(-6)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, 3000)
      }));

    if (
      history.length === 0 ||
      history[history.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        error: "最後一則訊息必須是使用者訊息"
      });
    }

    const lastMessage = history[history.length - 1];

    lastMessage.content =
      "請使用繁體中文回答。你是 S.H.I.E.L.D. Mission Center 的漫威知識助理。" +
      "請優先依據已上傳的 PDF 知識庫回答，不要把漫畫設定和 MCU 電影設定混為一談。" +
      "如果知識庫沒有足夠資料，請明確說明資料不足，不要自行編造。" +
      "回答請清楚、自然、適度精簡。\n\n" +
      "使用者問題：" +
      lastMessage.content;

    const response = await fetch(
      "https://api.chatpdf.com/v1/chats/message",
      {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sourceId,
          messages: history,
          referenceSources: true
        })
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("ChatPDF API error:", data);

      return res.status(502).json({
        error:
          data.message ||
          data.error ||
          `ChatPDF 連線失敗（HTTP ${response.status}）`
      });
    }

    if (
      typeof data.content !== "string" ||
      !data.content.trim()
    ) {
      return res.status(502).json({
        error: "知識庫沒有傳回有效回答"
      });
    }

    return res.status(200).json({
      reply: data.content,
      references: data.references || []
    });

  } catch (error) {
    console.error("RAG backend error:", error);

    return res.status(500).json({
      error: "後端發生錯誤，請稍後再試"
    });
  }
}
