import React from 'react';
import { Bug, ColumnStatus, COLUMN_CONFIG } from '../types';
import { KanbanCard } from './KanbanCard';
import { Inbox, MoreHorizontal } from 'lucide-react';

interface KanbanColumnProps {
  title: ColumnStatus;
  bugs: Bug[];
  onCardClick: (bug: Bug) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ title, bugs, onCardClick }) => {
  const config = COLUMN_CONFIG[title] || { dot: 'bg-slate-500', opacity: 'opacity-100' };
  
  return (
    <div className={`flex-1 min-w-[320px] md:min-w-[340px] flex flex-col h-full ${config.opacity}`}>
      <div className="bg-white/[0.02] border border-white/[0.04] border-t-white/[0.08] backdrop-blur-xl rounded-[24px] p-2 flex flex-col h-full shadow-2xl">
        <div className="flex justify-between items-center mb-4 mt-2 px-4">
          <div className="flex items-center gap-2.5">
            <div className={`w-2 h-2 rounded-full ${config.dot}`} />
            <h2 className="font-semibold text-slate-200">{title} <span className="text-slate-500 ml-1.5 font-normal">{bugs.length}</span></h2>
          </div>
          <button className="text-slate-500 hover:text-slate-300 transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-2 pb-2 custom-scrollbar">
          {bugs.length === 0 ? (
            <div className="h-32 flex flex-col items-center justify-center text-sm text-slate-500 border border-dashed border-white/[0.05] rounded-2xl m-2 bg-white/[0.01]">
              <Inbox size={20} className="mb-2 opacity-50"/> 
              <span>Nenhum item</span>
            </div>
          ) : (
            bugs.map((bug) => (
              <KanbanCard key={bug.id} bug={bug} onClick={() => onCardClick(bug)} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
