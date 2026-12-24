// Vercel Serverless Function: /api/analyze
// フロントエンドからの音声解析リクエストを受け取り、環境変数の GEMINI_API_KEY を使って Gemini API に中継します。

export default async function handler(req, res) {
  // POSTメソッド以外は許可しない
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method Not Allowed' } });
  }

  // Vercelの環境変数からAPIキーを取得
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: { message: 'サーバー側に GEMINI_API_KEY が設定されていません。Vercelの Environment Variables を確認してください。' }
    });
  }

  // 最新モデル gemini-3.5-flash-lite を使用
  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    console.error('Gemini API Proxy Error:', error);
    return res.status(500).json({
      error: { message: 'Gemini APIへの通信中にエラーが発生しました。' }
    });
  }
}