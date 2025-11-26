const { Router } = require('express');
const db = require('../config/db');

const router = Router();

// router.get('/:id', async (req, res) => {
//   const { id } = req.params;

//   try {
//     const conn = await db.connect();
//     const [rows] = await conn.query(``);
//     res.json(rows);
//     await conn.end();
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


module.exports = router;