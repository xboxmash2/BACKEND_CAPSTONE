import {useEffect,useState} from 'react';
import api from '../api';
import CourseCard from '../components/CourseCard';
import {Search,SlidersHorizontal} from 'lucide-react';
export default function Catalogue(){const [courses,setCourses]=useState([]),[search,setSearch]=useState(''),[category,setCategory]=useState('');const [error,setError]=useState('');
 useEffect(()=>{const t=setTimeout(()=>api.get('/courses',{params:{search,category}}).then(r=>setCourses(r.data.courses)).catch(e=>setError(e.response?.data?.message||'Could not load courses')),250);return()=>clearTimeout(t)},[search,category]);
 return <><div className="page-heading"><div><span className="eyebrow">KNOWLEDGE, ON YOUR TERMS</span><h1>Explore courses</h1><p>Find your next skill, subject or source of inspiration.</p></div></div><div className="catalog-tools"><div className="search-box"><Search size={18}/><input placeholder="Search courses…" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="select-box"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{['Development','Design','Business','Data Science','Marketing','Personal Growth'].map(x=><option key={x}>{x}</option>)}</select></div></div>{error&&<div className="alert">{error}</div>}<div className="course-grid">{courses.map(c=><CourseCard key={c._id} course={c}/>)}</div>{!courses.length&&!error&&<div className="empty-state">No courses found. Try another search.</div>}</>
}
