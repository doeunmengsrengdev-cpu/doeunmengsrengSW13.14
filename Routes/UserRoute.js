const express = require('express');
const route = express.Router();
const axios = require('axios');

route.post("/sendMessage", async(req,res)=>{
    try{
        const {fullname, email, position, description} = req.body;
        const message = [
            `<b>========= User Infomation =======</b>`,
            `1. Fullname : <b><i>${fullname}</i></b>`,
            `2. Email    : <s>${email}</s>`,
            `3. Position : <u>${position}</u>`,
            `4. Description : <code>${description}</code>`,
            `5. Open Link : <a href="https://pixabay.com/">Open</a>`,
            `<b>=========== End Infomation =======</b>`
        ].join("\n");
        const response = await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
            chat_id: process.env.CHAT_ID,
            text: message,
            parse_mode:"HTML"
        });
        console.log(response.data);
        console.log("User send to Telegram successfully");
        res.status(200).send("Thank you! Your information was sent successfully. <a href=\"/\">Back</a>");
    }
    catch(error){
        console.error("Error send message", error.response?.data || error.message);
        res.status(500).send("Sorry, something went wrong while sending. <a href=\"/\">Back</a>");
    }
});

module.exports = route;