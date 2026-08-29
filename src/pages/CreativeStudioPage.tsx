import React, { useState } from 'react';
import { 
  Music, 
  Image as ImageIcon, 
  Sparkles, 
  Play, 
  Pause, 
  Download, 
  Upload, 
  Wand2, 
  Layers, 
  Radio, 
  CheckCircle2, 
  Volume2, 
  Clock, 
  FileCheck, 
  Loader2,
  Bookmark,
  Share2,
  Sliders,
  RefreshCw,
  Maximize2
} from 'lucide-react';
import { apiClient } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { firestoreService } from '../lib/firebase';

interface GeneratedMusicItem {
  id: string;
  title: string;
  duration: string;
  audioUrl: string;
  lyrics?: string;
  prompt: string;
  mode: 'clip' | 'pro';
  createdAt: string;
  isSyntheticFallback?: boolean;
}

interface GeneratedImageItem {
  id: string;
  prompt: string;
  imageUrl: string;
  aspectRatio: string;
  type: 'created' | 'edited';
  createdAt: string;
  isSyntheticFallback?: boolean;
}

export const CreativeStudioPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'music' | 'image'>('music');

  // Music State
  const [musicPrompt, setMusicPrompt] = useState<string>('Deep concentration lo-fi beats with gentle polyphonic synth pads and warm ambient bass for studying algorithms.');
  const [musicMode, setMusicMode] = useState<'clip' | 'pro'>('clip');
  const [musicTitle, setMusicTitle] = useState<string>('Algorithm Deep Work');
  const [isGeneratingMusic, setIsGeneratingMusic] = useState<boolean>(false);
  const [musicList, setMusicList] = useState<GeneratedMusicItem[]>([]);
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  // Image State
  const [imagePrompt, setImagePrompt] = useState<string>('Executive system architecture blueprint diagram showing event-driven microservices with Redis cache and PostgreSQL replicas in dark modern tech aesthetic.');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '4:3' | '9:16'>('16:9');
  const [imageSize, setImageSize] = useState<'512px' | '1K' | '2K'>('1K');
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [imageList, setImageList] = useState<GeneratedImageItem[]>([]);
  
  // Image Editing State
  const [editPrompt, setEditPrompt] = useState<string>('Add a glowing cyan security boundary with Zero-Trust authentication and highlight the latency metrics.');
  const [selectedImageForEdit, setSelectedImageForEdit] = useState<string | null>(null);
  const [isEditingImage, setIsEditingImage] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Handle Music Generation (Lyria)
  const handleGenerateMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!musicPrompt.trim() || isGeneratingMusic) return;

    setIsGeneratingMusic(true);
    setStatusMessage('Generating soundtrack with Google Lyria 3 preview model...');

    try {
      const res = await apiClient.generateMusic({
        prompt: musicPrompt.trim(),
        mode: musicMode,
        title: musicTitle.trim() || undefined,
      });

      const audioBlobUrl = `data:${res.mimeType};base64,${res.audioBase64}`;
      const newTrack: GeneratedMusicItem = {
        id: 'track_' + Date.now(),
        title: res.title || musicTitle || 'Focus Soundtrack',
        duration: res.duration,
        audioUrl: audioBlobUrl,
        lyrics: res.lyrics,
        prompt: musicPrompt,
        mode: musicMode,
        createdAt: new Date().toLocaleTimeString(),
        isSyntheticFallback: res.isSyntheticFallback,
      };

      setMusicList((prev) => [newTrack, ...prev]);
      setStatusMessage('Soundtrack generated successfully!');

      // Save metadata to Firestore if user is signed in
      if (user?.id) {
        firestoreService.saveGeneratedMedia(user.id, {
          id: newTrack.id,
          type: 'music',
          title: newTrack.title,
          prompt: newTrack.prompt,
          mode: newTrack.mode,
          duration: newTrack.duration,
          createdAt: new Date().toISOString(),
        });
      }
    } catch (err: any) {
      console.error('Failed to generate music:', err);
      setStatusMessage('Music generation failed: ' + (err.message || 'Unknown error'));
    } finally {
      setIsGeneratingMusic(false);
    }
  };

  // Toggle Audio Playback
  const togglePlayTrack = (track: GeneratedMusicItem) => {
    if (currentPlayingId === track.id) {
      audioElement?.pause();
      setCurrentPlayingId(null);
    } else {
      if (audioElement) {
        audioElement.pause();
      }
      const newAudio = new Audio(track.audioUrl);
      newAudio.play();
      newAudio.onended = () => setCurrentPlayingId(null);
      setAudioElement(newAudio);
      setCurrentPlayingId(track.id);
    }
  };

  // Handle Image Generation (Gemini 3.1 Flash Image)
  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePrompt.trim() || isGeneratingImage) return;

    setIsGeneratingImage(true);
    setStatusMessage('Generating visual artifact with Gemini 3.1 Flash Image preview...');

    try {
      const res = await apiClient.generateImage({
        prompt: imagePrompt.trim(),
        aspectRatio,
        imageSize,
      });

      const newImage: GeneratedImageItem = {
        id: 'img_' + Date.now(),
        prompt: imagePrompt,
        imageUrl: res.imageUrl,
        aspectRatio: res.aspectRatio,
        type: 'created',
        createdAt: new Date().toLocaleTimeString(),
        isSyntheticFallback: res.isSyntheticFallback,
      };

      setImageList((prev) => [newImage, ...prev]);
      setSelectedImageForEdit(res.imageUrl);
      setStatusMessage('Visual asset generated successfully!');

      // Save metadata to Firestore
      if (user?.id) {
        firestoreService.saveGeneratedMedia(user.id, {
          id: newImage.id,
          type: 'image',
          prompt: newImage.prompt,
          aspectRatio: newImage.aspectRatio,
          createdAt: new Date().toISOString(),
        });
      }
    } catch (err: any) {
      console.error('Failed to generate image:', err);
      setStatusMessage('Image generation failed: ' + (err.message || 'Unknown error'));
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Handle Image Editing (Gemini 3.1 Flash Image)
  const handleEditImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImageForEdit || !editPrompt.trim() || isEditingImage) return;

    setIsEditingImage(true);
    setStatusMessage('Editing image with Gemini 3.1 Flash Image preview...');

    try {
      const res = await apiClient.editImage({
        prompt: editPrompt.trim(),
        base64ImageData: selectedImageForEdit,
      });

      const editedItem: GeneratedImageItem = {
        id: 'img_edit_' + Date.now(),
        prompt: `Edited: ${editPrompt}`,
        imageUrl: res.imageUrl,
        aspectRatio: '1:1',
        type: 'edited',
        createdAt: new Date().toLocaleTimeString(),
        isSyntheticFallback: res.isSyntheticFallback,
      };

      setImageList((prev) => [editedItem, ...prev]);
      setSelectedImageForEdit(res.imageUrl);
      setStatusMessage('Image refined and updated successfully!');

      if (user?.id) {
        firestoreService.saveGeneratedMedia(user.id, {
          id: editedItem.id,
          type: 'image_edit',
          prompt: editedItem.prompt,
          createdAt: new Date().toISOString(),
        });
      }
    } catch (err: any) {
      console.error('Failed to edit image:', err);
      setStatusMessage('Image editing failed: ' + (err.message || 'Unknown error'));
    } finally {
      setIsEditingImage(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-xl mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                MULTIMODAL AI CREATIVE SUITE
              </span>
              <span className="text-xs text-slate-400">• Lyria 3 Music & Gemini 3.1 Flash Image</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              AI Music & Visual Asset Studio
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Synthesize custom focus soundtracks and study beats with Google Lyria 3, or generate architectural blueprints, milestone badges, and edited diagrams with Gemini 3.1 Flash Image.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('music')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'music'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>Lyria 3 Music</span>
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'image'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Gemini 3.1 Flash Image</span>
            </button>
          </div>
        </div>

        {statusMessage && (
          <div className="mt-4 px-3.5 py-2 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-xs text-cyan-300 flex items-center justify-between">
            <span>{statusMessage}</span>
            <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-white">✕</button>
          </div>
        )}
      </div>

      {/* ================= TAB 1: LYRIA MUSIC STUDIO ================= */}
      {activeTab === 'music' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Music Generator Form */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Music className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Generate Focus Soundtrack</h3>
              </div>

              <form onSubmit={handleGenerateMusic} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Track Title
                  </label>
                  <input
                    type="text"
                    value={musicTitle}
                    onChange={(e) => setMusicTitle(e.target.value)}
                    placeholder="e.g., Late-Night Cloud Architecture Focus"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Soundtrack Description & Style Prompt
                  </label>
                  <textarea
                    rows={3}
                    value={musicPrompt}
                    onChange={(e) => setMusicPrompt(e.target.value)}
                    placeholder="Describe the mood, BPM, instruments, acoustic space, or study style..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Lyria Model Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMusicMode('clip')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        musicMode === 'clip'
                          ? 'bg-cyan-500/20 border-cyan-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold">lyria-3-clip-preview</div>
                      <div className="text-[10px] text-cyan-300 mt-0.5">30-Second Clip</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMusicMode('pro')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        musicMode === 'pro'
                          ? 'bg-cyan-500/20 border-cyan-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold">lyria-3-pro-preview</div>
                      <div className="text-[10px] text-cyan-300 mt-0.5">Full-Length Track</div>
                    </button>
                  </div>
                </div>

                {/* Quick Presets */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Preset Moods:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: 'Lo-Fi Chill Beats', prompt: 'Calm lo-fi hip hop study beats with vinyl crackle and electric piano chords for debugging.' },
                      { label: 'Alpha Focus Synth', prompt: 'Ambient 7Hz binaural oscillations with ethereal polyphonic synth pad for deep flow state.' },
                      { label: 'Victory Anthem', prompt: 'Uplifting cinematic electronic anthem celebrating passing a senior tech interview.' },
                      { label: 'Cyberpunk Code Sprint', prompt: 'Fast-paced synthwave with driving arpeggios and punchy bass for late night coding.' }
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setMusicPrompt(preset.prompt);
                          setMusicTitle(preset.label);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 text-[11px] text-slate-300 hover:text-cyan-300 border border-slate-700/60 transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingMusic || !musicPrompt.trim()}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {isGeneratingMusic ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Synthesizing with Lyria...</span>
                    </>
                  ) : (
                    <>
                      <Music className="w-4 h-4" />
                      <span>Generate Lyria Soundtrack</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right 2/3: Generated Tracks & Interactive Audio Player */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-cyan-400" />
                <span>Your Generated Soundtracks ({musicList.length})</span>
              </h3>
              <span className="text-xs text-slate-400">Audio playback enabled</span>
            </div>

            {musicList.length === 0 ? (
              <div className="p-12 rounded-2xl bg-slate-900 border border-dashed border-slate-800 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center text-cyan-400 mb-4">
                  <Music className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">No Soundtracks Generated Yet</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md">
                  Choose a preset or describe your preferred study soundscape on the left to generate music with Google Lyria 3 preview.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {musicList.map((track) => {
                  const isPlaying = currentPlayingId === track.id;
                  return (
                    <div
                      key={track.id}
                      className={`p-4 rounded-xl border transition-all ${
                        isPlaying
                          ? 'bg-slate-850 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <button
                            onClick={() => togglePlayTrack(track)}
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform hover:scale-105 ${
                              isPlaying
                                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                                : 'bg-slate-800 text-cyan-400 border border-slate-700'
                            }`}
                          >
                            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                          </button>

                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white">{track.title}</h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium">
                                {track.duration}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                {track.mode === 'pro' ? 'lyria-3-pro' : 'lyria-3-clip'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{track.prompt}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={track.audioUrl}
                            download={`${track.title.toLowerCase().replace(/\s+/g, '_')}.wav`}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                            title="Download Audio Track"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        </div>
                      </div>

                      {/* Waveform Animation when playing */}
                      {isPlaying && (
                        <div className="mt-3 pt-3 border-t border-slate-800 flex items-center gap-1.5 justify-center h-8">
                          {[40, 65, 85, 30, 95, 50, 75, 90, 45, 60, 80, 100, 35, 70, 85, 55, 90, 40].map((h, i) => (
                            <div
                              key={i}
                              className="w-1 bg-cyan-400 rounded-full animate-pulse"
                              style={{
                                height: `${h}%`,
                                animationDuration: `${0.4 + (i % 5) * 0.15}s`,
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {track.lyrics && (
                        <div className="mt-2 text-[11px] font-mono text-slate-400 bg-slate-950/60 p-2 rounded border border-slate-800">
                          {track.lyrics}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: GEMINI 3.1 FLASH IMAGE STUDIO ================= */}
      {activeTab === 'image' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Image Generation & Editing Controls */}
          <div className="space-y-6">
            {/* Create Image Form */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Create Visual Diagram / Badge</h3>
              </div>

              <form onSubmit={handleGenerateImage} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Prompt Description (gemini-3.1-flash-image-preview)
                  </label>
                  <textarea
                    rows={3}
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="Describe technical architecture, badge, or diagram in detail..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Aspect Ratio
                    </label>
                    <select
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="16:9">16:9 (Architecture)</option>
                      <option value="1:1">1:1 (Badge / Square)</option>
                      <option value="4:3">4:3 (Slide)</option>
                      <option value="9:16">9:16 (Story)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Resolution
                    </label>
                    <select
                      value={imageSize}
                      onChange={(e) => setImageSize(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="1K">1K High Definition</option>
                      <option value="2K">2K Ultra HD</option>
                      <option value="512px">512px Fast</option>
                    </select>
                  </div>
                </div>

                {/* Architecture Presets */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Popular Presets:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: 'Microservices Diagram', prompt: 'Modern cloud microservices architecture diagram with API gateway, Redis cache, PostgreSQL DB, and Kafka cluster in dark neon UI aesthetic.' },
                      { label: 'Staff Architect Badge', prompt: 'Futuristic holographic gold and cyan badge certifying Staff Software Architect credentials with glowing hexagon geometry.' },
                      { label: 'Skill Gap Matrix', prompt: 'Clean technical visual infographic illustrating skill gap assessment benchmarks across Backend, Frontend, and Cloud.' }
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImagePrompt(preset.prompt)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 text-[11px] text-slate-300 hover:text-cyan-300 border border-slate-700/60 transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingImage || !imagePrompt.trim()}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  {isGeneratingImage ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating with Gemini Image...</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-4 h-4" />
                      <span>Generate Visual Artifact</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Edit Existing Image Form */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Wand2 className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Edit / Refine Image</h3>
              </div>

              <form onSubmit={handleEditImage} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Editing Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    placeholder="e.g., Add a security firewall node and change accent to neon green..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {selectedImageForEdit && (
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                    <img
                      src={selectedImageForEdit}
                      alt="Selected preview"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover rounded-lg border border-slate-700"
                    />
                    <div className="text-xs text-slate-300">
                      <span className="font-semibold">Target Image Selected</span>
                      <p className="text-[10px] text-slate-500">Ready to edit with prompt</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isEditingImage || !selectedImageForEdit || !editPrompt.trim()}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
                >
                  {isEditingImage ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Refining Image...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      <span>Apply Image Edit</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right 2/3: Image Gallery & Previews */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Generated Visual Gallery ({imageList.length})</span>
              </h3>
              <span className="text-xs text-slate-400">Click any image to set as edit target</span>
            </div>

            {imageList.length === 0 ? (
              <div className="p-12 rounded-2xl bg-slate-900 border border-dashed border-slate-800 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center text-cyan-400 mb-4">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">No Visual Artifacts Yet</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md">
                  Enter a technical prompt to generate system architectures, certified achievement badges, or visual roadmap infographics.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {imageList.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedImageForEdit(item.imageUrl)}
                    className={`rounded-2xl overflow-hidden bg-slate-900 border transition-all cursor-pointer group ${
                      selectedImageForEdit === item.imageUrl
                        ? 'border-cyan-500 ring-2 ring-cyan-500/20 shadow-xl'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.prompt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-cyan-400 border border-slate-700">
                          {item.type === 'edited' ? 'Edited' : 'Generated'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-xs text-slate-200 font-medium line-clamp-2">{item.prompt}</p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                        <span>{item.createdAt}</span>
                        <a
                          href={item.imageUrl}
                          download="gemini_visual_artifact.png"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-cyan-400 hover:underline font-semibold"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
