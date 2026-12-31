require("dotenv").config();
const axios = require("axios");
//check on file .env correct >
if (process.env.CHAT_ID && process.env.BOT_TOKEN) {
    console.log("File .env loaded chat_id and bot_token successfully");
    console.log("1. Chat ID: " + process.env.CHAT_ID);
    console.log("2. Bot Token: " + process.env.BOT_TOKEN);
}
else {
console.log("Error loaded env file, please check again");
}
// create function gettelegrambot() -> access username bot
async function getTelegramBot() {
    try {
        const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
        
        const productId = 1, productName = "Coca Cola", productPrice = 2.47, quality = 2300, description = "Add Coca Cola", created = "05-12-2026";
        const amount = productPrice * quality;
        const formatId = productId.toString().padStart(3, 0);
        const USDollar = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
        const message = `<b>==========PRODUCT INFORMATION==========</b>
        1. Product ID: ${formatId}
        2. Product Name: <b>${productName}</b>
        3. Product Price: <u>${USDollar.format(productPrice)}</u>
        4. Quality: <s>${quality} Units</s>
        5. Amount: <i>${USDollar.format(amount)}</i>
        6. Description: <a href="https://www.coca-cola.com">${description}</a>
        7. Created: <code>${created}</code>
        <b>==========END PRODUCT INFORMATION==========</b>`;
        console.log(message);
        await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
            chat_id: process.env.CHAT_ID,
            text: message, 
            parse_mode: "HTML"
        }
    ).then(()=>{
        console.log("NodeJs send message to telegram bot successfully");
    });
    }
    catch (error) {
        console.error("Error connect telegram bot:", error.message);
    }
}
//call function gettelegrambot() 
getTelegramBot();