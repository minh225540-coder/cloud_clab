const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ message: "Hello from MERN Server!" });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello World!" });
});

app.get('/api/students', (req, res) => {
  res.json({ students: [] });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
