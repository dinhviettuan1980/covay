import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Shell from './components/Shell';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Dashboard from './pages/Dashboard';
import LearningPath from './pages/LearningPath';
import LessonDetail from './pages/LessonDetail';
import PlaySelect from './pages/PlaySelect';
import PlayBoard from './pages/PlayBoard';
import Progress from './pages/Progress';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Shell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/hoc" element={<LearningPath />} />
              <Route path="/bai/:key" element={<LessonDetail />} />
              <Route path="/choi" element={<PlaySelect />} />
              <Route path="/choi/:size" element={<PlayBoard />} />
              <Route path="/tien-do" element={<Progress />} />
            </Routes>
          </Shell>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
