import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ColdEmail() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  const [form, setForm] = useState({
    yourName: '',
    yourRole: '',
    yourSkills: '',
    yourCollege: '',
    yourProject: '',
    hrName: '',
    companyName: '',
    companyDomain: '',
    tone: 'formal',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = async () => {
    if (!form.yourName) { setError('❌ Please enter your name!'); return; }
    if (!form.companyName) { setError('❌ Please enter the company name!'); return; }
    if (!form.yourRole) { setError('❌ Please enter the role you are applying for!'); return; }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/generate-cold-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error('Backend error — please try again');

      const data = await response.json();
      setGenerated(data);

    } catch (err) {
      setError('❌ Something went wrong: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1
          onClick={() => navigate('/')}
          className="text-2xl font-bold text-cyan-400 cursor-pointer">
          AI Career Assistant
        </h1>
        <span className="text-sm text-gray-400">✉️ Cold Email Generator</span>
      </nav>

      <div className="max-w-3xl mx-auto mt-16 px-4 pb-16">

        <h2 className="text-4xl font-extrabold text-center mb-2">
          Cold <span className="text-cyan-400">Email Generator</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">
          AI writes personalized cold emails, follow-ups and LinkedIn DMs for you
        </p>

        {!generated ? (
          <div className="space-y-6">

            {/* Your Details */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                👤 Your Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Your Full Name *</label>
                  <input
                    name="yourName"
                    value={form.yourName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Role Applying For *</label>
                  <input
                    name="yourRole"
                    value={form.yourRole}
                    onChange={handleChange}
                    placeholder="XYZ"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Your College</label>
                  <input
                    name="yourCollege"
                    value={form.yourCollege}
                    onChange={handleChange}
                    placeholder="XYZ"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Your Top Skills</label>
                  <input
                    name="yourSkills"
                    value={form.yourSkills}
                    onChange={handleChange}
                    placeholder="Skills"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-gray-400 text-sm mb-1 block">
                  Your Best Project <span className="text-gray-600">(1 line)</span>
                </label>
                <input
                  name="yourProject"
                  value={form.yourProject}
                  onChange={handleChange}
                  placeholder="project name and 1-line description"
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl
                    px-4 py-3 text-white placeholder-gray-600
                    focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Company Details */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                 Company Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Company Name *</label>
                  <input
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Swiggy"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">
                    HR / Manager Name <span className="text-gray-600">(optional)</span>
                  </label>
                  <input
                    name="hrName"
                    value={form.hrName}
                    onChange={handleChange}
                    placeholder="Priya Sharma"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-gray-400 text-sm mb-1 block">
                  What does this company do? <span className="text-gray-600">(optional — helps AI personalize)</span>
                </label>
                <input
                  name="companyDomain"
                  value={form.companyDomain}
                  onChange={handleChange}
                  placeholder="Food delivery and quick commerce platform"
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl
                    px-4 py-3 text-white placeholder-gray-600
                    focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Tone Selector */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                 Email Tone
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'formal', label: 'Formal', desc: 'Professional & structured' },
                  { value: 'friendly', label: 'Friendly', desc: 'Warm & approachable' },
                  { value: 'confident', label: 'Confident', desc: 'Bold & direct' },
                ].map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setForm({ ...form, tone: t.value })}
                    className={`p-4 rounded-xl border text-left transition-all
                      ${form.tone === t.value
                        ? 'border-cyan-500 bg-cyan-500/10'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-500'
                      }`}>
                    <p className="font-semibold text-sm">{t.label}</p>
                    <p className="text-gray-500 text-xs mt-1">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-red-400 font-semibold text-center">{error}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-4 font-bold rounded-xl text-lg
                transition-all duration-200
                ${loading
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-black'
                }`}>
              {loading ? '⏳ Writing your emails...' : '✉️ Generate Cold Emails'}
            </button>

          </div>

        ) : (

          /* Generated Results */
          <div className="space-y-6">
            {/* Cold Email */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-cyan-400 font-bold text-lg"> Cold Email</h3>
                <button
                  onClick={() => handleCopy(
                    `Subject: ${generated.subject}\n\n${generated.cold_email}`,
                    'cold' 
                  )}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all
                    ${copied === 'cold'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}>
                  {copied === 'cold' ? '✅ Copied!' : 'Copy'}
                </button>
              </div> 

              {/* Subject Line */}
              <div className="bg-gray-800 rounded-xl px-4 py-2 mb-3 border border-gray-700">
                <span className="text-xs text-gray-500 font-semibold">SUBJECT: </span>
                <span className="text-cyan-300 text-sm">{generated.subject}</span>
              </div>

              <pre className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap
                font-sans bg-gray-800 rounded-xl p-4 border border-gray-700">
                {generated.cold_email}
              </pre>
            </div>

            {/* Follow-up Email */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-cyan-400 font-bold text-lg"> Follow-up Email</h3>
                <button
                  onClick={() => handleCopy(
                    `Subject: ${generated.followup_subject}\n\n${generated.followup_email}`,
                    'followup'
                  )}      
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all
                    ${copied === 'followup'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}>
                  {copied === 'followup' ? '✅ Copied!' : 'Copy'}
                </button>
              </div>
              <p className="text-gray-500 text-xs mb-3">
                 Send this if no reply after 5 days
              </p>

              <div className="bg-gray-800 rounded-xl px-4 py-2 mb-3 border border-gray-700">
                <span className="text-xs text-gray-500 font-semibold">SUBJECT: </span>
                <span className="text-cyan-300 text-sm">{generated.followup_subject}</span>
              </div>

              <pre className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap
                font-sans bg-gray-800 rounded-xl p-4 border border-gray-700">
                {generated.followup_email}
              </pre>
            </div>

            {/* LinkedIn DM */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-cyan-400 font-bold text-lg">LinkedIn DM</h3>
                <button
                  onClick={() => handleCopy(generated.linkedin_dm, 'linkedin')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all
                    ${copied === 'linkedin'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}>
                  {copied === 'linkedin' ? '✅ Copied!' : 'Copy'}
                </button>
              </div>
              <p className="text-gray-500 text-xs mb-3">
                 Send as a LinkedIn connection request note
              </p>
              <pre className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap
                font-sans bg-gray-800 rounded-xl p-4 border border-gray-700">
                {generated.linkedin_dm}
              </pre>
            </div>

            {/* Pro Tips */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-yellow-800/40">
              <h3 className="text-yellow-400 font-bold text-lg mb-3">
                💡 Pro Tips for Sending
              </h3>
              <ul className="space-y-2">
                {generated.pro_tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-yellow-400 mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setGenerated(null)}
                className="flex-1 py-4 bg-gray-800 hover:bg-gray-700
                  text-white font-bold rounded-xl transition-all">
                 Edit & Regenerate
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 py-4 bg-cyan-500 hover:bg-cyan-400
                  text-black font-bold rounded-xl transition-all">
                 Back to Home
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}


export default ColdEmail;