const asyncHandler = require('../utils/asyncHandler');
const Expense = require('../models/Expense');

exports.summary = async (req, res) => {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  const [allTotals, monthTotals, recent, categories, monthly] = await Promise.all([
    Expense.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$type', total: { $sum: '$amount' } } }
    ]),
    Expense.aggregate([
      { $match: { user: req.user._id, date: { $gte: start, $lt: end } } },
      { $group: { _id: '$type', total: { $sum: '$amount' } } }
    ]),
    Expense.find({ user: req.user._id }).sort({ date: -1 }).limit(6),
    Expense.aggregate([
      { $match: { user: req.user._id, type: 'expense', date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } }
    ]),
    Expense.aggregate([
      { $match: { user: req.user._id, date: { $gte: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1)), $lt: end } } },
      { $group: { _id: { year: { $year: '$date' }, month: { $month: '$date' }, type: '$type' }, total: { $sum: '$amount' } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ])
  ]);
  const total = (rows, type) => rows.find(r => r._id === type)?.total || 0;
  const monthlyMap = {};
  for (let i = 5; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    monthlyMap[key] = { month: d.toLocaleString('en-IN', { month: 'short', timeZone: 'UTC' }), income: 0, expense: 0 };
  }
  monthly.forEach(row => {
    const key = `${row._id.year}-${String(row._id.month).padStart(2, '0')}`;
    if (monthlyMap[key]) monthlyMap[key][row._id.type] = row.total;
  });
  res.json({ success: true, summary: {
    totalIncome: total(allTotals, 'income'), totalExpenses: total(allTotals, 'expense'),
    balance: total(allTotals, 'income') - total(allTotals, 'expense'),
    monthIncome: total(monthTotals, 'income'), monthExpenses: total(monthTotals, 'expense'),
    categories, monthly: Object.values(monthlyMap), recent
  }});
};

Object.keys(exports).forEach(key => { exports[key] = asyncHandler(exports[key]); });
