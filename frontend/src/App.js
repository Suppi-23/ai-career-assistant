import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Results from './pages/Results';
import ResumeBuilder from './pages/ResumeBuilder';
import Quiz from './pages/Quiz';
import ColdEmail from './pages/ColdEmail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/cold-email" element={<ColdEmail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;