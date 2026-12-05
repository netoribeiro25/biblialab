const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../db');

const router = express.Router();

router.post('/cadastro', async (req, res) => {
    const {nome, email, senha} = req.body;
    
    if (!nome || !email || !senha) {
        return res.status(400).json({ erro: 'Preencha nome, email e senha'})
     }    

     try {
        const senhaHash = await bcrypt.hash(senha, 10);
        const resultado = await pool.query(
            'INSERT INTO usuarios (nome, email, senha_hash) VALUES ($1, $2, $3)',
            [nome, email, senhaHash]
        );
        res.status(201).json(resultado.rows[0]);
     } catch (erro) {
    console.log(erro);
    if (erro.code === '23505') {
      return res.status(409).json({ erro: 'Esse e-mail já está cadastrado.' });
    }
    res.status(500).json({ erro: 'Erro ao cadastrar.' });
  }
});

module.exports = router;