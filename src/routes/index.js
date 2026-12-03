const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', (req, res) => {
  res.send('Olá, BíbliaLab!');
});

router.get('/saude', (req, res) => {
  res.send('ok');
});

router.get('/saude-banco', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT NOW()');
    res.send(`banco ok: ${resultado.rows[0].now}`);
  } catch (erro) {
    res.status(500).send(`banco com erro: ${erro.message}`);
  }
});

module.exports = router;