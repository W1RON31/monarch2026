var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var monarchSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
});

module.exports.Monarch = mongoose.model('Monarch', monarchSchema);
