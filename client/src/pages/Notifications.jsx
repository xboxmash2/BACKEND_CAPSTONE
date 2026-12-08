import {useEffect,useState} from 'react';
import api from '../api';
export default function Notifications(){const [items,setItems]=useState([]),[msg,setMsg]=useState('');
 async function load(){try{const r=await api.get('/notifications');setItems(r.data.notifications)}catch(e){setMsg(e.response?.data?.message||'Unable to load notifications')}}
 useEffect(()=>{load()},[]);
 async function read(id){await api.put(`/notifications/${id}/read`);load()}
 return <><div className="page-heading"><div><span className="eyebrow">STAY IN THE LOOP</span><h1>Notifications</h1><p>Updates, reminders and feedback from your learning space.</p></div><button className="btn btn-ghost" onClick={async()=>{await api.put('/notifications/read-all');load()}}>Mark all read</button></div>{msg&&<div className="alert">{msg}</div>}<div className="notification-list">{items.map(n=><div className={`notification ${n.read?'':'unread'}`} key={n._id}><span className="notification-dot"/><div><p>{n.message}</p><small>{new Date(n.createdAt).toLocaleString()}</small></div>{!n.read&&<button className="text-action" onClick={()=>read(n._id)}>Mark read</button>}</div>)}{!items.length&&<div className="empty-state">You’re all caught up. New updates will appear here.</div>}</div></>
}
