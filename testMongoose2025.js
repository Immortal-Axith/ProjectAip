const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Cash = require('./models/cash.js').Cash


var cash = new Cash({
   title: "Рубль",
   nick: "rub",
})




cash.save();
