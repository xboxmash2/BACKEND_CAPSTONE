import {Link,NavLink,useNavigate} from 'react-router-dom';
import {BookOpen,LayoutDashboard,LogOut,Bell,Compass,PlusCircle,Shield,UserCircle} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
export default function Layout({children}){
 const {user,logout}=useAuth();const nav=useNavigate();
 const links=[{to:'/dashboard',label:'Dashboard',icon:LayoutDashboard},{to:'/courses',label:'Explore courses',icon:Compass},{to:'/notifications',label:'Notifications',icon:Bell},{to:'/profile',label:'My profile',icon:UserCircle}];
 if(user?.role==='instructor')links.splice(2,0,{to:'/builder',label:'Course builder',icon:PlusCircle});
 if(user?.role==='admin')links.splice(2,0,{to:'/admin',label:'Administration',icon:Shield});
 return <div className="app-shell"><aside className="sidebar"><Link to="/" className="brand"><span className="brand-mark"><BookOpen size={21}/></span><span>Edu<span>Nexus</span></span></Link><div className="side-label">WORKSPACE</div><nav>{links.map(x=><NavLink key={x.to} to={x.to} className={({isActive})=>isActive?'nav-link active':'nav-link'}><x.icon size={18}/>{x.label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="mini-user"><div className="avatar">{user?.name?.[0]?.toUpperCase()||'U'}</div><div><b>{user?.name}</b><small>{user?.role}</small></div></div><button className="logout" onClick={()=>{logout();nav('/')}}><LogOut size={17}/> Sign out</button></div></aside><main className="main-area"><header className="topbar"><div><span className="muted">LEARNING SPACE</span><strong>Welcome back, {user?.name?.split(' ')[0]||'Learner'}</strong></div><div className="top-actions"><Link to="/notifications" className="icon-button"><Bell size={19}/></Link><div className="avatar small">{user?.name?.[0]?.toUpperCase()}</div></div></header><div className="page-content">{children}</div></main></div>
}
