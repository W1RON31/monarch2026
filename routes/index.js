var express = require('express');
var router = express.Router();

// Стартовый маршрут главной страницы из шаблона
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

// Первый маршрут — Артур
router.get('/arthur', function(req, res, next) {
  // Пока без ejs-шаблона, просто отдаём текст-заглушку
  res.send('<h1>Страница: Артур</h1>');
});

// Второй маршрут — Елизавета
router.get('/elizabeth', function(req, res, next) {
  // Второй тестовый маршрут
  res.send('<h1>Страница: Елизавета</h1>');
});

// Третий маршрут — Рыцарь
router.get('/knight', function(req, res, next) {
  // Третий тестовый маршрут
  res.send('<h1>Страница: Рыцарь</h1>');
});

module.exports = router;