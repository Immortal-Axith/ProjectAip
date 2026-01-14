var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var cashSchema = new Schema(
  {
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
  },
  {
    collection: 'cash' 
  }
);

module.exports.Cash = mongoose.model('Cash', cashSchema);
