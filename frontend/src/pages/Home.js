import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          AI Career Assistant
        </h1>
        <span className="text-sm text-gray-400">
          Built for the Indian Job Market 🇮🇳
        </span>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-24 px-4">
        <h2 className="text-5xl font-extrabold leading-tight">
          Land Your Dream Job <br />
          <span className="text-cyan-400">With AI-Powered Insights</span>
        </h2>
        <p className="mt-6 text-gray-400 text-lg max-w-xl">
          Upload your resume, paste a job description, and get your
          ATS score, skill gaps, roadmap, and mock interview questions
          — all in seconds.
        </p>

        {/* CTA Buttons */}
<div className="flex flex-wrap gap-4 mt-10 justify-center">
  <button
    onClick={() => navigate('/upload')}
    className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400
    text-black font-bold rounded-xl text-lg transition-all duration-200">
    Analyze My Resume
  </button>

  <button
    onClick={() => navigate('/resume-builder')}
    className="px-8 py-4 bg-gray-800 hover:bg-gray-700
    text-white font-bold rounded-xl text-lg
    border border-gray-600 transition-all duration-200">
     Build ATS Resume
  </button>

  <button
    onClick={() => navigate('/cold-email')}
    className="px-8 py-4 bg-gray-800 hover:bg-gray-700
    text-white font-bold rounded-xl text-lg
    border border-gray-600 transition-all duration-200">
    Cold Email Generator
  </button>
</div>
</div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-16 mt-24">

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">ATS Score</h3>
          <p className="text-gray-400 mt-2">Know exactly how well your resume matches the job description.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Skill Gap Intelligence</h3>
          <p className="text-gray-400 mt-2">Find out which skills you're missing and how critical they are.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Mock Interviews</h3>
          <p className="text-gray-400 mt-2">Get 10 likely interview questions based on your resume.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Hiring Pipeline Simulation</h3>
          <p className="text-gray-400 mt-2">See exactly which round your resume gets rejected and why.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Resume Rewriter</h3>
          <p className="text-gray-400 mt-2">Weak bullet points rewritten into strong action-verb format.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Confidence Score</h3>
          <p className="text-gray-400 mt-2">Know exactly how confident you should feel before applying.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Skill Path Mapping</h3>
          <p className="text-gray-400 mt-2">Step-by-step learning roadmap to land your target role.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3"></div>
          <h3 className="text-xl font-bold text-cyan-400">Recruiter Mode</h3>
          <p className="text-gray-400 mt-2">See your resume through a recruiter's eyes.</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="text-3xl mb-3">🤖</div>
          <h3 className="text-xl font-bold text-cyan-400">AI Career Chatbot</h3>
          <p className="text-gray-400 mt-2">Ask anything about your resume and career path.</p>
        </div>

      </div>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-24 pb-8">
        Built by Suprith · AI Career Assistant 
      </footer>

    </div>
  );
}

export default Home;