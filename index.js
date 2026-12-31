const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const userRoute = require("./Routes/UserRoute");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join((__dirname,'Public'))));

app.get('/', (req, res) => {
  res.send('NodeJs server is running!');
});

app.use('/', userRoute);
app.get('/', (res, req)=>{
  res.sendFile(path.join((__dirname,'Public','index.html')));
})
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
// Server startup NodeJs
module.exports=app;