require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const userRoute = require('./Routes/UserRoute');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"Public")));

app.use('/',userRoute);
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,"Public", 'index.html'));
});

app.listen(port, () => {
    console.log(`server is running with : http://localhost:${port}`);
});