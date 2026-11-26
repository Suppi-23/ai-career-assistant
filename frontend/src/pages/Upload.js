import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Upload() {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [role, setRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [company, setCompany] = useState('');
  const [customCompany, setCustomCompany] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (file) => {
    if (file && file.type === 'application/pdf') {
      setResume(file);
      setError('');
    } else {
      setError('❌ Only PDF files are allowed!');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const handleSubmit = async () => {
    if (!resume) { setError('❌ Please upload your resume!'); return; }
    if (!jobDescription) { setError('❌ Please paste the job description!'); return; }
    if (!role) { setError('❌ Please select your target role!'); return; }
    if (role === 'others' && !customRole) {
      setError('❌ Please type your desired role!'); return;
    }
    if (company === 'others' && !customCompany) {
      setError('❌ Please type your desired company!'); return;
    }

    setLoading(true);
    setError('');

    try {
      const finalRole = role === 'others' ? customRole : role;
      const finalCompany = company === 'others' ? customCompany : company;

      const formData = new FormData();
      formData.append('resume', resume);
      formData.append('job_description', jobDescription);
      formData.append('role', finalRole);
      formData.append('company', finalCompany);

      const response = await fetch(`${process.env.REACT_APP_API_URL}/analyze-and-quiz`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Backend error — please try again');

      const data = await response.json();

      localStorage.setItem('pendingAnalysis', JSON.stringify(data.analysis));
      localStorage.setItem('quizQuestions', JSON.stringify(data.questions));
      localStorage.setItem('pendingRole', finalRole);
      localStorage.setItem('pendingCompany', finalCompany);

      navigate('/quiz');

    } catch (err) {
      setError('❌ Something went wrong: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1
          onClick={() => navigate('/')}
          className="text-2xl font-bold text-cyan-400 cursor-pointer">
          AI Career Assistant
        </h1>
        <span className="text-sm text-gray-400">Step 1 of 3 — Upload</span>
      </nav>

      <div className="max-w-3xl mx-auto mt-16 px-4">

        <h2 className="text-4xl font-extrabold text-center mb-2">
          Upload Your <span className="text-cyan-400">Resume</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">
          We'll analyze it and give you AI-powered career insights
        </p>

        {/* Drag & Drop Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
          className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer
            transition-all duration-200
            ${dragOver
              ? 'border-cyan-400 bg-cyan-400/10'
              : resume
              ? 'border-green-400 bg-green-400/10'
              : 'border-gray-700 hover:border-cyan-500 bg-gray-900'
            }`}>

          <input
            id="fileInput"
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files[0])}
          />

          {resume ? (
            <div>
              <div className="text-5xl mb-4">✅</div>
              <p className="text-green-400 font-bold text-lg">{resume.name}</p>
              <p className="text-gray-500 text-sm mt-2">Click to change file</p>
            </div>
          ) : (
            <div>
              <div className="text-5xl mb-4">📄</div>
              <p className="text-gray-300 font-bold text-lg">
                Drag & drop your resume here
              </p>
              <p className="text-gray-500 text-sm mt-2">
                or click to browse · PDF only
              </p>
            </div>
          )}
        </div>

        {/* Role Selector */}
        <div className="mt-8">
          <label className="text-gray-300 font-semibold block mb-2">
           Target Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl
              px-4 py-3 text-white focus:outline-none focus:border-cyan-500">
            <option value="">Select your target role...</option>
            <option>Software Developer</option>
            <option>Data Analyst</option>
            <option>Full Stack Developer</option>
            <option>Backend Developer</option>
            <option>Frontend Developer</option>
            <option>DevOps Engineer</option>
            <option>Machine Learning Engineer</option>
            <option>Product Manager</option>
            <option value="others">Others</option>
          </select>

          {role === 'others' && (
            <input
              type="text"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              placeholder="Type your desired role... (eg. Cloud Engineer)"
              className="w-full mt-3 bg-gray-900 border border-cyan-600 rounded-xl
                px-4 py-3 text-white placeholder-gray-500
                focus:outline-none focus:border-cyan-400"
            />
          )}
        </div>

        {/* Company Selector */}
        <div className="mt-6">
          <label className="text-gray-300 font-semibold block mb-2">
            Target Company <span className="text-gray-500">(optional)</span>
          </label>
          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl
              px-4 py-3 text-white focus:outline-none focus:border-cyan-500">
            <option value="">Select target company...</option>
            <option>Flipkart</option>
            <option>Swiggy</option>
            <option>Zomato</option>
            <option>Razorpay</option>
            <option>CRED</option>
            <option>PhonePe</option>
            <option>Zepto</option>
            <option>Amazon India</option>
            <option>TCS</option>
            <option>Infosys</option>
            <option>Wipro</option>
            <option>Accenture</option>
            <option value="others">Others</option>
          </select>

          {company === 'others' && (
            <input
              type="text"
              value={customCompany}
              onChange={(e) => setCustomCompany(e.target.value)}
              placeholder="Type your desired company... (eg. Meesho, Zepto)"
              className="w-full mt-3 bg-gray-900 border border-cyan-600 rounded-xl
                px-4 py-3 text-white placeholder-gray-500
                focus:outline-none focus:border-cyan-400"
            />
          )} 
        </div>

        {/* Job Description */}
        <div className="mt-6">
          <label className="text-gray-300 font-semibold block mb-2">
             Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={6}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl
              px-4 py-3 text-white placeholder-gray-600
              focus:outline-none focus:border-cyan-500 resize-none"
          />
        </div>
   
        {error && (
          <p className="mt-4 text-red-400 font-semibold text-center">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full mt-8 mb-16 py-4 font-bold rounded-xl text-lg
            transition-all duration-200
            ${loading
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'bg-cyan-500 hover:bg-cyan-400 text-black cursor-pointer'
            }`}>
          {loading ? '⏳ Analyzing your resume...' : '⚡ Analyze My Resume'}
        </button>

      </div>
    </div>
  );
}

export default Upload;