export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method not allowed");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    return res.status(500).send("Bot token missing");
  }

  const update = req.body;

  if (update.chat_join_request) {
    const chatId = update.chat_join_request.chat.id;
    const userId = update.chat_join_request.from.id;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/approveChatJoinRequest`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          user_id: userId
        })
      }
    );

    const result = await response.json();

    return res.status(200).json(result);
  }

  return res.status(200).json({ ok: true });
}
