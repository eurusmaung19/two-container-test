const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/hello', (req, res) => {
  res.send('hello from SMM');
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
