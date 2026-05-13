"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Video, Play, CheckCircle, Search, Layers } from "lucide-react";
import { useState } from "react";

interface SyllabusActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const grades = ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];
const subjects = [
  { id: "math", name: "Mathematics", chapters: 12 },
  { id: "sci", name: "Science", chapters: 15 },
  { id: "eng", name: "English", chapters: 8 },
  { id: "hist", name: "History", chapters: 10 },
];

export default function SyllabusActivationModal({ isOpen, onClose }: SyllabusActivationModalProps) {
  const [step, setStep] = useState(1);
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [isDeploying, setIsDeploying] = useState(false);

  const handleDeploy = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      setStep(3);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl glass rounded-[2.5rem] shadow-2xl border-white/50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/20 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Deploy Video Syllabus</h2>
                <p className="text-sm text-slate-500">Step {step} of 3</p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/50 transition-colors">
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <div className="p-8">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">Select Target Grade</label>
                    <div className="grid grid-cols-3 gap-3">
                      {grades.map((grade) => (
                        <button
                          key={grade}
                          onClick={() => setSelectedGrade(grade)}
                          className={`py-3 rounded-2xl text-sm font-bold transition-all border ${
                            selectedGrade === grade 
                              ? "bg-brand-blue text-white border-transparent shadow-lg shadow-brand-blue/20" 
                              : "bg-white border-slate-100 text-slate-600 hover:border-brand-blue/30"
                          }`}
                        >
                          {grade}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">Select Subject</label>
                    <div className="space-y-3">
                      {subjects.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => setSelectedSubject(sub.name)}
                          className={`w-full p-4 rounded-2xl flex items-center justify-between border transition-all ${
                            selectedSubject === sub.name
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue"
                              : "bg-white border-slate-100 text-slate-600 hover:border-brand-blue/30"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${selectedSubject === sub.name ? "bg-brand-blue text-white" : "bg-slate-50 text-slate-400"}`}>
                              <Layers className="w-5 h-5" />
                            </div>
                            <span className="font-bold">{sub.name}</span>
                          </div>
                          <span className="text-xs font-medium opacity-60">{sub.chapters} Chapters Available</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    disabled={!selectedGrade || !selectedSubject}
                    onClick={() => setStep(2)}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
                  >
                    Configure Units
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                   <div className="p-6 rounded-3xl bg-brand-blue/5 border border-brand-blue/10">
                     <div className="flex items-center gap-3 mb-2">
                       <Video className="w-5 h-5 text-brand-blue" />
                       <span className="font-bold text-brand-blue">{selectedGrade} · {selectedSubject}</span>
                     </div>
                     <p className="text-xs text-slate-500 italic">Ready for mass deployment across all sections (A, B, C, D).</p>
                   </div>

                   <div className="space-y-4">
                     <label className="text-sm font-bold text-slate-700 block">Select Content Layers</label>
                     <div className="space-y-3">
                        {[
                          { label: "2D Visual Explanations", icon: Video, active: true },
                          { label: "3D Interactive Models", icon: Play, active: true },
                          { label: "AI Voice Summary", icon: CheckCircle, active: false },
                        ].map((layer, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                <layer.icon className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-slate-700">{layer.label}</span>
                            </div>
                            <div className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${layer.active ? "bg-brand-blue" : "bg-slate-200"}`}>
                              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${layer.active ? "translate-x-6" : ""}`} />
                            </div>
                          </div>
                        ))}
                     </div>
                   </div>

                   <div className="flex gap-4 pt-4">
                     <button onClick={() => setStep(1)} className="flex-1 py-4 border border-slate-200 text-slate-600 rounded-2xl font-bold">Back</button>
                     <button
                      onClick={handleDeploy}
                      disabled={isDeploying}
                      className="flex-2 py-4 bg-brand-blue text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-2 group"
                     >
                       {isDeploying ? (
                         <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                       ) : (
                         <>
                           Activate Syllabus
                           <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                         </>
                       )}
                     </button>
                   </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-6">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Activation Successful</h3>
                    <p className="text-slate-500">The video syllabus for {selectedGrade} {selectedSubject} has been deployed across the campus.</p>
                  </div>
                  <div className="pt-6">
                    <button onClick={onClose} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">Return to Dashboard</button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
