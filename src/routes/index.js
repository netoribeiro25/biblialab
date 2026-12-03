const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Olá BíbliaLab!');
});

router.get('/saude', (req, res) => {
    res.send('ok');
});

module.exports = router;