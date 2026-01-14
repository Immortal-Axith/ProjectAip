var express = require('express');
var router = express.Router();
var Cash = require('../models/cash').Cash;
var createError = require('http-errors');

// router.get('/', function(req, res) {
//   res.send('Новый маршрутизатор, для маршрутов, начинающихся с cash');
// });

router.get('/:nick', async (req, res, next) => {
  try {
    const cash = await Cash.findOne({ nick: req.params.nick });
    console.log('НАЙДЕНО:', cash);

    if (!cash) {
      return next(createError(404, 'Нет такой валюты'));
    }

    res.render('cash', {
      title: cash.title,
      picture: cash.avatar,
      desc: cash.desc
    });
  } catch (err) {
    console.error('ОШИБКА:', err);
    next(err);
  }
});

module.exports = router;
