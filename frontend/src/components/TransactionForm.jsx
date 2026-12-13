import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getErrorMessage } from '../services/api';
import { todayLocal } from '../utils/format';

const categories = ['Food','Shopping','Transport','Education','Healthcare','Entertainment','Bills','Salary','Freelance','Other'];

export default function TransactionForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState(() => ({ title:'', amount:'', type:'expense', category:'Food', date:todayLocal(), description:'' }));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (initial) setForm({ title:initial.title, amount:String(initial.amount), type:initial.type, category:initial.category, date:new Date(initial.date).toISOString().slice(0,10), description:initial.description || '' }); }, [initial]);
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault(); setError('');
    if (!form.title.trim() || Number(form.amount)<=0 || !form.date) return setError('Enter a title, a valid amount and a date.');
    setSaving(true);
    try { await onSave({...form,amount:Number(form.amount)}); onClose(); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setSaving(false); }
  };
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="modal-card">
    <div className="modal-heading"><div><span className="eyebrow">YOUR MONEY, YOUR WAY</span><h2>{initial?'Edit transaction':'Add transaction'}</h2></div><button className="icon-button" onClick={onClose}><X/></button></div>
    <form onSubmit={submit} className="form-stack">
      <label>Transaction title<input name="title" value={form.title} onChange={change} placeholder="e.g. Grocery shopping" maxLength="100" required /></label>
      <div className="form-grid"><label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00" required /></label><label>Date<input name="date" type="date" value={form.date} onChange={change} required /></label></div>
      <label>Transaction type<div className="type-switch"><button type="button" className={form.type==='expense'?'selected expense':''} onClick={()=>setForm({...form,type:'expense',category:'Food'})}>Expense</button><button type="button" className={form.type==='income'?'selected income':''} onClick={()=>setForm({...form,type:'income',category:'Salary'})}>Income</button></div></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.filter(c=>form.type==='income'?['Salary','Freelance','Other'].includes(c):c!=='Salary'&&c!=='Freelance').map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Description <span className="optional">(optional)</span><textarea name="description" value={form.description} onChange={change} rows="2" maxLength="500" placeholder="Add a note..." /></label>
      {error&&<div className="inline-error">{error}</div>}
      <div className="modal-actions"><button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving?'Saving...':'Save transaction'}</button></div>
    </form>
  </div></div>;
}
