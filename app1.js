(function(){
var RAW=null,KEY=null,busy=false,pend=null,ok=false;
function boot(){
var P=[
{id:1,t:"Лендинг «Кофейня»",c:"site",p:2900,d:"Одна страница: меню, карта, форма брони столика.",g:"HTML, CSS",h:24},
{id:2,t:"Интернет-магазин",c:"site",p:9900,d:"Каталог, корзина и оформление заказа. Админка в комплекте.",g:"React, Node",h:222},
{id:3,t:"Портфолио фотографа",c:"site",p:1900,d:"Галерея с фильтрами и страница контактов.",g:"HTML, JS",h:160},
{id:4,t:"Сайт-визитка юриста",c:"site",p:2500,d:"Услуги, отзывы и форма консультации.",g:"HTML, CSS",h:280},
{id:5,t:"Telegram-бот для заказов",c:"code",p:3500,d:"Принимает заявки и присылает их вам в чат.",g:"Python",h:340,k:"from telegram.ext import Application, CommandHandler\n\nasync def start(update, ctx):\n    await update.message.reply_text(\"Что заказать?\")\n\napp = Application.builder().token(TOKEN).build()\napp.add_handler(CommandHandler(\"start\", start))\napp.run_polling()"},
{id:6,t:"Парсер цен",c:"code",p:2200,d:"Собирает цены с сайтов и сохраняет в таблицу.",g:"Python",h:190,k:"import requests, csv\nfrom bs4 import BeautifulSoup\n\nhtml = requests.get(URL).text\nsoup = BeautifulSoup(html, \"html.parser\")\nrows = [[i.text, i[\"data-price\"]] for i in soup.select(\".item\")]\ncsv.writer(open(\"prices.csv\", \"w\")).writerows(rows)"},
{id:7,t:"Форма заявки с API",c:"code",p:900,d:"Готовая форма и серверный обработчик с проверкой полей.",g:"JavaScript",h:50,k:"app.post(\"/lead\", (req, res) => {\n  const { name, phone } = req.body;\n  if (!name || !phone) return res.status(400).send(\"Заполните поля\");\n  save({ name, phone });\n  res.send(\"Заявка принята\");\n});"},
{id:8,t:"Панель аналитики",c:"tpl",p:4500,d:"Шаблон дашборда с графиками и таблицами.",g:"React",h:250},
{id:9,t:"Шаблон блога",c:"tpl",p:1500,d:"Лента статей, теги и страница автора.",g:"HTML, CSS",h:10}
];
// truncated intentionally - full content needed
console.log('app1 loaded partial');
