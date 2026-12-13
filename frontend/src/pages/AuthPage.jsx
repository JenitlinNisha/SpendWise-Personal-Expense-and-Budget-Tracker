import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CircleDollarSign, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form,setForm] = useState({name:'',email:'',password:''});
  const [error,setError] = useState('');
  const [loading,setLoading] = useState(false);
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault(); setError(''); setLoading(true);
    try { if(isRegister) await register(form); else await login({email:form.email,password:form.password}); navigate('/'); }
    catch(err){setError(getErrorMessage(err));}
    finally{setLoading(false);}
  };
  return <div className="auth-screen"><div className="auth-left"><div className="brand auth-brand"><span className="brand-mark"><CircleDollarSign size={23}/></span><span>Spend<span className="brand-accent">Wise</span></span></div><div className="auth-hero"><span className="eyebrow light">A CLEARER WAY TO MANAGE MONEY</span><h1>Make every<br/>rupee <em>count.</em></h1><p>A little clarity today can make a big difference tomorrow. Track your spending, build better habits and feel more in control.</p><div className="auth-points"><span><ShieldCheck size={17}/> Your data stays private</span><span>✦ Simple, thoughtful money tracking</span></div></div><div className="auth-footer">Spend wisely. Live freely.</div></div>
    <div className="auth-right"><div className="auth-form-wrap"><span className="eyebrow">{isRegister?'GET STARTED':'WELCOME BACK'}</span><h2>{isRegister?'Create your account':'Sign in to SpendWise'}</h2><p className="muted">{isRegister?'Start building a healthier relationship with money.':'Your financial overview is just a moment away.'}</p>
      <form onSubmit={submit} className="form-stack">{isRegister&&<label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" minLength="2" required/></label>}<label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} placeholder="At least 8 characters" minLength="8" required/></label>
      {error&&<div className="inline-error">{error}</div>}<button className="btn btn-primary auth-submit" disabled={loading}>{loading?'Please wait...':isRegister?'Create account':'Sign in'} <ArrowRight size={17}/></button></form>
      <p className="auth-switch">{isRegister?'Already have an account?':'New to SpendWise?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Sign in':'Create an account'}</Link></p>
    </div></div></div>;
}
