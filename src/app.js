const express = require('express');
const app = express();

app.use('/cartao', require('./routes/cartao'));
app.use('/usuario', require('./routes/usuario'));

module.exports = app;