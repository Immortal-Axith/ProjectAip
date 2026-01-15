var mongoose = require("mongoose")
mongoose.connect("mongodb://localhost/cash2025")
var User = require("./models/user.js").User


var first_user = new User({
   username: "root",
   password: "qwerty"
})


first_user.save();
