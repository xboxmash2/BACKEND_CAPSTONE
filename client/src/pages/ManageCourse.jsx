import {useEffect,useState} from 'react';
import {useParams,Link} from 'react-router-dom';
import api from '../api';
export default function ManageCourse(){const {id}=useParams();const [title,setTitle]=useState('');const [section,setSection]=useState('');const [lesson,setLesson]=useState({title:'',type:'video',resourceUrl:'',content:''});
 const [assignment,setAssignment]=useState({title:'',instructions:'',dueDate:'',marks:100});
 const [quiz,setQuiz]=useState({title:'',prompt:'',options:['','','',''],correctIndex:0});const [sections,setSections]=useState([]);const [msg,setMsg]=useState('');
 async function load(){try{const r=await api.get(`/courses/${id}`);setTitle(r.data.course.title);setSections(r.data.sections)}catch(e){setMsg(e.response?.data?.message||'Could not load course')}}
 useEffect(()=>{load()},[id]);
 async function addSection(e){e.preventDefault();try{await api.post(`/courses/${id}/sections`,{title:section,order:sections.length});setSection('');await load();setMsg('Section added')}catch(e){setMsg(e.response?.data?.message||'Could not add section')}}
 async function addLesson(e,sectionId){e.preventDefault();try{await api.post(`/courses/sections/${sectionId}/lessons`,lesson);setLesson({title:'',type:'video',resourceUrl:'',content:''});await load();setMsg('Lesson added')}catch(e){setMsg(e.response?.data?.message||'Could not add lesson')}}
 async function publish(status){try{await api.post(`/courses/${id}/publish`,{status});setMsg(`Course ${status}`)}catch(e){setMsg(e.response?.data?.message||'Could not update status')}}
 return <><div className="page-heading"><div><span className="eyebrow">INSTRUCTOR STUDIO</span><h1>{title||'Manage course'}</h1><p>Build your curriculum and publish when ready.</p></div><div className="button-row"><button className="btn btn-ghost" onClick={()=>publish('unpublished')}>Unpublish</button><button className="btn btn-primary" onClick={()=>publish('published')}>Publish course</button></div></div>{msg&&<div className="inline-message">{msg}</div>}<form className="panel inline-form" onSubmit={addSection}><div><h3>Add a section</h3><p>Group related lessons into a module.</p></div><input value={section} onChange={e=>setSection(e.target.value)} placeholder="Section title" required/><button className="btn btn-primary">Add section</button></form>{sections.map(s=><div className="panel manage-section" key={s._id}><h3>{s.title}</h3>{s.lessons.map(l=><div className="simple-row" key={l._id}>{l.title}<span>{l.type}</span></div>)}<form className="lesson-form" onSubmit={e=>addLesson(e,s._id)}><h4>Add lesson</h4><input placeholder="Lesson title" value={lesson.title} onChange={e=>setLesson({...lesson,title:e.target.value})} required/><select value={lesson.type} onChange={e=>setLesson({...lesson,type:e.target.value})}><option value="video">Video</option><option value="pdf">PDF</option><option value="link">External link</option><option value="text">Text</option></select><input placeholder="Resource URL (optional)" value={lesson.resourceUrl} onChange={e=>setLesson({...lesson,resourceUrl:e.target.value})}/><textarea placeholder="Lesson notes/content (optional)" value={lesson.content} onChange={e=>setLesson({...lesson,content:e.target.value})}/><button className="btn btn-dark">Save lesson</button></form></div>)}{!sections.length&&<div className="empty-state">Add your first section to start building the curriculum.</div>}
 <div className="builder-extras">
  <form className="panel form-panel" onSubmit={async e=>{e.preventDefault();try{await api.post('/assignments',{courseId:id,...assignment,dueDate:assignment.dueDate||null});setAssignment({title:'',instructions:'',dueDate:'',marks:100});setMsg('Assignment published for enrolled students')}catch(err){setMsg(err.response?.data?.message||'Could not create assignment')}}}>
   <h3>Create assignment</h3><label>Title<input value={assignment.title} onChange={e=>setAssignment({...assignment,title:e.target.value})} required/></label>
   <label>Instructions<textarea rows="3" value={assignment.instructions} onChange={e=>setAssignment({...assignment,instructions:e.target.value})} required/></label>
   <div className="form-row"><label>Due date<input type="datetime-local" value={assignment.dueDate} onChange={e=>setAssignment({...assignment,dueDate:e.target.value})}/></label><label>Total marks<input type="number" min="1" value={assignment.marks} onChange={e=>setAssignment({...assignment,marks:Number(e.target.value)})}/></label></div>
   <button className="btn btn-primary">Publish assignment</button>
  </form>
  <form className="panel form-panel" onSubmit={async e=>{e.preventDefault();try{await api.post('/quizzes',{courseId:id,title:quiz.title,questions:[{prompt:quiz.prompt,options:quiz.options,correctIndex:Number(quiz.correctIndex),points:1}]});setQuiz({title:'',prompt:'',options:['','','',''],correctIndex:0});setMsg('Quiz published for enrolled students')}catch(err){setMsg(err.response?.data?.message||'Could not create quiz')}}}>
   <h3>Create MCQ quiz</h3><label>Quiz title<input value={quiz.title} onChange={e=>setQuiz({...quiz,title:e.target.value})} required/></label>
   <label>Question<input value={quiz.prompt} onChange={e=>setQuiz({...quiz,prompt:e.target.value})} required/></label>
   {quiz.options.map((o,i)=><label key={i}>Option {i+1}<input value={o} onChange={e=>setQuiz({...quiz,options:quiz.options.map((v,j)=>j===i?e.target.value:v)})} required/></label>)}
   <label>Correct answer<select value={quiz.correctIndex} onChange={e=>setQuiz({...quiz,correctIndex:Number(e.target.value)})}>{quiz.options.map((o,i)=><option value={i} key={i}>Option {i+1}</option>)}</select></label>
   <button className="btn btn-primary">Publish quiz</button>
  </form>
 </div>
 <Link to={`/courses/${id}`} className="text-action">Preview course →</Link></>
}
