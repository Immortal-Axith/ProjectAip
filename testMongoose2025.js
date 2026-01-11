const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

var schema = mongoose.Schema({name: String})

schema.methods.make = function(){
   console.log(this.name + " шелестит")
}

const Cash = mongoose.model('Cash', schema);


const money = new Cash({ name: 'Рубль' });
money.save().then(() => money.make());

