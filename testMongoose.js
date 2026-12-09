const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Monarch = require('./models/monarch.js').Monarch;
const ruler = new Monarch({
  title: 'Балдуин',
  nick: 'baldwin'
});

ruler.save().then(() => console.log('Персонаж сохранён через модель Monarch'));
