require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // Импортируйте cors
const { Telegraf } = require('telegraf');

const { sendOptionsKeyboard } = require('./Keyboard');
const { handleFeedbacks, handleAddReview, handleRejectReview, setReviews } = require('./Feedbacks');
const { handleDeleteFromReviews, handleFeedbackElements } = require('./DeleteFeedback');
const { handleChooseCategory, searchItemsByCategory, handleMenuElements, handleDeleteFromMenu } = require('./DeleteFromMenu');

const token = process.env.BOT_TOKEN;
const bot = new Telegraf(token);

const app = express();
const port = 3001;

// function handleNewReviews(reviews){
//     reviews.forEach((_, index) => {
//         sendReview(ctx, index);
//     });
// }

app.use(cors()); // Используйте cors middleware
app.use(bodyParser.json());

app.post('/api/reviews', (req, res) => {
    const reviews = req.body;
    setReviews(reviews);
    res.status(200).send('Reviews updated successfully');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// Telegram bot handlers
bot.start((ctx) => {
    sendOptionsKeyboard(ctx);
});

//--------------------------------Feedbacks--------------------------------//
bot.hears('Відгуки', (ctx) => {
    handleFeedbacks(ctx);
});

bot.action(/add_(.+)/, (ctx) => {
    const reviewIndex = parseInt(ctx.match[1]);
    handleAddReview(ctx, reviewIndex);
});

bot.action(/reject_(.+)/, (ctx) => {
    handleRejectReview(ctx);
});

// //--------------------------------Delete from Menu--------------------------------//

bot.hears('Видалити елемент з меню', (ctx) => {
    handleChooseCategory(ctx);
});

bot.action('callback_pizza', (ctx) => {
    const items = searchItemsByCategory('pizza');
    if (items.length === 0) {
        ctx.reply('В цій категорії нічого нема!');
        sendOptionsKeyboard(ctx);
    }else
        handleMenuElements(ctx, items)
        sendOptionsKeyboard(ctx);
    ctx.deleteMessage();
});
bot.action('callback_sushi', (ctx) => {
    const items = searchItemsByCategory('sushi');
    if (items.length === 0) {
        ctx.reply('В цій категорії нічого нема!');
        sendOptionsKeyboard(ctx);
    }else
        handleMenuElements(ctx, items)
        sendOptionsKeyboard(ctx);
    ctx.deleteMessage();
});
bot.action('callback_soups', (ctx) => {
    const items = searchItemsByCategory('soups');
    if (items.length === 0) {
        ctx.reply('В цій категорії нічого нема!');
        sendOptionsKeyboard(ctx);
    }else
        handleMenuElements(ctx, items)
        sendOptionsKeyboard(ctx);
    ctx.deleteMessage();
});
bot.action('callback_fishburger', (ctx) => {
    const items = searchItemsByCategory('fishburger');
    if (items.length === 0) {
        ctx.reply('В цій категорії нічого нема!');
        sendOptionsKeyboard(ctx);
    }else
        handleMenuElements(ctx, items)
        sendOptionsKeyboard(ctx);
    ctx.deleteMessage();
});
bot.action('callback_bouls', (ctx) => {
    const items = searchItemsByCategory('bouls');
    if (items.length === 0) {
        ctx.reply('В цій категорії нічого нема!');
        sendOptionsKeyboard(ctx);
    }else
        handleMenuElements(ctx, items)
        sendOptionsKeyboard(ctx);
    ctx.deleteMessage();
});

bot.action(/deleteMenuItem_(.+)/, (ctx) => {
    handleDeleteFromMenu(ctx);
});

// //--------------------------------Delete from Feedbacks--------------------------------//

bot.hears('Замовлення', (ctx) => {
    ctx.reply('Ця функція поки що недоступна :D');
    sendOptionsKeyboard(ctx);
});

bot.hears('Видалити відгук', (ctx) => {
    handleFeedbackElements(ctx);
});

bot.action(/deleteReview_(.+)/, (ctx) => {
    handleDeleteFromReviews(ctx);
});
// //--------------------------------Debuging--------------------------------//

bot.catch((err, ctx) => {
    console.error(`Помилка!!! ${ctx.updateType}`, err);
});

bot.launch();

module.exports = {
    sendOptionsKeyboard
}
