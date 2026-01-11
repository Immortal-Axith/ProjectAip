const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const Cash = mongoose.model('Cash', { name: String });


const money = new Cash({ name: 'Рубль' });
money.save().then(() => console.log('Шелест'));
