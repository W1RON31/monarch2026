var express = require('express');
var router = express.Router();

// Главная страница
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Hi!!!').render('index', { title: 'Express' });
});

// Страница Балдуина
router.get('/baldwin', function(req, res, next) {
  // Передаём данные Балдуина и путь к его картинке в шаблон monarch.ejs
  res.render('monarch', {
    title: 'Балдуин',
    picture: '/images/arthur.png',
    desc: 'Король-лепроносец в белом облачении и железной маске, хранитель древних свитков и строгих клятв.'
  });
});

// Страница Елизаветы
router.get('/elizabeth', function(req, res, next) {
  // Передаём данные Елизаветы в шаблон monarch.ejs
  res.render('monarch', {
    title: 'Елизавета',
    picture: '/images/elizabeth.png',
    desc: 'Королева в алом бархате и золотой короне, известная острым умом и властью при дворе.'
  });
});

// Страница Ланселота
router.get('/lancelot', function(req, res, next) {
  // Передаём данные Ланселота и путь к файлу knight.jpg
  res.render('monarch', {
    title: 'Ланселот',
    picture: '/images/knight.jpg',
    desc: 'Закалённый в боях рыцарь в тяжёлых латах, опирающийся на меч после долгих походов.'
  });
});

module.exports = router;
