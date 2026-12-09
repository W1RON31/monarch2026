const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Monarch = mongoose.model('Monarch', { name: String });
const ruler = new Monarch({ name: 'Балдуин' });

ruler.save().then(() => console.log('Клятва короны записана'));
