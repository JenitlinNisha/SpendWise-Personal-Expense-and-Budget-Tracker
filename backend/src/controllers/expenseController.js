const asyncHandler = require('../utils/asyncHandler');
const Expense = require('../models/Expense');

const allowedTypes = ['income', 'expense'];
function validate(body) {
  const { title, amount, type, category, date } = body || {};
  if (!title || !String(title).trim()) return 'Transaction title is required.';
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return 'Amount must be greater than zero.';
  if (!allowedTypes.includes(type)) return 'Type must be income or expense.';
  if (!category || !String(category).trim()) return 'Category is required.';
  if (!date || Number.isNaN(new Date(date).getTime())) return 'A valid date is required.';
  return null;
}

exports.getExpenses = async (req, res) => {
  const query = { user: req.user._id };
  if (req.query.type && allowedTypes.includes(req.query.type)) query.type = req.query.type;
  if (req.query.category) query.category = req.query.category;
  if (req.query.from || req.query.to) {
    query.date = {};
    if (req.query.from) query.date.$gte = new Date(req.query.from);
    if (req.query.to) {
      const to = new Date(req.query.to);
      to.setUTCHours(23, 59, 59, 999);
      query.date.$lte = to;
    }
  }
  if (req.query.search) query.title = { $regex: String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const expenses = await Expense.find(query).sort({ date: -1, createdAt: -1 });
  res.json({ success: true, count: expenses.length, expenses });
};

exports.createExpense = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error });
  const expense = await Expense.create({
    user: req.user._id, title: String(req.body.title).trim(), amount: Number(req.body.amount),
    type: req.body.type, category: String(req.body.category).trim(),
    date: new Date(req.body.date), description: req.body.description || ''
  });
  res.status(201).json({ success: true, message: 'Transaction added.', expense });
};

exports.updateExpense = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error });
  const expense = await Expense.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { title: String(req.body.title).trim(), amount: Number(req.body.amount), type: req.body.type,
      category: String(req.body.category).trim(), date: new Date(req.body.date), description: req.body.description || '' },
    { new: true, runValidators: true }
  );
  if (!expense) return res.status(404).json({ success: false, message: 'Transaction not found.' });
  res.json({ success: true, message: 'Transaction updated.', expense });
};

exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!expense) return res.status(404).json({ success: false, message: 'Transaction not found.' });
  res.json({ success: true, message: 'Transaction deleted.' });
};

Object.keys(exports).forEach(key => { exports[key] = asyncHandler(exports[key]); });
