const express = require('express');
const axios = require('axios');
const app = express();

// Middleware do parsowania JSON
app.use(express.json());

// Middleware CORS - żeby Expo mogło się łączyć
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Endpoint proxy dla students_list
app.get('/api/students_list', async (req, res) => {
  try {
    const response = await axios.get('http://moria.umcs.lublin.pl/api/students_list');
    res.json(response.data);
  } catch (error) {
    console.error('Błąd students_list:', error.message);
    res.status(500).json({ 
      status: 'error', 
      error: error.message 
    });
  }
});

// Endpoint proxy dla activity_list_for_students
app.post('/api/activity_list_for_students', async (req, res) => {
  try {
    console.log('Otrzymano request z body:', req.body);
    
    // Wysyłamy GET z body do API UMCS (Node.js to obsługuje)
    const response = await axios({
      method: 'get',
      url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
      headers: { 
        'Content-Type': 'application/json',
        'User-Agent': 'PostmanRuntime/7.49.0'
      },
      data: req.body // Przekazujemy body z POST do GET
    });
    
    console.log('Odpowiedź z UMCS:', response.data.status);
    res.json(response.data);
  } catch (error) {
    console.error('Błąd activity_list:', error.message);
    res.status(500).json({ 
      status: 'error', 
      error: error.message 
    });
  }
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Proxy server działa na porcie ${PORT}`);
  console.log(`   Możesz go użyć w aplikacji: http://localhost:${PORT}`);
});
