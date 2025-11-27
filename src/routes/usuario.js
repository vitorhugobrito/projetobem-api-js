const { Router } = require('express');
const db = require('../config/db');

const router = Router();

// Adicionar um novo usuario
router.post('/', async (req, res) => {
  const {
    cpf,
    nome_completo,
    nome_cartao,
    telefone,
    dt_nasc,
    email,
    senha,
    cep,
    rua,
    numero,
    bairro,
    cidade,
    uf,
    complemento
  } = req.body;

  try {
    const conn = await db.connect();

    const [rows] = await conn.query(
      `CALL cadastrarUsuario(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [cpf, nome_completo, nome_cartao, telefone, dt_nasc, email, senha, cep, rua, numero, bairro, cidade, uf, complemento]
    );

    res.json({ message: 'Usuário cadastrado', result: rows });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Atualizar dados cadastrais do usuario
router.put('/', async (req, res) => {
  const {
    cpf,
    nome_completo,
    nome_cartao,
    telefone,
    dt_nasc,
    email,
    senha,
    eus_id
  } = req.body;

  try {
    const conn = await db.connect();
    const [rows] = await conn.query(
      `CALL atualizarDadosUsuario(?, ?, ?, ?, ?, ?, ?, ?)`,
      [cpf, nome_completo, nome_cartao, telefone, dt_nasc, email, senha, eus_id]
    );
    res.json({ message: 'Usuário atualizado', result: rows });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Atualizar endereco do usuario
router.put('/endereco', async (req, res) => {
  const {
    cep,
    rua,
    numero,
    bairro,
    cidade,
    uf,
    complemento,
    id
  } = req.body;

  try {
    const conn = await db.connect();
    const [rows] = await conn.query(
      `CALL atualizarEnderecoUsuario(?, ?, ?, ?, ?, ?, ?, ?)`,
      [cep, rua, numero, bairro, cidade, uf, complemento, id]
    );
    res.json({ message: 'Endereço atualizado', result: rows });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Visualizar dados pessoais do usuário
router.get('/:cpf', async (req, res) => {
  const { cpf } = req.params;

  try {
    const conn = await db.connect();
    const [rows] = await conn.query(
      `CALL visualizarDadosPessoais(?)`,
      [cpf]
    );
    res.json(rows);
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Visualizar cartões do usuário
router.get('/cartao/:cpf', async (req, res) => {
  const { cpf } = req.params;
  try {
    const conn = await db.connect();
    const [rows] = await conn.query('CALL listarCartoesPorUsuario(?)', [cpf]);
    res.json(rows[0]);
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;