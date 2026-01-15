// var User = require("../models/user").User;


// module.exports = async function(req,res,next){
//    res.locals.user = null


//   var users =  await User.findById(req.session.user_id);
//   if (users.length != 0) {
//    res.locals.user = users[0];
//   }
//   next();
// }
const User = require("../models/user").User;

module.exports = async function (req, res, next) {
    res.locals.user = null; // по умолчанию нет пользователя

    try {
        // Если в сессии есть user_id — пытаемся найти пользователя
        if (req.session?.user_id) {
            const user = await User.findById(req.session.user_id);

            if (user) {
                res.locals.user = user; // нашли → передаём в шаблоны
            }
            // если не нашли — остаётся null
        }
    } catch (err) {
        console.error("Ошибка загрузки пользователя:", err);
        // можно оставить res.locals.user = null
    }

    next();
};