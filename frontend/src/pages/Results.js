import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Chatbot from '../components/Chatbot';

function Results() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [quizScore, setQuizScore] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState([]);

  useEffect(() => {
    const result = localStorage.getItem('analysisResult');
    const savedRole = localStorage.getItem('targetRole');
    const savedCompany = localStorage.getItem('targetCompany');
    const savedQuizScore = localStorage.getItem('quizScore');
    const savedQuizFeedback = localStorage.getItem('quizFeedback');

    if (!result) {
      navigate('/upload');
      return;
    }

    setData(JSON.parse(result));
    setRole(savedRole || '');
    setCompany(savedCompany || '');
    if (savedQuizScore) setQuizScore(JSON.parse(savedQuizScore));
    if (savedQuizFeedback) setQuizFeedback(JSON.parse(savedQuizFeedback));
  }, [navigate]);

  if (!data) return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center
      justify-center text-2xl">
      Loading results...
    </div>
  );

  const getScoreColor = (score) => {
    if (score >= 75) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getPipelineColor = (status) =>
    status === 'pass' ? 'text-green-400' : 'text-red-400';

  const getPipelineBg = (status) =>
    status === 'pass' ? 'bg-green-400/10 border-green-400/30' : 'bg-red-400/10 border-red-400/30';

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1
          onClick={() => navigate('/')}
          className="text-2xl font-bold text-cyan-400 cursor-pointer">
          AI Career Assistant
        </h1>
        <button
          onClick={() => navigate('/upload')}
          className="text-sm text-gray-400 hover:text-white transition-all">
          ← Analyze Another Resume 
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold">
            Your <span className="text-cyan-400">Career Analysis</span>
          </h2>
          <p className="text-gray-400 mt-2">
            {role} {company && `→ ${company}`}
          </p>
        </div>

        {/* Quiz Score Banner */}
        {quizScore && (
          <div className="bg-gray-900 rounded-2xl p-5 border border-cyan-800 mb-8
            flex items-center justify-between">
            <div>
              <p className="text-cyan-400 font-bold text-lg">
                Skill Assessment Score
              </p>
              <p className="text-gray-400 text-sm mt-1">
                You answered {quizScore.correct} out of {quizScore.total} questions correctly
              </p>
              <p className="text-gray-500 text-xs mt-1">
                ATS score has been adjusted based on your performance
              </p>
            </div>
            <div className="text-right">
              <p className={`text-5xl font-extrabold ${getScoreColor((quizScore.correct / quizScore.total) * 100)}`}>
                {quizScore.correct}/{quizScore.total}
              </p>
              <p className="text-gray-500 text-xs mt-1">quiz score</p>
            </div>
          </div>
        )}

        {/* Score Cards Row */}
        <div className="grid grid-cols-2 gap-6 mb-8">

          {/* Confidence Score */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 text-center">
            <p className="text-gray-400 text-sm mb-2"> Confidence Score</p>
            <p className={`text-7xl font-extrabold ${getScoreColor(data.confidence_score)}`}>
              {data.confidence_score}
            </p>
            <p className="text-gray-500 text-sm mt-2">out of 100</p>
          </div>

          {/* ATS Score */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 text-center">
            <p className="text-gray-400 text-sm mb-2">ATS Score</p>
            <p className={`text-7xl font-extrabold ${getScoreColor(data.ats_score)}`}>
              {data.ats_score}
            </p>
            <p className="text-gray-500 text-sm mt-2">out of 100</p>
          </div>

        </div>

        {/* Recruiter Verdict */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-cyan-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-2">
            Recruiter Verdict
          </h3>
          <p className="text-gray-300">{data.recruiter_verdict}</p>
        </div>

        {/* Quiz Feedback Section */}
        {quizFeedback && quizFeedback.length > 0 && (
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
            <h3 className="text-cyan-400 font-bold text-lg mb-4">
              Skill Assessment Breakdown
            </h3>
            <div className="space-y-3">
              {quizFeedback.map((item, i) => (
                <div key={i} className={`rounded-xl p-4 border flex items-start gap-3
                  ${item.verdict === 'correct'
                    ? 'bg-green-400/5 border-green-400/20'
                    : item.verdict === 'partial'
                    ? 'bg-yellow-400/5 border-yellow-400/20'
                    : 'bg-red-400/5 border-red-400/20'
                  }`}>
                  <span className="text-lg flex-shrink-0">
                    {item.verdict === 'correct' ? '✅' : item.verdict === 'partial' ? '⚠️' : '❌'}
                  </span>
                  <div>
                    <p className={`text-xs mt-1
                   ${item.verdict === 'correct'
                     ? 'text-green-400'
                     : item.verdict === 'partial'
                    ? 'text-yellow-400'
                    : 'text-red-400'
                  }`}>
                  {item.feedback}
                  </p>

                  {/* Show correct answer always */}
                   {item.correctAnswer && (
                 <div className="mt-2 bg-gray-900 rounded-lg px-3 py-2 border border-gray-700">
                  <p className="text-xs text-cyan-400 font-semibold mb-1">
                  Correct Answer:
                 </p>
                <p className="text-xs text-gray-300 leading-relaxed">
               {item.correctAnswer}
              </p>
              </div>
                 )}
                  </div>
                  <span className={`ml-auto text-xs font-bold px-2 py-1 rounded-full flex-shrink-0
                    ${item.verdict === 'correct'
                      ? 'bg-green-400/20 text-green-400'
                      : item.verdict === 'partial'
                      ? 'bg-yellow-400/20 text-yellow-400'
                      : 'bg-red-400/20 text-red-400'
                    }`}>
                    {item.verdict}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Row */}
        <div className="grid grid-cols-2 gap-6 mb-8">

          {/* Matched Skills */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-green-400 font-bold text-lg mb-4">
              ✅ Matched Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.matched_skills.map((skill, i) => (
                <span key={i} className="bg-green-400/10 text-green-400
                  px-3 py-1 rounded-full text-sm border border-green-400/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-red-400 font-bold text-lg mb-4">
              ❌ Missing Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.missing_skills.map((skill, i) => (
                <span key={i} className="bg-red-400/10 text-red-400
                  px-3 py-1 rounded-full text-sm border border-red-400/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Hiring Pipeline */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-6">
             Hiring Pipeline Simulation
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: 'Screening',
                status: data.pipeline_simulation.screening,
                reason: data.pipeline_simulation.screening_reason
              },
              {
                label: 'HR Round',
                status: data.pipeline_simulation.hr_round,
                reason: data.pipeline_simulation.hr_reason
              },
              {
                label: 'Technical Round',
                status: data.pipeline_simulation.technical_round,
                reason: data.pipeline_simulation.technical_reason
              },
            ].map((stage, i) => (
              <div key={i} className={`rounded-xl p-4 text-center border ${getPipelineBg(stage.status)}`}>
                <p className="text-gray-400 text-sm mb-1">{stage.label}</p>
                <p className={`text-2xl font-extrabold uppercase ${getPipelineColor(stage.status)}`}>
                  {stage.status}
                </p>
                <p className="text-gray-500 text-xs mt-2">{stage.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Resume Mistakes */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h3 className="text-yellow-400 font-bold text-lg mb-4">
            Resume Mistakes Found
          </h3>
          <ul className="space-y-2">
            {data.mistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300">
                <span className="text-yellow-400 mt-1">•</span>
                {mistake}
              </li>
            ))}
          </ul>
        </div>

        {/* Resume Rewrite */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-4">
            AI-Rewritten Resume Summary
          </h3>
          <p className="text-gray-300 leading-relaxed">{data.resume_rewrite}</p>
        </div>

        {/* Skill Path */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-4">
            Your Skill Learning Path
          </h3>
          <div className="space-y-3">
            {data.skill_path.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="bg-cyan-500 text-black font-bold rounded-full
                  w-7 h-7 flex items-center justify-center text-sm flex-shrink-0">
                  {i + 1}
                </span>
                <p className="text-gray-300">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interview Questions */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-4">
            Interview Questions
          </h3>
          <div className="space-y-3">
            {data.interview_questions.map((q, i) => (
              <div key={i} className="flex items-start gap-4 bg-gray-800
                rounded-xl p-4">
                <span className="text-cyan-400 font-bold flex-shrink-0">
                  Q{i + 1}.
                </span>
                <p className="text-gray-300">{q}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Company Specific Questions */}
        {data.company_questions && data.company_questions.length > 0 && (
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
            <h3 className="text-cyan-400 font-bold text-lg mb-4">
              {company || 'Company'} Specific Questions
            </h3>
            <div className="space-y-3">
              {data.company_questions.map((q, i) => (
                <div key={i} className="flex items-start gap-4 bg-gray-800
                  rounded-xl p-4">
                  <span className="text-cyan-400 font-bold flex-shrink-0">
                    Q{i + 1}.
                  </span>
                  <p className="text-gray-300">{q}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Impact Simulator */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-cyan-800 mb-8">
          <h3 className="text-cyan-400 font-bold text-lg mb-2">
            Resume Impact Simulator
          </h3>
          <p className="text-gray-300">{data.impact_simulator}</p>
        </div>

        {/* Analyze Again Button */}
        <div className="text-center mb-12">
          <button
            onClick={() => navigate('/upload')}
            className="px-10 py-4 bg-cyan-500 hover:bg-cyan-400 text-black
              font-bold rounded-xl text-lg transition-all duration-200">
            🔄 Analyze Another Resume
          </button>
        </div>

      </div>

      {/* AI Chatbot */}
      <Chatbot
        analysisData={data}
        role={role}
        company={company}
      />

    </div>
  );
}

export default Results;