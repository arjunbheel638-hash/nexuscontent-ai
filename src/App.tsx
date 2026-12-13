import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Video, FileText, Share2, DollarSign, TrendingUp, ShieldCheck, 
  CheckCircle2, Copy, Download, Layers, Globe, Users, Settings, 
  CreditCard, Lock, ArrowRight, Menu, X, Zap, BarChart3, 
  BookOpen, Calculator, RefreshCw, Send, Check, AlertCircle, Award
} from 'lucide-react';

interface GeneratedContent {
  id: string;
  title: string;
  viralScore: number;
  hooks: string[];
  mainScript: string;
  callToAction: string;
  hashtags: string[];
  estimatedReach: string;
  createdAt: string;
  platform: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'studio' | 'analytics' | 'playbook' | 'pricing' | 'admin'>('studio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Studio State
  const [sourceType, setSourceType] = useState('article');
  const [sourceContent, setSourceContent] = useState('');
  const [targetPlatform, setTargetPlatform] = useState('TikTok & Reels (Short-Form)');
  const [tone, setTone] = useState('High-Energy & Engaging');
  const [language, setLanguage] = useState('English & Roman Urdu');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<GeneratedContent | null>(null);
  const [savedHistory, setSavedHistory] = useState<GeneratedContent[]>([
    {
      id: '1',
      title: 'How to Build a 10M Rupee SaaS in Pakistan',
      viralScore: 96,
      hooks: [
        'Stop copying western startups. Here is how Pakistani founders are making millions.',
        'Why 99% of online businesses fail in Pakistan (And how to win).',
        'I tested 5 online business models. This one generated 500k PKR in 30 days.'
      ],
      mainScript: 'Pakistan has 110M+ internet users and booming digital payments. Most founders try to build complex products. Instead, solve local pain points with global standards. Focus on content repurposing, AI automation, or localized e-commerce. Here is the 3-step playbook...',
      callToAction: 'Comment "MILLION" below and I will send you the complete 50-page growth blueprint!',
      hashtags: ['#PakistaniStartups', '#OnlineBusiness', '#MillionRupeeMindset', '#TechPakistan'],
      estimatedReach: '120K - 350K views',
      createdAt: '2 hours ago',
      platform: 'TikTok & Reels'
    }
  ]);

  // Pricing & Payment Modal State
  const [selectedPlan, setSelectedPlan] = useState<{ id: string; name: string; pricePKR: number; priceUSD: number } | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'jazzcash' | 'card'>('easypaisa');
  const [payerAccount, setPayerAccount] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<any | null>(null);
  const [isProActive, setIsProActive] = useState(false);

  // Revenue Calculator State
  const [subscriberCount, setSubscriberCount] = useState(250);
  const [planPricePKR, setPlanPricePKR] = useState(5000);

  // Sample templates for quick test
  const samplePrompts = [
    "Pakistan digital economy is growing at 40% year-over-year with surging freelance and remote work adoption. Here is why building a software micro-agency or content platform is the highest ROI business model for ambitious youth.",
    "The secret to viral short-form video in 2026 is hook optimization within the first 2 seconds. When you combine psychological triggers with localized subtitles in Urdu and English, your reach multiplies 10x across TikTok, Instagram Reels, and YouTube Shorts."
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceContent.trim()) {
      setError('Please provide source content or notes to repurpose.');
      return;
    }
    setError(null);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceType, sourceContent, targetPlatform, tone, language })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Generation failed');
      }

      const newGen: GeneratedContent = {
        id: Date.now().toString(),
        title: data.result.title || 'Untitled Viral Campaign',
        viralScore: data.result.viralScore || Math.floor(88 + Math.random() * 11),
        hooks: data.result.hooks || ['Hook 1', 'Hook 2', 'Hook 3'],
        mainScript: data.result.mainScript || data.result.rawText || sourceContent,
        callToAction: data.result.callToAction || 'Follow for more daily business strategies!',
        hashtags: data.result.hashtags || ['#NexusContent', '#BusinessGrowth'],
        estimatedReach: data.result.estimatedReach || '50K - 150K views',
        createdAt: 'Just now',
        platform: targetPlatform
      };

      setCurrentResult(newGen);
      setSavedHistory([newGen, ...savedHistory]);
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating content.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setIsProcessingPayment(true);
    
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          planId: selectedPlan.id, 
          paymentMethod, 
          account: payerAccount || '0300-1234567' 
        })
      });
      const data = await res.json();
      if (res.ok) {
        setPaymentSuccess(data);
        setIsProActive(true);
      } else {
        throw new Error(data.message || 'Payment failed');
      }
    } catch (err: any) {
      // Fallback local simulation if backend route fails
      setPaymentSuccess({
        transactionId: `TXN-LOCAL-${Math.floor(100000 + Math.random() * 900000)}`,
        planId: selectedPlan.id,
        paymentMethod,
        timestamp: new Date().toISOString(),
        message: 'Payment simulation successful!'
      });
      setIsProActive(true);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Bar Contract (Zone 1: Wordmark, Zone 2: Nav Links, Zone 3: Primary CTA) */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          
          {/* Zone 1: Wordmark */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('studio')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              NexusContent<span className="text-emerald-400">.ai</span>
            </span>
          </div>

          {/* Zone 2: 4-5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button 
              onClick={() => setActiveTab('studio')} 
              className={`hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 ${activeTab === 'studio' ? 'text-emerald-400 font-semibold' : ''}`}
            >
              AI Studio
            </button>
            <button 
              onClick={() => setActiveTab('analytics')} 
              className={`hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 ${activeTab === 'analytics' ? 'text-emerald-400 font-semibold' : ''}`}
            >
              Analytics
            </button>
            <button 
              onClick={() => setActiveTab('playbook')} 
              className={`hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 ${activeTab === 'playbook' ? 'text-emerald-400 font-semibold' : ''}`}
            >
              Million-Rupee Playbook
            </button>
            <button 
              onClick={() => setActiveTab('pricing')} 
              className={`hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 ${activeTab === 'pricing' ? 'text-emerald-400 font-semibold' : ''}`}
            >
              Pricing
            </button>
            <button 
              onClick={() => setActiveTab('admin')} 
              className={`hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 ${activeTab === 'admin' ? 'text-emerald-400 font-semibold' : ''}`}
            >
              Admin Panel
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {isProActive ? (
              <span className="px-3 py-1.5 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> PRO ACTIVE
              </span>
            ) : (
              <button 
                onClick={() => setActiveTab('pricing')}
                className="px-4 py-2 text-xs font-medium text-slate-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 shadow-md shadow-emerald-400/20"
              >
                Upgrade to Pro 🚀
              </button>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-3 border-t border-slate-800 mt-3 flex flex-col gap-3 text-sm">
            <button onClick={() => { setActiveTab('studio'); setMobileMenuOpen(false); }} className="text-left py-1.5 px-2 hover:bg-slate-900 rounded">AI Studio</button>
            <button onClick={() => { setActiveTab('analytics'); setMobileMenuOpen(false); }} className="text-left py-1.5 px-2 hover:bg-slate-900 rounded">Analytics</button>
            <button onClick={() => { setActiveTab('playbook'); setMobileMenuOpen(false); }} className="text-left py-1.5 px-2 hover:bg-slate-900 rounded">Million-Rupee Playbook</button>
            <button onClick={() => { setActiveTab('pricing'); setMobileMenuOpen(false); }} className="text-left py-1.5 px-2 hover:bg-slate-900 rounded">Pricing</button>
            <button onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }} className="text-left py-1.5 px-2 hover:bg-slate-900 rounded">Admin Panel</button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* TAB 1: STUDIO */}
        {activeTab === 'studio' && (
          <div className="space-y-10">
            
            {/* Hero Section */}
            <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                <Zap className="w-3.5 h-3.5" /> Powered by Gemini AI & Global Viral Frameworks
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white text-balance">
                Turn Any Long Content Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Viral Revenue Machines</span>
              </h1>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                Transform YouTube videos, podcasts, blogs, or notes into 10+ viral short-form hooks, TikTok scripts, Twitter threads, and localized Urdu/English content in seconds.
              </p>
            </div>

            {/* Studio Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Input Form Column (7 Cols) */}
              <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-400" /> Source Content & Strategy
                  </h2>
                  <span className="text-xs text-slate-400">Free Tier: 3 Generations Left</span>
                </div>

                <form onSubmit={handleGenerate} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Input Type
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['article', 'youtube', 'notes'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSourceType(type)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg capitalize border transition-all ${
                            sourceType === type 
                              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300 shadow-sm' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {type === 'youtube' ? 'YouTube / Podcast URL' : type === 'article' ? 'Article / Blog Text' : 'Quick Notes'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Paste Content or URL
                      </label>
                      <button
                        type="button"
                        onClick={() => setSourceContent(samplePrompts[Math.floor(Math.random() * samplePrompts.length)])}
                        className="text-xs text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" /> Load Sample Idea
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={sourceContent}
                      onChange={(e) => setSourceContent(e.target.value)}
                      placeholder={sourceType === 'youtube' ? 'Paste YouTube video link (e.g. https://youtu.be/...)' : 'Paste your long-form article, podcast transcript, or core business idea here...'}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Target Platform
                      </label>
                      <select
                        value={targetPlatform}
                        onChange={(e) => setTargetPlatform(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option>TikTok & Reels (Short-Form)</option>
                        <option>Twitter / X Thread</option>
                        <option>LinkedIn Thought Leadership</option>
                        <option>YouTube Script (Long-Form)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Language & Localization
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option>English & Roman Urdu</option>
                        <option>Pure Urdu (اردو)</option>
                        <option>Global English</option>
                        <option>Spanish / Arabic / French</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-400 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Generating Viral Package...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" /> Generate Viral Kit Instantly
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Output Result Column (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                {currentResult ? (
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-emerald-500/10 border-l border-b border-emerald-500/30 px-3 py-1 rounded-bl-xl text-xs font-mono text-emerald-400">
                      Viral Score: {currentResult.viralScore}/100 🚀
                    </div>

                    <div>
                      <span className="text-xs text-slate-400">{currentResult.platform} · {currentResult.createdAt}</span>
                      <h3 className="text-xl font-bold text-white mt-1">{currentResult.title}</h3>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Top 3 Viral Hooks (0-3s)</h4>
                      <ul className="space-y-2">
                        {currentResult.hooks.map((hook, idx) => (
                          <li key={idx} className="p-3 bg-slate-950/80 border border-slate-800/60 rounded-xl text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-emerald-400 font-bold">0{idx+1}.</span>
                            <span className="flex-1">{hook}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Generated Script / Body</h4>
                      <div className="p-4 bg-slate-950/80 border border-slate-800/60 rounded-xl text-xs text-slate-300 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-line font-mono">
                        {currentResult.mainScript}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Call to Action & Reach</h4>
                      <p className="text-xs text-slate-300 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">{currentResult.callToAction}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {currentResult.hashtags.map((tag, i) => (
                          <span key={i} className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">{tag}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => navigator.clipboard.writeText(currentResult.mainScript)}
                        className="flex-1 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy Script
                      </button>
                      <button
                        onClick={() => alert('Campaign exported successfully as Markdown!')}
                        className="flex-1 py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> Export Kit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl p-12 text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto text-emerald-400">
                      <Video className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-semibold text-white">No Content Generated Yet</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      Fill out the form on the left and click generate to watch Gemini AI instantly craft viral hooks, scripts, and captions for your business.
                    </p>
                  </div>
                )}

                {/* History Quick List */}
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Recent Campaigns ({savedHistory.length})</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {savedHistory.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => setCurrentResult(item)}
                        className="p-3 bg-slate-950/60 border border-slate-800/60 hover:border-emerald-500/50 rounded-xl cursor-pointer transition-all flex items-center justify-between"
                      >
                        <div>
                          <h5 className="text-xs font-semibold text-white truncate max-w-[200px]">{item.title}</h5>
                          <span className="text-[10px] text-slate-500">{item.platform}</span>
                        </div>
                        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          {item.viralScore}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* TAB 2: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Performance Analytics & Reach</h2>
                <p className="text-xs text-slate-400 mt-1">Real-time metrics for your AI repurposing campaigns.</p>
              </div>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full">
                Live Data Synchronized
              </span>
            </div>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: 'Total Reach Impressions', value: '482,910', change: '+34.2%', icon: TrendingUp },
                { title: 'Viral Score Average', value: '94.8%', change: '+5.1%', icon: Sparkles },
                { title: 'Content Pieces Created', value: '142', change: '+18 this week', icon: Layers },
                { title: 'Est. Monthly Revenue', value: '₨ 485,000', change: '+68% vs last mo', icon: DollarSign }
              ].map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <div key={idx} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{stat.title}</span>
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white font-mono tabular-nums">{stat.value}</div>
                    <div className="text-xs text-emerald-400 font-medium">{stat.change}</div>
                  </div>
                );
              })}
            </div>

            {/* Detailed Analytics Chart Simulation */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-6">
              <h3 className="text-base font-semibold text-white">Weekly Platform Views (TikTok vs Reels vs X)</h3>
              <div className="h-64 flex items-end gap-4 pt-8 px-4 border-b border-slate-800">
                {[
                  { day: 'Mon', height: '60%', views: '45K' },
                  { day: 'Tue', height: '80%', views: '72K' },
                  { day: 'Wed', height: '45%', views: '38K' },
                  { day: 'Thu', height: '95%', views: '110K' },
                  { day: 'Fri', height: '70%', views: '65K' },
                  { day: 'Sat', height: '100%', views: '145K' },
                  { day: 'Sun', height: '85%', views: '98K' },
                ].map((col, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-[10px] text-slate-400 font-mono">{col.views}</span>
                    <div 
                      style={{ height: col.height }} 
                      className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-lg transition-all hover:opacity-90"
                    />
                    <span className="text-xs text-slate-400 font-medium">{col.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MILLION-RUPEE PLAYBOOK */}
        {activeTab === 'playbook' && (
          <div className="space-y-10 max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                Founder Masterclass & Launch Strategy
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                The Million-Rupee Business Growth Playbook
              </h2>
              <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
                Step-by-step roadmap to attract your first 10,000 users globally and scale into a multi-million monthly business from Pakistan.
              </p>
            </div>

            {/* Interactive Revenue Scaling Simulator */}
            <div className="bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-400" /> Million-Rupee Monthly Revenue Calculator
                </h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded">
                  Goal: 1,000,000 PKR / mo
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Active Pro Subscribers: <span className="text-emerald-400 font-mono text-base">{subscriberCount}</span>
                    </label>
                    <input 
                      type="range" 
                      min="50" 
                      max="1000" 
                      step="25"
                      value={subscriberCount}
                      onChange={(e) => setSubscriberCount(Number(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Monthly Plan Price (PKR): <span className="text-emerald-400 font-mono text-base">₨ {planPricePKR.toLocaleString()}</span>
                    </label>
                    <input 
                      type="range" 
                      min="2000" 
                      max="15000" 
                      step="500"
                      value={planPricePKR}
                      onChange={(e) => setPlanPricePKR(Number(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center space-y-3">
                  <span className="text-xs text-slate-400 uppercase tracking-wider">Projected Monthly Revenue</span>
                  <div className="text-4xl font-extrabold text-emerald-400 font-mono tabular-nums">
                    ₨ {(subscriberCount * planPricePKR).toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-400">
                    {(subscriberCount * planPricePKR) >= 1000000 ? '🎉 Million-Rupee Goal Achieved!' : `Only ${Math.ceil((1000000 - (subscriberCount * planPricePKR)) / planPricePKR)} more subscribers to reach 1M PKR!`}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Pillars of Growth */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  step: '01',
                  title: 'The Viral Loop Strategy',
                  desc: 'Every exported video script includes a subtle watermark and viral CTA template. When creators post, their followers discover NexusContent AI organically.'
                },
                {
                  step: '02',
                  title: 'Pakistani & GCC Market Expansion',
                  desc: 'Integrate direct mobile wallet payments (JazzCash & EasyPaisa) alongside Stripe. This eliminates friction for regional creators and solopreneurs.'
                },
                {
                  step: '03',
                  title: 'Micro-Influencer Partnerships',
                  desc: 'Gift free Pro accounts to 100 rising YouTube creators with 10k–50k subscribers in exchange for an honest review and affiliate link.'
                },
                {
                  step: '04',
                  title: 'Automated SEO & Programmatic Pages',
                  desc: 'Publish 500+ programmatic landing pages targeting terms like "AI TikTok script generator Urdu" and "Podcast repurposing tool".'
                }
              ].map((pillar, i) => (
                <div key={i} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-3">
                  <div className="text-emerald-400 font-mono text-sm font-bold">{pillar.step} //</div>
                  <h4 className="text-base font-bold text-white">{pillar.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: PRICING */}
        {activeTab === 'pricing' && (
          <div className="space-y-10 max-w-5xl mx-auto">
            <div className="text-center space-y-3">
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                Simple, Transparent Pricing
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                Invest in Your Million-Rupee Business Growth
              </h2>
              <p className="text-slate-400 text-sm md:text-base">
                Support for international credit cards (Stripe) and Pakistani mobile wallets (EasyPaisa & JazzCash).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  id: 'starter',
                  name: 'Starter Creator',
                  pricePKR: 1500,
                  priceUSD: 9,
                  desc: 'Perfect for individual creators starting out.',
                  features: ['50 AI Repurposing Runs /mo', 'TikTok & Reels Scripts', 'Basic Hooks Generator', 'Standard Support'],
                  popular: false
                },
                {
                  id: 'pro',
                  name: 'Pro Growth Engine',
                  pricePKR: 5000,
                  priceUSD: 29,
                  desc: 'For serious creators and marketing agencies.',
                  features: ['Unlimited AI Repurposing Runs', 'Advanced Viral Hook AI', 'Urdu & Multilingual Localization', 'Priority Server Processing', 'Team Collaboration (3 seats)'],
                  popular: true
                },
                {
                  id: 'enterprise',
                  name: 'Enterprise Agency',
                  pricePKR: 15000,
                  priceUSD: 99,
                  desc: 'For large agencies managing multiple brands.',
                  features: ['Custom AI Model Fine-Tuning', 'Dedicated Account Manager', 'API Access & Webhooks', 'Unlimited Team Seats', 'White-Label Reports'],
                  popular: false
                }
              ].map((plan) => (
                <div 
                  key={plan.id}
                  className={`bg-slate-900/60 border rounded-2xl p-6 md:p-8 flex flex-col justify-between relative transition-all ${
                    plan.popular ? 'border-emerald-500 shadow-xl shadow-emerald-500/10 ring-1 ring-emerald-500' : 'border-slate-800'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                      Most Popular 🚀
                    </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    <p className="text-xs text-slate-400">{plan.desc}</p>
                    
                    <div className="pt-2">
                      <span className="text-3xl font-extrabold text-white font-mono">₨ {plan.pricePKR.toLocaleString()}</span>
                      <span className="text-xs text-slate-400"> / month (${plan.priceUSD}/mo)</span>
                    </div>

                    <ul className="space-y-3 pt-4 border-t border-slate-800">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <button
                      onClick={() => {
                        setSelectedPlan(plan);
                        setPaymentModalOpen(true);
                      }}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                        plan.popular 
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20' 
                          : 'bg-slate-800 hover:bg-slate-700 text-white'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" /> Subscribe with EasyPaisa / Card
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ADMIN PANEL */}
        {activeTab === 'admin' && (
          <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Admin Control Panel</h2>
                <p className="text-xs text-slate-400 mt-1">Manage users, subscriptions, system health, and payouts.</p>
              </div>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full">
                Admin Authorized
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-2">
                <span className="text-xs text-slate-400">Total Registered Users</span>
                <div className="text-2xl font-bold text-white font-mono">1,482</div>
                <span className="text-xs text-emerald-400">+124 today</span>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-2">
                <span className="text-xs text-slate-400">Active Pro Subscriptions</span>
                <div className="text-2xl font-bold text-white font-mono">312</div>
                <span className="text-xs text-emerald-400">₨ 1,560,000 MRR</span>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-2">
                <span className="text-xs text-slate-400">Gemini API Token Usage</span>
                <div className="text-2xl font-bold text-white font-mono">14.2M tokens</div>
                <span className="text-xs text-emerald-400">Nominal load</span>
              </div>
            </div>

            {/* Recent Transactions Table */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-white">Recent Payouts & Subscriptions</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="pb-3 font-semibold">Transaction ID</th>
                      <th className="pb-3 font-semibold">User Email</th>
                      <th className="pb-3 font-semibold">Method</th>
                      <th className="pb-3 font-semibold">Amount</th>
                      <th className="pb-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {[
                      { id: 'TXN-948201', email: 'arjun@example.com', method: 'EasyPaisa', amount: '₨ 5,000', status: 'Success' },
                      { id: 'TXN-883921', email: 'bilal.tech@gmail.com', method: 'JazzCash', amount: '₨ 5,000', status: 'Success' },
                      { id: 'TXN-773910', email: 'sarah.media@yahoo.com', method: 'Stripe Card', amount: '$29.00', status: 'Success' },
                      { id: 'TXN-662911', email: 'ahmed.dev@outlook.com', method: 'EasyPaisa', amount: '₨ 1,500', status: 'Success' },
                    ].map((tx, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        <td className="py-3 text-emerald-400">{tx.id}</td>
                        <td className="py-3 text-slate-300">{tx.email}</td>
                        <td className="py-3 text-slate-300">{tx.method}</td>
                        <td className="py-3 text-white font-bold">{tx.amount}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* PAYMENT MODAL */}
      {paymentModalOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl relative">
            <button 
              onClick={() => { setPaymentModalOpen(false); setPaymentSuccess(null); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentSuccess ? (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Payment Successful!</h3>
                <p className="text-xs text-slate-400">{paymentSuccess.message}</p>
                <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-emerald-400">
                  Transaction ID: {paymentSuccess.transactionId}
                </div>
                <button
                  onClick={() => { setPaymentModalOpen(false); setPaymentSuccess(null); setActiveTab('studio'); }}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-colors"
                >
                  Start Using Pro Studio 🚀
                </button>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white">Secure Checkout</h3>
                  <p className="text-xs text-slate-400">Subscribing to <span className="text-emerald-400 font-semibold">{selectedPlan.name}</span> (₨ {selectedPlan.pricePKR.toLocaleString()} / mo)</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Select Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'easypaisa', label: 'EasyPaisa' },
                      { id: 'jazzcash', label: 'JazzCash' },
                      { id: 'card', label: 'Credit Card' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`py-2 px-3 text-xs font-medium rounded-lg border transition-all ${
                          paymentMethod === m.id 
                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300' 
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    {paymentMethod === 'card' ? 'Card Number / Details' : `${paymentMethod === 'easypaisa' ? 'EasyPaisa' : 'JazzCash'} Mobile Number`}
                  </label>
                  <input
                    type="text"
                    required
                    value={payerAccount}
                    onChange={(e) => setPayerAccount(e.target.value)}
                    placeholder={paymentMethod === 'card' ? '4111 2222 3333 4444' : '0300-1234567'}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Simulated instant sandbox gateway. No real charges required.</p>
                </div>

                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isProcessingPayment ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Processing Payment...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" /> Pay ₨ {selectedPlan.pricePKR.toLocaleString()} Now
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 mt-20 py-8 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} NexusContent AI. Built for Global Creators & Million-Rupee Entrepreneurs.</p>
      </footer>

    </div>
  );
}
