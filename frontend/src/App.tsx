
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Applicants from './pages/Applicants';
import Applications from './pages/Applications';
import Admissions from './pages/Admissions';
import MeritLists from './pages/MeritLists';
import Allotment from './pages/Allotment';
import Documents from './pages/Documents';
import Reports from './pages/Reports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applicants" element={<Applicants />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/merit-lists" element={<MeritLists />} />
        <Route path="/allotment" element={<Allotment />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
