const { Markup } = require('telegraf');
// const { sendOptionsKeyboard } = require('./Keyboard');

let message_ids =[]
let menu_items_list = [
    {
        id: "1",
        image: "caprichoza",
        title: "Капрічоза",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, плесени, олень, масло пертушка, виноград.",
        weight: 600,
        price: 205,
        type:"pizza"
    },
    {
        id: "2",
        image: "cezar",
        title: "Цезар",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка.",
        weight: 630,
        price: 220,
        type:"pizza"
    },
    {
        id: "3",
        image: "diablo",
        title: "Діабло",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень.",
        weight: 615,
        price: 210,
        type:"pizza"
    },
    {
        id: "4",
        image: "margarita",
        title: "Маргарита",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка, виноград.",
        weight: 600,
        price: 160,
        type:"pizza"
    },
    {
        id: "5",
        image: "mazeratti",
        title: "4 Сира Мазераті",
        description: "Соус “Кетчунез”, сир і тесто.",
        weight: 600,
        price: 250,
        type:"pizza"
    },
    {
        id: "6",
        image: "meat",
        title: "М’ясна",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка.",
        weight: 630,
        price: 200,
        type:"pizza"
    },
    {
        id: "7",
        image: "mysliwska",
        title: "Мисливська",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без.",
        weight: 600,
        price: 200,
        type:"pizza"
    },
    {
        id: "8",
        image: "proshutoAndMango",
        title: "З Прошуто і Манго",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени.",
        weight: 650,
        price: 230,
        type:"pizza"
    },
    {
        id: "9",
        image: "salami",
        title: "Салямі",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени.",
        weight: 600,
        price: 180,
        type:"pizza"
    },
    {
        id: "10",
        image: "seaProducts",
        title: "з Морепродуктами",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка, виноград.",
        weight: 650,
        price: 280,
        type:"pizza"
    },
    {
        id: "11",
        image: "weryMeat",
        title: "Дуже М’ясна",
        description: "Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка, виноград.",
        weight: 630,
        price: 230,
        type:"pizza"
    },
    {
        id: "12",
        image: "sushi",
        title: "sushi",
        description: "sushi , Соус “Кетчунез”, колбаска, оливка, помидорка, тесто хлебное, сьірок без плесени, олень, масло пертушка, виноград.",
        weight: 100,
        price: 101,
        type:"sushi"
    },
    {
        id: "13",
        image: "Fishburger",
        title: "Fishburger",
        description: "Fishburger, Соус “Кетчунез”, колбаска, оливка, помидорка, плесени, олень, масло пертушка, виноград.",
        weight: 200,
        price: 202,
        type:"fishburger"
    },
    {
        id: "14",
        image: "soups",
        title: "Soups",
        description: "soups, Соус “Кетчунез”, колбаска, оливка, помидорка, плесени, олень, масло пертушка, виноград.",
        weight: 400,
        price: 404,
        type:"soups"
    }
    
]

function handleChooseCategory(ctx) {
    ctx.reply('Вибери категорію', Markup.inlineKeyboard([
        [Markup.button.callback('Піца', 'callback_pizza')],
        [Markup.button.callback('Суші', 'callback_sushi')],
        [Markup.button.callback('Суп', 'callback_soups')],
        [Markup.button.callback('ФішБургер', 'callback_fishburger')],
        [Markup.button.callback('Боул', 'callback_bouls')],
    ]));
}

function searchItemsByCategory(type) {
    return menu_items_list.filter(item => item.type === type);
}

function handleMenuElements(ctx, items) {
    items.forEach((item, index) => {
        sendMenuElements(ctx, item, index);
    });
}

async function sendMenuElements(ctx, item, index) {
    const message = await ctx.reply(
        `Назва: ${item.title}\nОпис: ${item.description}\nВага: ${item.weight}г\nЦіна: ${item.price}₴`,
        Markup.inlineKeyboard([
            Markup.button.callback('Видалити', `deleteMenuItem_${item.id}`),
        ])
    );
    message_ids.push(message.message_id);
}

function handleDeleteFromMenu(ctx) {
    const itemId = ctx.match[1];
    const itemIndex = menu_items_list.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        menu_items_list.splice(itemIndex, 1);
        ctx.reply('Елемент успішно видалено');
        message_ids.forEach(message_id => {
            ctx.telegram.deleteMessage(ctx.chat.id, message_id)
                .catch(err => console.error(`Не вдалося видалити повідомлення з id ${message_id}:`, err));
        });
        message_ids = [];
        console.log(menu_items_list);
    } else {
        ctx.reply('Елемент не знайдено');
    }
}

module.exports = {
    handleChooseCategory,
    searchItemsByCategory,
    handleMenuElements,
    handleDeleteFromMenu
};