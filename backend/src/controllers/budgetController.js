const asyncHandler = require('../utils/asyncHandler');
const Budget = require('../models/Budget');
const Expense = require('../models/Expense');

exports.getBudgets = async (req, res) => {
  const month = req.query.month || new Date().toISOString().slice(0, 7);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return res.status(400).json({ success: false, message: 'Month must use YYYY-MM format.' });
  const budgets = await Budget.find({ user: req.user._id, month }).sort({ category: 1 });
  const start = new Date(`${month}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);
  const spentRows = await Expense.aggregate([
    { $match: { user: req.user._id, type: 'expense', date: { $gte: start, $lt: end } } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } }
  ]);
  const spent = Object.fromEntries(spentRows.map(row => [row._id, row.total]));
  const overallSpent = spentRows.reduce((sum, row) => sum + row.total, 0);
  res.json({ success: true, budgets: budgets.map(b => ({
    ...b.toObject(), spent: b.category === 'Overall' ? overallSpent : (spent[b.category] || 0),
    remaining: Math.max(0, b.amount - (b.category === 'Overall' ? overallSpent : (spent[b.category] || 0)))
  })) });
};

exports.createBudget = async (req, res) => {
  const { category = 'Overall', amount, month } = req.body || {};
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return res.status(400).json({ success: false, message: 'Budget amount must be greater than zero.' });
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || '')) return res.status(400).json({ success: false, message: 'Month must use YYYY-MM format.' });
  const cleanCategory = String(category).trim() || 'Overall';
  const budget = await Budget.findOneAndUpdate(
    { user: req.user._id, category: cleanCategory, month },
    { $set: { amount: Number(amount) } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ success: true, message: 'Budget saved.', budget });
};

exports.updateBudget = async (req, res) => {
  const { category, amount, month } = req.body || {};
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return res.status(400).json({ success: false, message: 'Budget amount must be greater than zero.' });
  const updates = { amount: Number(amount) };
  if (category) updates.category = String(category).trim();
  if (month) updates.month = month;
  const budget = await Budget.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, updates, { new: true, runValidators: true });
  if (!budget) return res.status(404).json({ success: false, message: 'Budget not found.' });
  res.json({ success: true, message: 'Budget updated.', budget });
};

exports.deleteBudget = async (req, res) => {
  const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!budget) return res.status(404).json({ success: false, message: 'Budget not found.' });
  res.json({ success: true, message: 'Budget deleted.' });
};

Object.keys(exports).forEach(key => { exports[key] = asyncHandler(exports[key]); });
