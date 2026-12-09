var checkAuth = require('../middlewares/checkAuth.js');
var express = require('express');
var router = express.Router();
var Monarch = require('../models/monarch').Monarch;

/* GET monarchs listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с monarchs');
});

/* Страница персонажа */
router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var monarchs = await Monarch.find({ nick: req.params.nick });
    console.log(monarchs);
    if (!monarchs.length) return next(new Error("Нет такого персонажа в хронике Monarch 2026"));
    var monarch = monarchs[0];
    res.render('monarch', {
      title: monarch.title || monarch.nick,
      picture: monarch.avatar,
      desc: monarch.desc
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

