import { useEffect,useState } from 'react';
import { PieChart,Pie,Cell,Tooltip,ResponsiveContainer,BarChart,Bar,XAxis,YAxis,CartesianGrid,Legend } from 'recharts';
import { ChartNoAxesCombined } from 'lucide-react';
import api,{getErrorMessage} from '../services/api';
import { money } from '../utils/format';
const colors=['#6486e8','#e9a85d','#64b89a','#b28bdb','#e47f91','#7faebc','#b7b76b'];
export default function Analytics(){
 const [data,setData]=useState(null),[error,setError]=useState('');
 useEffect(()=>{api.get('/dashboard/summary').then(r=>setData(r.data.summary)).catch(e=>setError(getErrorMessage(e)))},[]);
 if(error)return <div className="error-panel">{error}</div>;
 if(!data)return <div className="loading">Loading your analytics...</div>;
 return <><div className="page-heading"><div><span className="eyebrow">INSIGHTS THAT MOVE YOU FORWARD</span><h1>Analytics</h1><p>Understand your patterns and make informed decisions.</p></div><span className="heading-icon"><ChartNoAxesCombined/></span></div>
 <div className="stats-grid analytics-stats"><div className="stat-card"><span className="stat-label">Lifetime income</span><strong className="stat-value">{money(data.totalIncome)}</strong><span className="stat-note">All recorded income</span></div><div className="stat-card"><span className="stat-label">Lifetime expenses</span><strong className="stat-value">{money(data.totalExpenses)}</strong><span className="stat-note">All recorded expenses</span></div><div className="stat-card"><span className="stat-label">Net balance</span><strong className="stat-value">{money(data.balance)}</strong><span className="stat-note">Income less expenses</span></div></div>
 <div className="analytics-grid"><div className="panel chart-panel"><div className="panel-heading"><div><h3>Income vs expenses</h3><p>Last six months</p></div></div><div className="chart-wrap tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.monthly}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip formatter={v=>money(v)}/><Legend/><Bar dataKey="income" name="Income" fill="#66b99a" radius={[5,5,0,0]}/><Bar dataKey="expense" name="Expenses" fill="#e8a15e" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></div>
 <div className="panel chart-panel"><div className="panel-heading"><div><h3>Expense categories</h3><p>Current month</p></div></div>{data.categories.length?<div className="donut-wrap large"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.categories} dataKey="total" nameKey="_id" innerRadius={65} outerRadius={100} paddingAngle={3}>{data.categories.map((c,i)=><Cell key={c._id} fill={colors[i%colors.length]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer></div>:<div className="empty-state">No expense data for this month yet.</div>}{data.categories.map((c,i)=><div className="category-line" key={c._id}><span><i className="legend-dot" style={{background:colors[i%colors.length]}}/>{c._id}</span><strong>{money(c.total)}</strong></div>)}</div></div></>;
}
