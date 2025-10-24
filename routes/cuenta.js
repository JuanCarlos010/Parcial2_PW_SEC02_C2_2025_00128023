const express = require('express');
const router = express.Router();
const { getAllCuentas, getById, getByQuery, getByBalance } = require('../controlador/cuentaController');

router.get('/cuenta', getAllCuentas);
router.get('/cuenta/:id',getById);
router.get('/query',getByQuery);
router.get('/cuentasBalance', getByBalance);

module.exports = router;