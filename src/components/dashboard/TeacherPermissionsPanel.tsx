"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, Lock, Unlock, User, CheckCircle2, ChevronRight, AlertCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface TeacherPermissionsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const teachers = [
  { id: 1, name: "Dr. Sharma", subject: "Mathematics", level: "Admin Access", avatar: "https://i.pravatar.cc/100?img=11" },
  { id: 2, name: "Ms. Iyer", subject: "Science", level: "Standard Access", avatar: "https://i.pravatar.cc/100?img=32" },
  { id: 3, name: "Mr. Khanna", subject: "Physics", level: "Elevated Access", avatar: "https://i.pravatar.cc/100?img=54" },
  { id: 4, name: "Mrs. Das", subject: "English", level: "Standard Access", avatar: "https://i.pravatar.cc/100?img=47" },
];

export default function TeacherPermissionsPanel({ isOpen, onClose }: TeacherPermissionsPanelProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<typeof teachers[0] | null>(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-screen max-w-md bg-white shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-purple/10 text-brand-purple flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Permission Control</h2>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {!selectedTeacher ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Faculty List</h3>
                      <div className="space-y-3">
                        {teachers.map((teacher) => (
                          <button
                            key={teacher.id}
                            onClick={() => setSelectedTeacher(teacher)}
                            className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-brand-purple/30 hover:bg-slate-50 transition-all group"
                          >
                            <div className="flex items-center gap-4">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm">
                                <Image src={teacher.avatar} alt={teacher.name} fill sizes="48px" className="object-cover" />
                              </div>
                              <div className="text-left">
                                <p className="font-bold text-slate-900">{teacher.name}</p>
                                <p className="text-xs text-slate-500">{teacher.subject}</p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-purple transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 flex items-start gap-4">
                      <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-orange-700 leading-relaxed font-medium">
                        Elevated permissions allow teachers to override classroom syllabi and access sensitive student data. Audit logs are kept for all changes.
                      </p>
                    </div>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                    {/* Selected Teacher Overview */}
                    <div className="flex flex-col items-center text-center space-y-4">
                      <button onClick={() => setSelectedTeacher(null)} className="self-start text-xs font-bold text-brand-purple hover:underline mb-2">← Back to List</button>
                      <div className="relative w-24 h-24 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                        <Image src={selectedTeacher.avatar} alt={selectedTeacher.name} fill sizes="96px" className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{selectedTeacher.name}</h3>
                        <span className="px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-wider">
                          {selectedTeacher.level}
                        </span>
                      </div>
                    </div>

                    {/* Permissions List */}
                    <div className="space-y-4">
                       {[
                         { id: "edit", label: "Syllabus Editor Access", desc: "Ability to modify video chapters.", active: true },
                         { id: "analytics", label: "Full Class Analytics", desc: "Access deep engagement data.", active: true },
                         { id: "admin", label: "Admin Panel Override", desc: "Can manage other teacher permissions.", active: false },
                         { id: "broadcast", label: "Global Campus Broadcast", desc: "Send alerts to all student devices.", active: false },
                       ].map((perm) => (
                         <div key={perm.id} className="p-4 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-slate-50 transition-all">
                           <div className="flex-1 pr-4">
                             <p className="font-bold text-slate-900 text-sm">{perm.label}</p>
                             <p className="text-[10px] text-slate-500">{perm.desc}</p>
                           </div>
                           <button className={`w-12 h-6 rounded-full p-1 transition-colors ${perm.active ? "bg-brand-purple" : "bg-slate-200"}`}>
                             <div className={`w-4 h-4 bg-white rounded-full transition-transform ${perm.active ? "translate-x-6" : ""}`} />
                           </button>
                         </div>
                       ))}
                    </div>

                    <div className="pt-4 space-y-3">
                      <button className="w-full py-4 bg-brand-purple text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-purple/20 hover:scale-[1.02] transition-transform">
                        Save Access Profile
                      </button>
                      <button className="w-full py-4 bg-white border border-red-200 text-red-500 rounded-2xl font-bold text-sm hover:bg-red-50 transition-all">
                        Revoke All Access
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="p-8 border-t border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2 text-xs text-slate-400 justify-center">
                  <Lock className="w-3 h-3" />
                  <span>Secure End-to-End Encryption Enabled</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
