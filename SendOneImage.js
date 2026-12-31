require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const fs = require("fs");
const path = require("path");
const chatId = process.env.CHAT_ID;

async function SendOneImage(imagepath){
    try {
        const form = new FormData();
        form.append("chat_id", chatId);
        form.append("photo", fs.createReadStream(imagepath));
        form.append("caption", "Avenger doomday");
        const response = await axios.post(API + "/sendPhoto", form, {
            headers:{
                ...form.getHeaders(),
            }
        });
        console.log("Response: ", response.data);
    }
    catch(error) {
        console.error("error send image : ", error.response?.data || error.message);
    }
};
const ListImage = path.join(__dirname, "Images", "image.png");

if(!fs.existsSync(ListImage)){
    console.log("Image Not Found!")
}
else{
    SendOneImage(ListImage);
}