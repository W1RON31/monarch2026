const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const schema = mongoose.Schema({ name: String });
schema.methods.proclaim = function () {
  console.log(this.name + ' возвысил голос над королевством');
};

const Monarch = mongoose.model('Monarch', schema);
const ruler = new Monarch({ name: 'Балдуин' });

ruler.save().then(() => ruler.proclaim());
