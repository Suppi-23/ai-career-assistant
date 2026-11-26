import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [showCorrect, setShowCorrect] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [dontKnow, setDontKnow] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const quizData = localStorage.getItem('quizQuestions');
    if (!quizData) {
      navigate('/upload');
      return;
    }
    setQuestions(JSON.parse(quizData));
    setLoading(false);
  }, [navigate]);

  const handleDontKnow = () => {
    setDontKnow(true);
    setCorrectAnswer(questions[currentQ].answer);
    setShowCorrect(true);
  };

  const handleNext = () => {
    const answer = dontKnow ? "I don't know" : currentAnswer.trim();

    const updatedAnswers = [
      ...answers,
      {
        question: questions[currentQ].question,
        skill: questions[currentQ].skill,
        userAnswer: answer,
        correctAnswer: questions[currentQ].answer,
        skipped: dontKnow
      }
    ];

    setAnswers(updatedAnswers);
    setCurrentAnswer('');
    setShowCorrect(false);
    setDontKnow(false);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      submitQuiz(updatedAnswers);
    }
  };

  const submitQuiz = async (finalAnswers) => {
    setEvaluating(true);

    try {
      const analysisRaw = localStorage.getItem('pendingAnalysis');
      const analysis = JSON.parse(analysisRaw);

      const response = await fetch(`${process.env.REACT_APP_API_URL}/evaluate-quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: finalAnswers,
          analysis: analysis
        })
      });

      const data = await response.json();

      // Save final result and quiz score
      localStorage.setItem('analysisResult', JSON.stringify(data.updated_analysis));
      localStorage.setItem('quizScore', JSON.stringify(data.quiz_score));
      localStorage.setItem('quizFeedback', JSON.stringify(data.feedback));
      localStorage.setItem('targetRole', localStorage.getItem('pendingRole'));
      localStorage.setItem('targetCompany', localStorage.getItem('pendingCompany'));

      navigate('/results');

    } catch (err) {
      setError('❌ Something went wrong: ' + err.message);
      setEvaluating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center
      justify-center text-xl">
      Loading your quiz...
    </div>
  );

  if (evaluating) return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col
      items-center justify-center gap-4">
      <div className="text-6xl animate-pulse">🧠</div>
      <h2 className="text-2xl font-bold text-cyan-400">Evaluating your answers...</h2>
      <p className="text-gray-400">Calculating your real ATS score</p>
    </div>
  );

  const progress = ((currentQ) / questions.length) * 100;
  const q = questions[currentQ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-cyan-400">AI Career Assistant</h1>
        <span className="text-sm text-gray-400">
          Skill Assessment — Question {currentQ + 1} of {questions.length}
        </span>
      </nav>

      <div className="max-w-2xl mx-auto mt-16 px-4">

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>{currentQ}/{questions.length} completed</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Skill badges */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {[...new Set(questions.map(q => q.skill))].map((skill, i) => (
              <span key={i}
                className="px-3 py-1 bg-gray-800 border border-gray-700
                  rounded-full text-xs text-gray-400">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 mb-6">

          {/* Skill Tag */}
          <span className="inline-block bg-cyan-500/10 text-cyan-400 border
            border-cyan-500/20 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            {q.skill}
          </span>

          {/* Question */}
          <h2 className="text-xl font-bold text-white mb-6 leading-relaxed">
            Q{currentQ + 1}. {q.question}
          </h2>

          {/* Answer Input */}
          {!showCorrect ? (
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl
                px-4 py-3 text-white placeholder-gray-500
                focus:outline-none focus:border-cyan-500 resize-none"
            />
          ) : (
            <div className="space-y-4">
              {/* User's answer */}
              {!dontKnow && currentAnswer && (
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <p className="text-xs text-gray-500 mb-1">Your answer:</p>
                  <p className="text-gray-300 text-sm">{currentAnswer}</p>
                </div>
              )}

              {/* Correct Answer */}
              <div className="bg-green-400/10 rounded-xl p-4 border border-green-400/30">
                <p className="text-xs text-green-400 font-semibold mb-1">
                  ✅ Model Answer:
                </p>
                <p className="text-gray-200 text-sm leading-relaxed">
                  {correctAnswer}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-center mb-4">{error}</p>
        )}

        {/* Buttons */}
        <div className="flex gap-4 mb-16">
          {!showCorrect ? (
            <>
              <button
                onClick={handleDontKnow}
                className="flex-1 py-3 bg-gray-800 hover:bg-gray-700
                  text-gray-300 font-semibold rounded-xl border border-gray-700
                  transition-all duration-200">
                🤷 I Don't Know
              </button>
              <button
                onClick={() => {
                  if (!currentAnswer.trim()) {
                    setError('❌ Please type an answer or click "I Don\'t Know"');
                    return;
                  }
                  setError('');
                  handleNext();
                }}
                className="flex-2 flex-1 py-3 bg-cyan-500 hover:bg-cyan-400
                  text-black font-bold rounded-xl transition-all duration-200">
                {currentQ + 1 === questions.length ? '🎯 Submit Quiz' : 'Next →'}
              </button>
            </>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-400
                text-black font-bold rounded-xl transition-all duration-200">
              {currentQ + 1 === questions.length ? '🎯 See My Results' : 'Next Question →'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default Quiz;