import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  FileCheck2, 
  Sparkles, 
  Layers, 
  Clock, 
  Target, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Zap,
  Sliders,
  Trash2
} from 'lucide-react';
import { TARGET_ROLE_PRESETS, SAMPLE_RESUMES, TargetRolePreset } from '../data/sampleData';
import { fileToBase64, formatBytes } from '../utils/pdfHelper';

interface ResumeUploaderProps {
  onAnalyze: (payload: {
    resumeType: 'text' | 'pdf';
    resumeText?: string;
    pdfBase64?: string;
    targetRole: string;
    seniorityLevel: string;
    targetJobDescription?: string;
    timeCommitment: string;
    focusAreas: string[];
  }) => Promise<void>;
  isLoading: boolean;
}

const SENIORITY_LEVELS = [
  { id: 'Junior (L3)', label: 'Junior (L3)', subtitle: '0-2 yrs • Core coding & execution' },
  { id: 'Mid-Level (L4)', label: 'Mid-Level (L4)', subtitle: '2-5 yrs • Feature ownership & independence' },
  { id: 'Senior (L5)', label: 'Senior (L5)', subtitle: '5-8 yrs • System design & project leadership' },
  { id: 'Staff / Lead (L6)', label: 'Staff / Lead (L6)', subtitle: '8+ yrs • Multi-team architecture & strategic impact' },
  { id: 'Principal (L7)', label: 'Principal (L7)', subtitle: 'Company-wide technical direction' }
];

const TIME_COMMITMENTS = [
  '5 - 8 hours / week (Casual)',
  '10 - 15 hours / week (Recommended)',
  '20+ hours / week (Intensive Sprint)'
];

