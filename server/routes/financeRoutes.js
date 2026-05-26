const express = require('express');

const router = express.Router();

const { createFinance , getFinances , updateFinance, deleteFinance, getFinanceSummary} = require('../controllers/financeController');

const protect = require('../middlewares/authMiddleware');
console.log(createFinance);
console.log(getFinances);

// CREATE FINANCE ENTRY
router.post('/', protect, createFinance);
router.get('/',protect,getFinances);
router.get('/summary',protect,getFinanceSummary);
router.put('/:id',protect,updateFinance);
router.delete('/:id',protect,deleteFinance);
module.exports = router;