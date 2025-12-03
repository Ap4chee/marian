export default async function handler(req, res) {
  // 1. Zabezpieczenie CORS (żeby React Native mógł gadać z serwerem)
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Obsługa pre-flight (dla przeglądarek/debugowania)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 2. Pobieramy parametry z URL Twojego proxy
  // np. twoje-proxy.vercel.app/api?method=activity_list_for_students&id=840
  const { method, id } = req.query;

  if (!method || !id) {
    return res.status(400).json({ error: 'Brak parametru method lub id' });
  }

  try {
    const moriaUrl = `http://moria.umcs.lublin.pl/api/${method}`;
    
    // 3. TO JEST KLUCZOWY MOMENT
    // Node.js na Vercelu wyśle GET z BODY, czego React Native nie potrafi.
    const response = await fetch(moriaUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: parseInt(id) }), // Parsujemy ID na int dla pewności
    });

    const data = await response.json();

    // 4. Zwracamy czyste dane do Twojej aplikacji
    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}