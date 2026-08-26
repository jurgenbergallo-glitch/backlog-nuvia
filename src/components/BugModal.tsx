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
      <div className="modal-box p-0 overflow-hidden sm:max-w-3xl bg-[color:var(--sami-gray-100)] border border-[color:var(--border-color)] shadow-sm text-[color:var(--text-primary)]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[color:var(--border-color)] flex justify-between items-start ">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-bold text-2xl font-mono text-[color:var(--text-primary)]">#{bug.id}</h3>
              <div className="flex items-center gap-1.5 bg-[color:var(--bg-tertiary)] px-2.5 py-1 rounded-full border border-[color:var(--border-color)]">
                <div className={cn("w-2 h-2 rounded-full", SEVERITY_DOT_COLORS[bug.severity])} />
                <span className="text-xs font-medium text-[color:var(--text-primary)]">{bug.severity}</span>
              </div>
              <div className="bg-[color:var(--bg-tertiary)] px-2.5 py-1 rounded-full border border-[color:var(--border-color)] text-xs font-medium text-[color:var(--text-primary)]">
                {bug.status}
              </div>
            </div>
            {bug.isRecurrence && (
              <p className="text-sm text-[color:var(--text-secondary)] flex items-center gap-1 mt-2">
                <AlertCircle size={14} /> Recorrência do item principal <span className="font-mono font-bold text-[color:var(--text-primary)]">#{bug.parentId}</span>
              </p>
            )}
          </div>
          <button className="text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] transition-colors p-1" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8 bg-[color:var(--sami-white)] p-5 rounded-2xl border border-[color:var(--border-color)]">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5"><User size={14} /> Contato</span>
              <span className="font-medium text-[color:var(--text-primary)]">{bug.contact}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5"><Phone size={14} /> Contato Info</span>
              <span className="font-medium text-sm text-[color:var(--text-primary)] whitespace-pre-wrap">
                {bug.contactInfo.split(' / ').join('\n')}
              </span>
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2 mt-2">
              <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5"><MessageSquare size={14} /> ID da Conversa</span>
              <span className="font-mono text-xs text-[color:var(--text-secondary)] break-all">{bug.conversationId}</span>
            </div>
          </div>
          
          {/* Description */}
          <div className="mb-8">
            <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider mb-3 block flex items-center gap-1.5">
              O que foi identificado
            </span>
            <div className="prose prose-invert prose-sm max-w-none text-[color:var(--text-primary)] leading-relaxed">
              <p className="whitespace-pre-wrap">{bug.description}</p>
            </div>
          </div>
          
          {/* Solution */}
          {bug.solution && bug.solution.trim() !== '' && !bug.solution.toLowerCase().startsWith('nenhuma') && (
            <div>
              <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                 Solução adotada
              </span>
              <div className="bg-[color:var(--sami-white)] text-[color:var(--text-primary)] rounded-2xl p-5 text-sm leading-relaxed border border-[color:var(--border-color)] flex gap-3">
                <CheckCircle2 className="text-[color:var(--sami-coral)] shrink-0 mt-0.5" size={18} />
                <p className="whitespace-pre-wrap">{bug.solution}</p>
              </div>
            </div>
          )}
          
          {bug.solution && bug.solution.toLowerCase().startsWith('nenhuma') && (
             <div>
              <span className="text-[10px] font-semibold text-[color:var(--text-secondary)] uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                 Solução adotada
              </span>
              <div className="bg-[color:var(--sami-white)] rounded-2xl p-5 text-sm leading-relaxed border border-[color:var(--border-color)] text-[color:var(--text-primary)] font-medium italic">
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
