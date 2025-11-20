import React, { useState } from 'react';
import { Upload, Image, Sparkles, Download, Plus, Trash2, User, Briefcase, GraduationCap, Code, Globe } from 'lucide-react';

export default function PortfolioGenerator() {
  const [step, setStep] = useState('form');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [generatedHtml, setGeneratedHtml] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    skills: [''],
    experience: [{ title: '', company: '', period: '', description: '' }],
    education: [{ degree: '', institution: '', year: '' }],
    languages: ['']
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addArrayItem = (field, defaultValue) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], defaultValue]
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const updateArrayItem = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const updateObjectArrayItem = (field, index, key, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => 
        i === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const generateWebsite = () => {
    if (!imagePreview || !formData.name) {
      alert("Iltimos, kamida rasm va ismingizni kiriting!");
      return;
    }

    const html = `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${formData.name} - Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #333;
      line-height: 1.6;
      min-height: 100vh;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 60px;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      margin-bottom: 40px;
      animation: fadeIn 1s ease-in;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .profile-img {
      width: 180px;
      height: 180px;
      border-radius: 50%;
      object-fit: cover;
      border: 6px solid #667eea;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      margin-bottom: 20px;
    }
    h1 {
      font-size: 3em;
      color: #667eea;
      margin-bottom: 10px;
    }
    .title {
      font-size: 1.5em;
      color: #764ba2;
      margin-bottom: 20px;
    }
    .contact {
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
      margin-top: 20px;
    }
    .contact span {
      background: #f0f0f0;
      padding: 10px 20px;
      border-radius: 25px;
      font-size: 0.9em;
    }
    .section {
      background: white;
      border-radius: 20px;
      padding: 40px;
      margin-bottom: 30px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      animation: slideUp 0.6s ease-out;
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    h2 {
      color: #667eea;
      font-size: 2em;
      margin-bottom: 20px;
      border-bottom: 3px solid #764ba2;
      padding-bottom: 10px;
    }
    .summary {
      font-size: 1.1em;
      color: #555;
      line-height: 1.8;
    }
    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
    }
    .skill {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 12px 24px;
      border-radius: 30px;
      font-weight: 500;
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
      transition: transform 0.3s;
    }
    .skill:hover {
      transform: translateY(-3px);
    }
    .experience-item, .education-item {
      margin-bottom: 30px;
      padding-left: 30px;
      border-left: 3px solid #667eea;
    }
    .experience-item h3, .education-item h3 {
      color: #764ba2;
      font-size: 1.3em;
      margin-bottom: 5px;
    }
    .company, .institution {
      color: #667eea;
      font-weight: 600;
      margin-bottom: 5px;
    }
    .period, .year {
      color: #999;
      font-size: 0.9em;
      margin-bottom: 10px;
    }
    .languages {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }
    .language {
      background: #f0f0f0;
      padding: 10px 20px;
      border-radius: 20px;
      font-weight: 500;
    }
    footer {
      text-align: center;
      color: white;
      padding: 20px;
      margin-top: 40px;
    }
    @media (max-width: 768px) {
      h1 { font-size: 2em; }
      .section { padding: 20px; }
      header { padding: 30px; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <img src="${imagePreview}" alt="${formData.name}" class="profile-img">
      <h1>${formData.name}</h1>
      ${formData.title ? `<p class="title">${formData.title}</p>` : ''}
      <div class="contact">
        ${formData.email ? `<span>📧 ${formData.email}</span>` : ''}
        ${formData.phone ? `<span>📱 ${formData.phone}</span>` : ''}
        ${formData.location ? `<span>📍 ${formData.location}</span>` : ''}
      </div>
    </header>

    ${formData.summary ? `
    <div class="section">
      <h2>Haqimda</h2>
      <p class="summary">${formData.summary}</p>
    </div>
    ` : ''}

    ${formData.skills.filter(s => s.trim()).length > 0 ? `
    <div class="section">
      <h2>Ko'nikmalar</h2>
      <div class="skills">
        ${formData.skills.filter(s => s.trim()).map(skill => `<span class="skill">${skill}</span>`).join('')}
      </div>
    </div>
    ` : ''}

    ${formData.experience.filter(e => e.title.trim()).length > 0 ? `
    <div class="section">
      <h2>Ish Tajribasi</h2>
      ${formData.experience.filter(e => e.title.trim()).map(exp => `
        <div class="experience-item">
          <h3>${exp.title}</h3>
          ${exp.company ? `<p class="company">${exp.company}</p>` : ''}
          ${exp.period ? `<p class="period">${exp.period}</p>` : ''}
          ${exp.description ? `<p>${exp.description}</p>` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}

    ${formData.education.filter(e => e.degree.trim()).length > 0 ? `
    <div class="section">
      <h2>Ta'lim</h2>
      ${formData.education.filter(e => e.degree.trim()).map(edu => `
        <div class="education-item">
          <h3>${edu.degree}</h3>
          ${edu.institution ? `<p class="institution">${edu.institution}</p>` : ''}
          ${edu.year ? `<p class="year">${edu.year}</p>` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}

    ${formData.languages.filter(l => l.trim()).length > 0 ? `
    <div class="section">
      <h2>Tillar</h2>
      <div class="languages">
        ${formData.languages.filter(l => l.trim()).map(lang => `<span class="language">${lang}</span>`).join('')}
      </div>
    </div>
    ` : ''}

    <footer>
      <p>© ${new Date().getFullYear()} ${formData.name}. Barcha huquqlar himoyalangan.</p>
    </footer>
  </div>
</body>
</html>`;

    setGeneratedHtml(html);
    setStep('preview');
  };

  const downloadHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.name.replace(/\s+/g, '_')}_portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (step === 'preview') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-600 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
              <Sparkles className="text-purple-600" size={32} />
              Sizning Portfolio Website tayyor!
            </h2>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={downloadHtml}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
              >
                <Download size={20} />
                HTML yuklab olish
              </button>
              <button
                onClick={() => {
                  setStep('form');
                  setGeneratedHtml('');
                }}
                className="flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
              >
                O'zgartirish
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <iframe
              srcDoc={generatedHtml}
              className="w-full"
              style={{ height: '800px' }}
              title="Portfolio Preview"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-600 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3 flex items-center justify-center gap-3">
              <Sparkles className="text-purple-600" size={40} />
              Portfolio Generator
            </h1>
            <p className="text-gray-600">
              Ma'lumotlaringizni kiriting va ajoyib portfolio yarating!
            </p>
          </div>

          <div className="space-y-6">
            {/* Rasm yuklash */}
            <div className="border-2 border-dashed border-purple-300 rounded-2xl p-6 hover:border-purple-500 transition">
              <label className="cursor-pointer block">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="text-center">
                  <Image className="mx-auto text-purple-600 mb-3" size={48} />
                  <p className="text-lg font-semibold text-gray-700 mb-1">
                    Profilingiz rasmini yuklang *
                  </p>
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="mt-4 w-32 h-32 object-cover rounded-full mx-auto border-4 border-purple-500"
                    />
                  )}
                </div>
              </label>
            </div>

            {/* Shaxsiy ma'lumotlar */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <User size={24} className="text-purple-600" />
                Shaxsiy Ma'lumotlar
              </h3>
              
              <input
                type="text"
                placeholder="Ism familiya *"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              
              <input
                type="text"
                placeholder="Kasb / Lavozim"
                value={formData.title}
                onChange={(e) => updateFormData('title', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Telefon"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              
              <input
                type="text"
                placeholder="Joylashuv (Shahar, Mamlakat)"
                value={formData.location}
                onChange={(e) => updateFormData('location', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              
              <textarea
                placeholder="O'zingiz haqingizda qisqacha ma'lumot"
                value={formData.summary}
                onChange={(e) => updateFormData('summary', e.target.value)}
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* Ko'nikmalar */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Code size={24} className="text-purple-600" />
                Ko'nikmalar
              </h3>
              {formData.skills.map((skill, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ko'nikma kiriting"
                    value={skill}
                    onChange={(e) => updateArrayItem('skills', index, e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  {formData.skills.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('skills', index)}
                      className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('skills', '')}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                <Plus size={20} />
                Ko'nikma qo'shish
              </button>
            </div>

            {/* Ish tajribasi */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Briefcase size={24} className="text-purple-600" />
                Ish Tajribasi
              </h3>
              {formData.experience.map((exp, index) => (
                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg space-y-3">
                  <input
                    type="text"
                    placeholder="Lavozim"
                    value={exp.title}
                    onChange={(e) => updateObjectArrayItem('experience', index, 'title', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Kompaniya"
                    value={exp.company}
                    onChange={(e) => updateObjectArrayItem('experience', index, 'company', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Davr (masalan: 2020-2023)"
                    value={exp.period}
                    onChange={(e) => updateObjectArrayItem('experience', index, 'period', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  <textarea
                    placeholder="Tavsif"
                    value={exp.description}
                    onChange={(e) => updateObjectArrayItem('experience', index, 'description', e.target.value)}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  {formData.experience.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('experience', index)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      <Trash2 size={20} />
                      O'chirish
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('experience', { title: '', company: '', period: '', description: '' })}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                <Plus size={20} />
                Tajriba qo'shish
              </button>
            </div>

            {/* Ta'lim */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <GraduationCap size={24} className="text-purple-600" />
                Ta'lim
              </h3>
              {formData.education.map((edu, index) => (
                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg space-y-3">
                  <input
                    type="text"
                    placeholder="Daraja / Mutaxassislik"
                    value={edu.degree}
                    onChange={(e) => updateObjectArrayItem('education', index, 'degree', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Ta'lim muassasasi"
                    value={edu.institution}
                    onChange={(e) => updateObjectArrayItem('education', index, 'institution', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Yil (masalan: 2018-2022)"
                    value={edu.year}
                    onChange={(e) => updateObjectArrayItem('education', index, 'year', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  {formData.education.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('education', index)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      <Trash2 size={20} />
                      O'chirish
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('education', { degree: '', institution: '', year: '' })}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                <Plus size={20} />
                Ta'lim qo'shish
              </button>
            </div>

            {/* Tillar */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Globe size={24} className="text-purple-600" />
                Tillar
              </h3>
              {formData.languages.map((lang, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Til kiriting"
                    value={lang}
                    onChange={(e) => updateArrayItem('languages', index, e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                  {formData.languages.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('languages', index)}
                      className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('languages', '')}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                <Plus size={20} />
                Til qo'shish
              </button>
            </div>

            {/* Yaratish tugmasi */}
            <button
              onClick={generateWebsite}
              disabled={!imagePreview || !formData.name}
              className={`w-full py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-3 ${
                !imagePreview || !formData.name
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg'
              }`}
            >
              <Sparkles size={24} />
              Portfolio Website Yaratish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}