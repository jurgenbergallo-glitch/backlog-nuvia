import React from 'react';
import { Bug, SEVERITY_DOT_COLORS } from '../types';
import { Calendar, AlertCircle } from 'lucide-react';

interface KanbanCardProps {
  bug: Bug;
  onClick: () => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ bug, onClick }) => {
  const shortDescription = bug.description.split('.')[0] + (bug.description.includes('.') ? '...' : '');
  const dotClass = SEVERITY_DOT_COLORS[bug.severity] || 'bg-slate-600';

  return (
    <div
      onClick={onClick}
      className="relative group bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.04] border-t-white/[0.08] backdrop-blur-sm rounded-2xl p-4 mb-3 cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-lg"
    >
      <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${dotClass}`} title={bug.severity} />
      
      <div className="flex flex-wrap items-center gap-2 mb-3 pr-6">
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-medium text-slate-300 uppercase tracking-wider">
          {bug.contact}
        </span>
        {bug.isRecurrence && (
          <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1">
            <AlertCircle size={10} /> #{bug.parentId}
          </span>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-slate-200 leading-relaxed mb-4">
        {shortDescription}
      </h3>
      
      <div className="flex items-center text-xs text-slate-500 gap-3">
        <span className="flex items-center gap-1.5"><Calendar size={12}/> #{bug.id}</span>
      </div>
    </div>
  );
};
