import {Routes,Route} from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Catalogue from './pages/Catalogue';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import Builder from './pages/Builder';
import ManageCourse from './pages/ManageCourse';
import Assignments from './pages/Assignments';
import Quizzes from './pages/Quizzes';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
function ProtectedLayout({children,roles}){return <ProtectedRoute roles={roles}><Layout>{children}</Layout></ProtectedRoute>}
export default function App(){return <Routes>
 <Route path="/" element={<Landing/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/>
 <Route path="/courses" element={<Layout><Catalogue/></Layout>}/><Route path="/courses/:id" element={<Layout><CourseDetail/></Layout>}/>
 <Route path="/dashboard" element={<ProtectedLayout><Dashboard/></ProtectedLayout>}/>
 <Route path="/builder" element={<ProtectedLayout roles={['instructor','admin']}><Builder/></ProtectedLayout>}/>
 <Route path="/builder/:id" element={<ProtectedLayout roles={['instructor','admin']}><ManageCourse/></ProtectedLayout>}/>
 <Route path="/courses/:id/assignments" element={<ProtectedLayout><Assignments/></ProtectedLayout>}/>
 <Route path="/courses/:id/quizzes" element={<ProtectedLayout><Quizzes/></ProtectedLayout>}/>
 <Route path="/notifications" element={<ProtectedLayout><Notifications/></ProtectedLayout>}/>
 <Route path="/profile" element={<ProtectedLayout><Profile/></ProtectedLayout>}/>
 <Route path="/admin" element={<ProtectedLayout roles={['admin']}><Admin/></ProtectedLayout>}/>
 <Route path="*" element={<Landing/>}/>
 </Routes>}
