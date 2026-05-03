import React, { useState, useEffect } from 'react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { 
      Sparkles, 
      Send, 
      Download, 
      Share2, 
      Loader2,
      Lightbulb,
      Key,
      AlertCircle
    } from 'lucide-react';
    import { toast } from 'react-toastify';
    import Header from '../components/Header';

    const HF_MODEL = "mistralai/Mistral-7B-Instruct-v0.3";

    export default function Generator() {
      const [prompt, setPrompt] = useState('');
      const [isGenerating, setIsGenerating] = useState(false);
      const [result, setResult] = useState<string | null>(null);
      const [activeTab, setActiveTab] = useState<'notes' | 'plan' | 'flashcards'>('notes');
      const [apiKey, setApiKey] = useState(import.meta.env.VITE_HUGGINGFACE_API_KEY || '');
      const [showKeyInput, setShowKeyInput] = useState(!import.meta.env.VITE_HUGGINGFACE_API_KEY);

      const generatePrompt = (type: string, topic: string) => {
        const base = `You are an expert academic assistant. Generate high-quality, structured study content for the following topic: "${topic}".`;
        if (type === 'notes') {
          return `${base} Create comprehensive study notes with a clear hierarchy, using Markdown. Include an Overview, Key Concepts with definitions, a Detailed Breakdown, and a Summary with 3-5 key takeaways. Use bold text for emphasis.`;
        }
        if (type === 'plan') {
          return `${base} Create a 7-day structured study plan to master this topic. Include daily objectives, recommended resources, and specific practice tasks.`;
        }
        return `${base} Create a set of 10 high-impact flashcards in a "Question: [Question] | Answer: [Answer]" format.`;
      };

      const handleGenerate = async () => {
        if (!prompt.trim()) {
          toast.error("Please enter a topic or question first!");
          return;
        }

        if (!apiKey) {
          toast.error("Please provide a Hugging Face API Key in the settings.");
          setShowKeyInput(true);
          return;
        }
        
        setIsGenerating(true);
        setResult(null);

        try {
          const response = await fetch(
            `https://api-inference.huggingface.co/models/${HF_MODEL}`,
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              method: "POST",
              body: JSON.stringify({
                inputs: `<s>[INST] ${generatePrompt(activeTab, prompt)} [/INST]`,
                parameters: {
                  max_new_tokens: 1000,
                  temperature: 0.7,
                  top_p: 0.95,
                  return_full_text: false
                }
              }),
            }
          );

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to generate content");
          }

          const data = await response.json();
          const generatedText = Array.isArray(data) ? data[0].generated_text : data.generated_text;
          
          setResult(generatedText);
          toast.success("Content generated successfully!");
        } catch (error: any) {
          console.error("AI Generation Error:", error);
          toast.error(error.message || "An error occurred during generation.");
        } finally {
          setIsGenerating(false);
        }
      };

      const suggestions = [
        "Quantum Entanglement basics",
        "Causes of the French Revolution",
        "Photosynthesis light-dependent reactions",
        "Python Data Structures overview"
      ];

      return (
        <div className="min-h-screen bg-slate-50">
          <Header />
          
          <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8">
              
              {/* Input Section */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-600 rounded-lg">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">AI Note Generator</h2>
                    </div>
                    <button 
                      onClick={() => setShowKeyInput(!showKeyInput)}
                      className={`p-2 rounded-lg transition-colors ${showKeyInput ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                      title="API Settings"
                    >
                      <Key className="w-5 h-5" />
                    </button>
                  </div>

                  <AnimatePresence>
                    {showKeyInput && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mb-6 overflow-hidden"
                      >
                        <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl mb-4">
                          <div className="flex gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                            <p className="text-xs text-amber-800 leading-relaxed">
                              Using Hugging Face Inference API. Get a free token at <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noreferrer" className="underline font-bold">huggingface.co</a>.
                            </p>
                          </div>
                        </div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Hugging Face API Key</label>
                        <input 
                          type="password"
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          placeholder="hf_..."
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">What are you studying?</label>
                      <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Enter a topic, specific questions, or paste your lecture transcript..."
                        className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-slate-700"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Collection</label>
                        <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                          <option>General Notes</option>
                          <option>Biology 101</option>
                          <option>World History</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Detail Level</label>
                        <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                          <option>Concise</option>
                          <option>Standard</option>
                          <option>Comprehensive</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 disabled:opacity-70 shadow-lg shadow-indigo-100"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Analyzing Topic...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Generate {activeTab === 'notes' ? 'Notes' : activeTab === 'plan' ? 'Study Plan' : 'Flashcards'}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-5 h-5 text-amber-400" />
                      <h3 className="font-bold">Topic Suggestions</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((s, i) => (
                        <button 
                          key={i}
                          onClick={() => setPrompt(s)}
                          className="text-xs bg-white/10 hover:bg-white/20 px-3 py-2 rounded-full transition-colors border border-white/10"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
                </div>
              </div>

              {/* Output Section */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm min-h-[600px] flex flex-col">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex gap-4">
                      {(['notes', 'plan', 'flashcards'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => {
                            setActiveTab(tab);
                            if (result) setResult(null);
                          }}
                          className={`text-sm font-bold px-4 py-2 rounded-xl transition-all ${activeTab === tab ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                        <Share2 className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 p-8 overflow-y-auto">
                    <AnimatePresence mode="wait">
                      {result ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="prose prose-slate max-w-none"
                        >
                          <div className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed">
                            {result}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                            {isGenerating ? (
                              <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
                            ) : (
                              <Sparkles className="w-10 h-10 text-slate-300" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-slate-900">
                              {isGenerating ? 'AI is thinking...' : 'Ready to generate'}
                            </h3>
                            <p className="text-slate-500">
                              {isGenerating 
                                ? 'Crafting high-quality study materials for you.' 
                                : 'Your AI-powered study content will appear here.'}
                            </p>
                          </div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

            </div>
          </main>
        </div>
      );
    }