import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Analytics from './pages/Analytics';

function Protected({children}) { const {token}=useAuth(); return token?children:<Navigate to="/login" replace/>; }
function Guest({children}) { const {token}=useAuth(); return token?<Navigate to="/" replace/>:children; }

function AppRoutes(){
 return <Routes>
  <Route path="/login" element={<Guest><AuthPage mode="login"/></Guest>}/>
  <Route path="/register" element={<Guest><AuthPage mode="register"/></Guest>}/>
  <Route path="/" element={<Protected><Layout/></Protected>}>
   <Route index element={<Dashboard/>}/>
   <Route path="transactions" element={<Transactions/>}/>
   <Route path="budgets" element={<Budgets/>}/>
   <Route path="analytics" element={<Analytics/>}/>
  </Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>}
