import {useEffect,useState} from 'react';
import {useParams} from 'react-router-dom';
import api from '../api';
import {useAuth} from '../context/AuthContext';
export default function Assignments(){const {id}=useParams();const {user}=useAuth();const [items,setItems]=useState([]),[msg,setMsg]=useState(''),[submission,setSubmission]=useState({});
 useEffect(()=>{api.get(`/assignments/course/${id}`).then(r=>setItems(r.data.assignments)).catch(e=>setMsg(e.response?.data?.message||'Unable to load assignments'))},[id]);
 async function submit(a){try{await api.post(`/assignments/${a._id}/submit`,{content:submission[a._id]});setMsg('Submission saved successfully')}catch(e){setMsg(e.response?.data?.message||'Submission failed')}}
 return <><div className="page-heading"><div><span className="eyebrow">COURSE WORK</span><h1>Assignments</h1><p>Review instructions and submit your work.</p></div></div>{msg&&<div className="inline-message">{msg}</div>}{items.map(a=><div className="panel assignment-card" key={a._id}><div><span className="eyebrow">ASSIGNMENT · {a.marks} MARKS</span><h3>{a.title}</h3><p>{a.instructions}</p><small>Due: {a.dueDate?new Date(a.dueDate).toLocaleString():'No deadline set'}</small></div>{user.role==='student'&&<div className="submit-area"><textarea value={submission[a._id]||''} onChange={e=>setSubmission({...submission,[a._id]:e.target.value})} placeholder="Paste your work, file link or written response…"/><button className="btn btn-primary" onClick={()=>submit(a)}>Submit work</button></div>}</div>)}{!items.length&&<div className="empty-state">No assignments have been added yet.</div>}</>
}
