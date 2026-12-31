require('dotenv').config();
const express = require('express');
const path = require('path');
const userRoute = require('./Routes/UserRoute');

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'Public');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.use('/', userRoute);

// Only listen when run directly (node index.js); Vercel imports the app instead.
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

module.exports = app;
