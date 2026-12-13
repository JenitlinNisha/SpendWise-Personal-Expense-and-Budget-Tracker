import { useEffect, useState } from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import api,{getErrorMessage} from '../services/api';
import TransactionForm from '../components/TransactionForm';
import TransactionRows from '../components/TransactionRows';

export default function Transactions(){
 const [rows,setRows]=useState([]),[show,setShow]=useState(false),[editing,setEditing]=useState(null),[error,setError]=useState(''),[search,setSearch]=useState(''),[type,setType]=useState('all');
 const load=async()=>{try{const params={};if(search)params.search=search;if(type!=='all')params.type=type;const r=await api.get('/expenses',{params});setRows(r.data.expenses);setError('')}catch(e){setError(getErrorMessage(e))}};
 useEffect(()=>{const t=setTimeout(load,250);return()=>clearTimeout(t)},[search,type]);
 const save=async payload=>{if(editing)await api.put(`/expenses/${editing._id}`,payload);else await api.post('/expenses',payload);setEditing(null);await load()};
 const remove=async id=>{if(!window.confirm('Delete this transaction?'))return;try{await api.delete(`/expenses/${id}`);await load()}catch(e){setError(getErrorMessage(e))}};
 return <><div className="page-heading"><div><span className="eyebrow">ALL YOUR MONEY MOVEMENTS</span><h1>Transactions</h1><p>Keep every rupee accounted for.</p></div><button className="btn btn-primary" onClick={()=>{setEditing(null);setShow(true)}}><Plus size={17}/> Add transaction</button></div>
 <div className="panel transactions-panel"><div className="filter-row"><div className="search-box"><Search size={17}/><input placeholder="Search transactions..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="select-wrap"><SlidersHorizontal size={16}/><select value={type} onChange={e=>setType(e.target.value)}><option value="all">All transactions</option><option value="expense">Expenses</option><option value="income">Income</option></select></div></div>{error&&<div className="inline-error">{error}</div>}<TransactionRows rows={rows} onEdit={r=>{setEditing(r);setShow(true)}} onDelete={remove}/></div>
 {show&&<TransactionForm initial={editing} onClose={()=>{setShow(false);setEditing(null)}} onSave={save}/>}</>;
}