const FOCUS_TAGS = [
  'Distributed System Design',
  'Concurrency & Goroutines/Threads',
  'Database Sharding & Indexing',
  'Kubernetes & Cloud Native',
  'GenAI & Vector Search',
  'Microservices & Kafka',
  'Frontend Architecture & SSR',
  'Observability & SRE'
];

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onAnalyze, isLoading }) => {
  const [uploadMode, setUploadMode] = useState<'text' | 'pdf'>('pdf');
  const [resumeText, setResumeText] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  // Target role configuration
  const [selectedPresetId, setSelectedPresetId] = useState<string>('senior-fullstack');
  const [isCustomRole, setIsCustomRole] = useState<boolean>(false);
  const [customRoleTitle, setCustomRoleTitle] = useState<string>('');
  const [seniorityLevel, setSeniorityLevel] = useState<string>('Senior (L5)');
  const [timeCommitment, setTimeCommitment] = useState<string>('10 - 15 hours / week (Recommended)');
  const [targetJobDescription, setTargetJobDescription] = useState<string>('');
  const [selectedFocusAreas, setSelectedFocusAreas] = useState<string[]>(['Distributed System Design', 'Database Sharding & Indexing']);
  const [showJobDescToggle, setShowJobDescToggle] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle PDF file selection
  const handleFileChange = async (file: File) => {
    setFileError(null);
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setFileError('Please upload a valid PDF document (.pdf).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setFileError('File size exceeds 15MB limit. Please upload a smaller PDF.');
      return;
    }

    try {
      setSelectedFile(file);
      const b64 = await fileToBase64(file);
      setFileBase64(b64);
    } catch (err: any) {
      setFileError('Failed to read PDF file. Please try again.');
      console.error(err);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // Load sample resume
  const handleLoadSample = (sample: typeof SAMPLE_RESUMES[0]) => {
    setUploadMode('text');
    setResumeText(sample.text);
    setSelectedPresetId(sample.targetRoleId);
    setIsCustomRole(false);
    const preset = TARGET_ROLE_PRESETS.find(p => p.id === sample.targetRoleId);
    if (preset) {
      setSeniorityLevel(preset.defaultLevel);
    }
  };

  const toggleFocusArea = (tag: string) => {
    setSelectedFocusAreas(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadMode === 'pdf' && !fileBase64) {
      setFileError('Please select or drag a PDF resume file.');
      return;
    }
    if (uploadMode === 'text' && !resumeText.trim()) {
      alert('Please paste your resume text or select one of our pre-built engineer templates.');
      return;
    }

    const finalTargetRole = isCustomRole 
      ? (customRoleTitle.trim() || 'Software Engineer')
      : (TARGET_ROLE_PRESETS.find(p => p.id === selectedPresetId)?.title || 'Senior Full-Stack Engineer');

    onAnalyze({
      resumeType: uploadMode,
      resumeText: uploadMode === 'text' ? resumeText : undefined,
      pdfBase64: uploadMode === 'pdf' ? (fileBase64 || undefined) : undefined,
      targetRole: finalTargetRole,
      seniorityLevel,
      targetJobDescription: targetJobDescription.trim() || undefined,
      timeCommitment,
      focusAreas: selectedFocusAreas
    });
  };

  const activePreset = TARGET_ROLE_PRESETS.find(p => p.id === selectedPresetId);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-4">
          <Zap className="h-3.5 w-3.5" />
          Powered by Gemini 3.7 Technical Bar Raiser
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Software Engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Skill Gap Analyzer</span>
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Upload your resume in PDF or text format. Benchmark your capabilities against elite industry standards, uncover critical blindspots, and unlock an actionable, high-ROI learning roadmap.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Step 1: Resume Upload Section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">1</span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Provide Your Resume</h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Upload your latest PDF resume or paste raw text / markdown.
              </p>
            </div>

            {/* Ingestion Mode Toggle */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setUploadMode('pdf')}
                id="mode-pdf-btn"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  uploadMode === 'pdf'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <UploadCloud className="h-3.5 w-3.5" />
                Upload PDF
              </button>
              <button
                type="button"
                onClick={() => setUploadMode('text')}
                id="mode-text-btn"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  uploadMode === 'text'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Paste Text
              </button>
            </div>
          </div>

          {/* PDF Upload Mode */}
          {uploadMode === 'pdf' && (
            <div className="mt-6">
              {!selectedFile ? (
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 px-6 py-10 text-center hover:border-indigo-500 hover:bg-indigo-50/30 dark:border-slate-700 dark:bg-slate-850/50 dark:hover:border-indigo-400 dark:hover:bg-indigo-950/20 cursor-pointer transition"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
                    className="hidden"
                    id="resume-pdf-input"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 group-hover:scale-110 dark:bg-indigo-950/80 dark:text-indigo-400 transition-transform">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Click to upload or drag & drop your PDF resume
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    PDF format (up to 15MB) • Multimodal AI extracts work experience, metrics & tech stack
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                      <FileCheck2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {selectedFile.name}
                      </h4>
                      <p className="text-xs text-indigo-700 dark:text-indigo-300">
                        {formatBytes(selectedFile.size)} • Ready for AI Deep Inspection
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 text-xs font-medium text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-white"
                    >
                      Change File
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setFileBase64(null);
                      }}
                      className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition"
                      title="Remove PDF"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {fileError && (
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-red-600 dark:text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  {fileError}
                </div>
              )}
            </div>
          )}

          {/* Text / Markdown Mode */}
          {uploadMode === 'text' && (
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Resume Content (Text, Markdown, or LinkedIn Summary)
                </label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume content here (experience, projects, skills, education)..."
                  rows={8}
                  id="resume-text-area"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500"
                />
                <div className="flex justify-between items-center mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{resumeText.split(/\s+/).filter(Boolean).length} words</span>
                  <span>Tip: Include concrete projects, tech stack versions, and architecture accomplishments</span>
                </div>
              </div>
            </div>
          )}

          {/* Pre-built Sample Resumes Quick Loader */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-2.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Or test with instant pre-built engineer profiles:
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SAMPLE_RESUMES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleLoadSample(sample)}
                  className="flex flex-col text-left p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-850 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30 transition group"
                >
                  <span className="text-xs font-medium text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {sample.label}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {sample.name} ({sample.yearsOfExp})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2: Target Role & Level Benchmarking */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="pb-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">2</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Target Role & Level Benchmark</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select the role specialization and level you are aiming for.
            </p>
          </div>

          {/* Role Archetype Cards Grid */}
          <div className="mt-6">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
              Target Specialization
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TARGET_ROLE_PRESETS.map((preset) => {
                const isSelected = !isCustomRole && selectedPresetId === preset.id;
                return (
                  <div
                    key={preset.id}
                    onClick={() => {
                      setIsCustomRole(false);
                      setSelectedPresetId(preset.id);
                      setSeniorityLevel(preset.defaultLevel);
                    }}
                    className={`relative p-4 rounded-xl border text-left cursor-pointer transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-500 dark:bg-indigo-950/40'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-850 dark:hover:border-slate-700'
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    )}
                    <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {preset.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      {preset.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {preset.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Custom Role Input Toggle */}
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setIsCustomRole(!isCustomRole)}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 inline-flex items-center gap-1"
              >
                <Sliders className="h-3 w-3" />
                {isCustomRole ? 'Choose from standard presets' : 'Target a custom engineering job title instead'}
              </button>

              {isCustomRole && (
                <div className="mt-3">
                  <input
                    type="text"
                    value={customRoleTitle}
                    onChange={(e) => setCustomRoleTitle(e.target.value)}
                    placeholder="e.g. Senior Distributed Database Engineer (ClickHouse / Rust)"
                    className="w-full rounded-xl border border-indigo-300 bg-white p-3 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 dark:border-indigo-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Seniority Level Slider & Time Commitment */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Target Seniority Bar
              </label>
              <div className="space-y-1.5">
                {SENIORITY_LEVELS.map((lvl) => (
                  <label
                    key={lvl.id}
                    className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition ${
                      seniorityLevel === lvl.id
                        ? 'border-indigo-600 bg-indigo-50/40 text-slate-900 dark:border-indigo-500 dark:bg-indigo-950/30 dark:text-white font-medium'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="seniority"
                        value={lvl.id}
                        checked={seniorityLevel === lvl.id}
                        onChange={(e) => setSeniorityLevel(e.target.value)}
                        className="text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5"
                      />
                      <span className="text-xs">{lvl.label}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 hidden sm:inline">
                      {lvl.subtitle}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Weekly Upskilling Time Commitment
                </label>
                <div className="space-y-1.5">
                  {TIME_COMMITMENTS.map((time) => (
                    <label
                      key={time}
                      className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs transition ${
                        timeCommitment === time
                          ? 'border-indigo-600 bg-indigo-50/40 font-medium text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/30 dark:text-indigo-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeCommitment"
                        value={time}
                        checked={timeCommitment === time}
                        onChange={(e) => setTimeCommitment(e.target.value)}
                        className="text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5"
                      />
                      <Clock className="h-3.5 w-3.5 text-indigo-500" />
                      <span>{time}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Priority Focus Tags */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Prioritize Specific Gap Domains (Optional)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {FOCUS_TAGS.map((tag) => {
                    const isSelected = selectedFocusAreas.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleFocusArea(tag)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-750'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Optional Specific Job Description Toggle */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowJobDescToggle(!showJobDescToggle)}
              className="text-xs font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 flex items-center gap-1.5"
            >
              <Target className="h-3.5 w-3.5" />
              {showJobDescToggle ? 'Hide specific target job description' : '+ Match against a specific target Job Description (Optional)'}
            </button>

            {showJobDescToggle && (
              <div className="mt-3">
                <textarea
                  value={targetJobDescription}
                  onChange={(e) => setTargetJobDescription(e.target.value)}
                  placeholder="Paste the requirements & responsibilities from your target job posting (e.g. from Google, Stripe, OpenAI, Meta)..."
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            )}
          </div>
        </div>

        {/* Submit Scan Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-xl">
          <div>
            <h3 className="text-base font-bold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              Ready to Discover Your Engineering Skill Gaps?
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Generates instant radar competency charts, personalized 8-week sprint roadmaps, and portfolio project blueprints.
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            id="analyze-resume-submit-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm shadow-lg shadow-indigo-500/30 hover:scale-102 active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Deep Analyzing with Gemini 3.7...</span>
              </>
            ) : (
              <>
                <span>Analyze Skill Gaps</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
