import React, { useEffect, useRef } from 'react';
import { Bug, SEVERITY_DOT_COLORS } from '../types';
import { cn } from '../utils';
import { X, User, Phone, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';

interface BugModalProps {
  bug: Bug | null;
  onClose: () => void;
}

export const BugModal: React.FC<BugModalProps> = ({ bug, onClose }) => {
  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (bug && modalRef.current) {
      modalRef.current.showModal();
    } else if (!bug && modalRef.current) {
      modalRef.current.close();
    }
  }, [bug]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  if (!bug) return null;

  return (
    <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle" onClick={handleBackdropClick} onCancel={onClose}>
      <div className="modal-box p-0 overflow-hidden sm:max-w-3xl bg-[#0f111a]/95 backdrop-blur-3xl border border-white/10 shadow-2xl text-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-start bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-bold text-2xl font-mono text-white">#{bug.id}</h3>
              <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                <div className={cn("w-2 h-2 rounded-full", SEVERITY_DOT_COLORS[bug.severity])} />
                <span className="text-xs font-medium text-slate-300">{bug.severity}</span>
              </div>
              <div className="bg-white/5 px-2.5 py-1 rounded-full border border-white/10 text-xs font-medium text-slate-300">
                {bug.status}
              </div>
            </div>
            {bug.isRecurrence && (
              <p className="text-sm text-slate-400 flex items-center gap-1 mt-2">
                <AlertCircle size={14} /> Recorrência do item principal <span className="font-mono font-bold text-slate-200">#{bug.parentId}</span>
              </p>
            )}
          </div>
          <button className="text-slate-400 hover:text-white transition-colors p-1" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8 bg-white/[0.02] p-5 rounded-2xl border border-white/5">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><User size={14} /> Contato</span>
              <span className="font-medium text-slate-200">{bug.contact}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><Phone size={14} /> Contato Info</span>
              <span className="font-medium text-sm text-slate-300 whitespace-pre-wrap">
                {bug.contactInfo.split(' / ').join('\n')}
              </span>
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2 mt-2">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><MessageSquare size={14} /> ID da Conversa</span>
              <span className="font-mono text-xs text-slate-400 break-all">{bug.conversationId}</span>
            </div>
          </div>
          
          {/* Description */}
          <div className="mb-8">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-1.5">
              O que foi identificado
            </span>
            <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed">
              <p className="whitespace-pre-wrap">{bug.description}</p>
            </div>
          </div>
          
          {/* Solution */}
          {bug.solution && bug.solution.trim() !== '' && !bug.solution.toLowerCase().startsWith('nenhuma') && (
            <div>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                 Solução adotada
              </span>
              <div className="bg-emerald-500/10 text-emerald-100 rounded-2xl p-5 text-sm leading-relaxed border border-emerald-500/20 flex gap-3">
                <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
                <p className="whitespace-pre-wrap">{bug.solution}</p>
              </div>
            </div>
          )}
          
          {bug.solution && bug.solution.toLowerCase().startsWith('nenhuma') && (
             <div>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                 Solução adotada
              </span>
              <div className="bg-white/[0.02] rounded-2xl p-5 text-sm leading-relaxed border border-white/5 text-slate-400 italic">
                {bug.solution}
              </div>
            </div>
          )}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop bg-[#000]/60 backdrop-blur-sm">
        <button>close</button>
      </form>
    </dialog>
  );
};
