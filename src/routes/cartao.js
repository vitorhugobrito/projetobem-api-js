const { Router } = require('express');
const db = require('../config/db');

const router = Router();

// Cadastrar um novo cartao
router.post('/', async (req, res) => {
  const {
    car_numero,
    car_codigo,
    car_dt_criacao,
    car_revalidacao,
    car_saldo,
    tca_id,
    pfi_id,
    emp_cnpj,
    usu_cpf
  } = req.body;

  try {
    const conn = await db.connect();

    const [rows] = await conn.query(
      `CALL cadastrarCartao(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [car_numero, car_codigo, car_dt_criacao, car_revalidacao, car_saldo, tca_id, pfi_id, emp_cnpj, usu_cpf]
    );

    res.json({ message: 'Cartão cadastrado', result: rows });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Fazer recarga
router.post('/recarregar', async (req, res) => {
  const {
    rec_valor,
    usu_cpf,
    emp_cnpj,
    car_numero,
    sre_id,
    tre_id,
    fpa_id
  } = req.body;

  try {
    const conn = await db.connect();

    const [rows] = await conn.query(
      `CALL fazerRecarga(?, ?, ?, ?, ?, ?, ?)`,
      [rec_valor, usu_cpf, emp_cnpj, car_numero, sre_id, tre_id, fpa_id]
    );

    res.json({ message: 'Recarga realizada', result: rows });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Visualizar dados completos do cartao
router.get('/:numero', async (req, res) => {
  const { numero } = req.params;
  try {
    const conn = await db.connect();
    const [result] = await conn.query('CALL listarDadosCompletosDoCartao(?)', [numero]);
    res.json(result[0][0] || {}); 
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Visualizar recargas feitas no cartao
router.get('/recargas/:numero', async (req, res) => {
  const { numero } = req.params;

  try {
    const conn = await db.connect();
    const [result] = await conn.query('CALL sp_recargas_por_cartao(?)', [numero]);
    res.json(result[0] || []);
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Visualizar historico completo de uso do cartao
router.get('/historico/:numero', async (req, res) => {
  const { numero } = req.params;

  try {
    const conn = await db.connect();
    const [result] = await conn.query('CALL p_historico_completo(?)', [numero]);
    res.json(result[0] || []);
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Visualizar local de retirada associado ao cartao
router.get('/retirada/:numero', async (req, res) => {
  const { numero } = req.params;

  try {
    const conn = await db.connect();
    const [result] = await conn.query('CALL consultarLocalDeRetirada(?)', [numero]);
    res.json(result[0][0] || {});
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Bloquear cartao
router.put('/bloquear/:numero', async (req, res) => {
  const { numero } = req.params;

  try {
    const conn = await db.connect();
    await conn.query('CALL bloquearCartao(?)', [numero]);
    res.json({ message: `Cartão ${numero} bloqueado` });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Cancelar cartao
router.put('/cancelar/:numero', async (req, res) => {
  const { numero } = req.params;

  try {
    const conn = await db.connect();
    await conn.query('CALL cancelarCartao(?)', [numero]);
    res.json({ message: `Cartão ${numero} cancelado` });
    await conn.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;