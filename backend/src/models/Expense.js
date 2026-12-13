const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  amount: { type: Number, required: true, min: 0.01 },
  type: { type: String, enum: ['income', 'expense'], required: true },
  category: { type: String, required: true, trim: true, maxlength: 40 },
  date: { type: Date, required: true },
  description: { type: String, trim: true, maxlength: 500, default: '' }
}, { timestamps: true });

expenseSchema.index({ user: 1, date: -1 });
module.exports = mongoose.model('Expense', expenseSchema);
