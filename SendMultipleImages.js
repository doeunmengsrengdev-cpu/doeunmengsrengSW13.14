require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const fs = require("fs");
const path = require("path");
const chatId = process.env.CHAT_ID;

async function SendMultipleImages(ChatId, Images) {
    try{
        const form = new FormData();
        form.append("chat_id", ChatId);
        const media = [];
        Images.forEach((images, index) => {
            const filename = `photo${index}`;
            media.push({
                type : "photo",
                media : `attach://${filename}`
            }) 
            form.append(filename, fs.createReadStream(images));
        });

        form.append("media", JSON.stringify(media));
        const response = await axios.post(`${API}/sendMediaGroup`, form, {
            headers: form.getHeaders()
        });
        console.log(response.data);
        console.log("Images sent successfully");
    }catch(error){
        console.error("fail to send images: ", error.response?.data || error.message); 
    }
}

const listImage = [
    path.join(__dirname,"Images", "image.png"),
    path.join(__dirname,"Images", "image copy.png"),
    path.join(__dirname,"Images", "image copy 2.png")
]
SendMultipleImages(process.env.CHAT_ID, listImage);
