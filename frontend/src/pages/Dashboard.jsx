import { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Wallet, Plus, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import api, { getErrorMessage } from '../services/api';
import StatCard from '../components/StatCard';
import TransactionForm from '../components/TransactionForm';
import TransactionRows from '../components/TransactionRows';
import { money } from '../utils/format';

const palette = ['#6486e8','#e9a85d','#64b89a','#b28bdb','#e47f91','#7faebc','#b7b76b'];

export default function Dashboard(){
 const [data,setData]=useState(null),[error,setError]=useState(''),[show,setShow]=useState(false);
 const load=()=>api.get('/dashboard/summary').then(r=>setData(r.data.summary)).catch(e=>setError(getErrorMessage(e)));
 useEffect(()=>{load()},[]);
 const save=async payload=>{await api.post('/expenses',payload);await load();};
 if(error&&!data)return <div className="error-panel">{error}<button className="btn btn-quiet" onClick={load}>Retry</button></div>;
 if(!data)return <div className="loading">Preparing your financial overview...</div>;
 return <><div className="page-heading"><div><span className="eyebrow">YOUR FINANCIAL SNAPSHOT</span><h1>Overview</h1><p>Here’s how your money is moving this month.</p></div><button className="btn btn-primary" onClick={()=>setShow(true)}><Plus size={17}/> Add transaction</button></div>
 <div className="stats-grid"><StatCard label="Total balance" value={money(data.balance)} icon={Wallet} tone="blue" note="All-time income minus expenses"/><StatCard label="Income this month" value={money(data.monthIncome)} icon={ArrowDownLeft} tone="green" note="Money coming in"/><StatCard label="Expenses this month" value={money(data.monthExpenses)} icon={ArrowUpRight} tone="orange" note="Money going out"/></div>
 <div className="dashboard-grid"><div className="panel chart-panel"><div className="panel-heading"><div><h3>Cash flow</h3><p>Your last six months</p></div><span className="mini-tag"><TrendingUp size={14}/> Monthly</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.monthly} barGap={7}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:'#929bad',fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#929bad',fontSize:11}} tickFormatter={v=>v>=1000?`₹${v/1000}k`:`₹${v}`}/><Tooltip formatter={v=>money(v)}/><Bar dataKey="income" name="Income" fill="#66b99a" radius={[5,5,0,0]} maxBarSize={22}/><Bar dataKey="expense" name="Expenses" fill="#e8a15e" radius={[5,5,0,0]} maxBarSize={22}/></BarChart></ResponsiveContainer></div><div className="chart-legend"><span><i className="legend-dot green-dot"/> Income</span><span><i className="legend-dot orange-dot"/> Expenses</span></div></div>
 <div className="panel category-panel"><div className="panel-heading"><div><h3>Spending by category</h3><p>This month’s expenses</p></div></div>{data.categories.length?<><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.categories} dataKey="total" nameKey="_id" innerRadius={62} outerRadius={88} paddingAngle={3}>{data.categories.map((item,i)=><Cell key={item._id} fill={palette[i%palette.length]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer></div><div className="category-legend">{data.categories.slice(0,5).map((c,i)=><div key={c._id}><span><i className="legend-dot" style={{background:palette[i%palette.length]}}/>{c._id}</span><strong>{money(c.total)}</strong></div>)}</div></>:<div className="empty-state compact">Your category breakdown will appear after you add expenses.</div>}</div></div>
 <div className="panel recent-panel"><div className="panel-heading"><div><h3>Recent transactions</h3><p>Your latest money activity</p></div><Link className="text-link" to="/transactions">View all <ArrowRight size={15}/></Link></div><TransactionRows rows={data.recent}/></div>
 {show&&<TransactionForm onClose={()=>setShow(false)} onSave={save}/>}</>;
}
