export default async function handler(req, res) {
  // Hanya izinkan metode POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Ambil API Key dari Environment Variable Vercel
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key is not configured.' });
  }

  try {
    // 1. Tentukan URL endpoint Gemini (gunakan model yang sesuai)
    // Di contoh ini, kita asumsikan menggunakan model gemini-1.5-flash-latest 
    // karena format payload di HTML cocok dengan endpoint ini.
    // Jika Anda menggunakan model lain, sesuaikan nama model di URL ini.
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;

    // 2. Teruskan body request (payload) dari frontend ke Google API
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body) 
    });

    // 3. Dapatkan respons dari Google API
    const data = await response.json();

    // 4. Periksa apakah respons Google mengindikasikan error
    if (!response.ok) {
        return res.status(response.status).json(data);
    }

    // 5. Kirimkan kembali hasil sukses ke frontend
    return res.status(200).json(data);

  } catch (error) {
    console.error("Error communicating with Gemini API:", error);
    return res.status(500).json({ error: 'Failed to communicate with AI service.' });
  }
}