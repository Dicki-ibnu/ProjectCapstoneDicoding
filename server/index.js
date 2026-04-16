const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/status', (req, res) => {
  res.json({ message: 'Sistem Smart Financial Monitoring Aktif!' });
});

app.listen(5000, () => console.log('Server berjalan di port 5000'));
