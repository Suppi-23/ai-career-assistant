import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ResumeBuilder() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generatedResume, setGeneratedResume] = useState(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '', 
    role: '',
    customRole: '',
    company: '',
    customCompany: '',
    jobDescription: '',
    education: '',
    experience: '',
    projects: '',
    skills: '',
    certifications: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.fullName) { setError('❌ Please enter your name!'); return; }
    if (!formData.email) { setError('❌ Please enter your email!'); return; }
    if (!formData.role) { setError('❌ Please select your target role!'); return; }
    if (!formData.jobDescription) { setError('❌ Please paste the job description!'); return; }
    if (formData.role === 'others' && !formData.customRole) {
      setError('❌ Please type your desired role!'); return;
    }
    if (formData.company === 'others' && !formData.customCompany) {
      setError('❌ Please type your desired company!'); return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        role: formData.role === 'others' ? formData.customRole : formData.role,
        company: formData.company === 'others' ? formData.customCompany : formData.company,
      };

      const response = await fetch(`${process.env.REACT_APP_API_URL}/build-resume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Backend error — please try again');

      const data = await response.json();
      setGeneratedResume(data.resume);

    } catch (err) {
      setError('❌ Something went wrong: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedResume], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.fullName}_ATS_Resume.txt`;
    a.click();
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
        <span className="text-sm text-gray-400">📄 ATS Resume Builder</span>
      </nav>

      <div className="max-w-3xl mx-auto mt-16 px-4 pb-16">

        <h2 className="text-4xl font-extrabold text-center mb-2">
          Build Your <span className="text-cyan-400">ATS Resume</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">
          AI builds a job-specific resume optimized to pass ATS filters
        </p>

        {!generatedResume ? (
          <div className="space-y-6">

            {/* Personal Info */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                👤 Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Full Name *</label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Email *</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@gmail.com"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Phone</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">LinkedIn URL</label>
                  <input
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="linkedin.com/in/yourname"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl
                      px-4 py-3 text-white placeholder-gray-600
                      focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Target Job */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                🎯 Target Job
              </h3>

              {/* Role */}
              <label className="text-gray-400 text-sm mb-1 block">Target Role *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white focus:outline-none focus:border-cyan-500">
                <option value="">Select target role...</option>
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

              {formData.role === 'others' && (
                <input
                  name="customRole"
                  value={formData.customRole}
                  onChange={handleChange}
                  placeholder="Type your desired role..."
                  className="w-full mt-3 bg-gray-800 border border-cyan-600 rounded-xl
                    px-4 py-3 text-white placeholder-gray-500
                    focus:outline-none focus:border-cyan-400"
                />
              )}

              {/* Company */}
              <label className="text-gray-400 text-sm mb-1 block mt-4">
                Target Company <span className="text-gray-600">(optional)</span>
              </label>
              <select
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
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

              {formData.company === 'others' && (
                <input
                  name="customCompany"
                  value={formData.customCompany}
                  onChange={handleChange}
                  placeholder="Type your desired company..."
                  className="w-full mt-3 bg-gray-800 border border-cyan-600 rounded-xl
                    px-4 py-3 text-white placeholder-gray-500
                    focus:outline-none focus:border-cyan-400"
                />
              )}

              {/* Job Description */}
              <label className="text-gray-400 text-sm mb-1 block mt-4">
                Job Description *
              </label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                placeholder="Paste the job description here..."
                rows={5}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Education */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">🎓 Education</h3>
              <textarea
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="B.Tech in xyz, XYZ University, 2025, CGPA: x.x"
                rows={3}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Experience */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                  Work Experience / Internships
              </h3>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Intern at XYZ Company (June 2024 - Aug 2024)
                - Built responsive UI components using React
              - Improved page load time by 30%"
                rows={5}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Projects */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">🚀 Projects</h3>
              <textarea
                name="projects"
                value={formData.projects}
                onChange={handleChange}
                placeholder="Project Name - Tech stack and description"
                rows={5}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Skills */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4"> Skills</h3>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="List your skills here..."
                rows={3}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Certifications */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-cyan-400 font-bold text-lg mb-4">
                 Certifications <span className="text-gray-500 text-sm">(optional)</span>
              </h3>
              <textarea
                name="certifications"
                value={formData.certifications}
                onChange={handleChange}
                placeholder="Certification Name - Platform"
                rows={3}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl
                  px-4 py-3 text-white placeholder-gray-600
                  focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 font-semibold text-center">{error}</p>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-4 font-bold rounded-xl text-lg
                transition-all duration-200
                ${loading
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-black'
                }`}>
              {loading ? '⏳ Building your ATS Resume...' : '📄 Generate ATS Resume'}
            </button>

          </div>

        ) : (

          /* Generated Resume */
          <div>
            <div className="bg-gray-900 rounded-2xl p-8 border border-green-400/30 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-green-400 font-bold text-xl">
                  ✅ Your ATS Resume is Ready!
                </h3>
                <button
                  onClick={handleDownload}
                  className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400
                    text-black font-bold rounded-xl transition-all">
                  ⬇️ Download
                </button>
              </div>
              <pre className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed
                font-mono bg-gray-800 rounded-xl p-6 overflow-auto max-h-screen">
                {generatedResume}
              </pre>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setGeneratedResume(null)}
                className="flex-1 py-4 bg-gray-800 hover:bg-gray-700
                  text-white font-bold rounded-xl transition-all">
                 Edit & Regenerate
              </button>
              <button
                onClick={() => navigate('/upload')}
                className="flex-1 py-4 bg-cyan-500 hover:bg-cyan-400
                  text-black font-bold rounded-xl transition-all">
                Analyze This Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeBuilder;