const router = require('express').Router();
const auth = require('../middleware/auth');
const { getExpenses, createExpense, updateExpense, deleteExpense } = require('../controllers/expenseController');
router.use(auth);
router.route('/').get(getExpenses).post(createExpense);
router.route('/:id').put(updateExpense).delete(deleteExpense);
module.exports = router;
