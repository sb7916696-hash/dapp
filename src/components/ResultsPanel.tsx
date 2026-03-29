import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Trophy, BarChart3, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface Candidate {
  id: number;
  name: string;
  voteCount: number;
}

interface ResultsPanelProps {
  candidates: Candidate[];
  onBack?: () => void;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ candidates, onBack }) => {
  const data = candidates.map(c => ({
    name: c.name,
    votes: c.voteCount
  }));

  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);
  const winner = [...candidates].sort((a, b) => b.voteCount - a.voteCount)[0];

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];

  return (
    <div className="p-5 max-w-[420px] mx-auto flex flex-col gap-4">
      {onBack && (
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-[6px] text-white/60 hover:text-white transition-colors group mb-5 text-[13px] font-medium uppercase tracking-[1px] py-2 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="flex flex-col gap-4 w-full">
        {/* Live Standings */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full p-5 rounded-[20px] bg-white/5 border border-white/10 box-border"
        >
          <div className="flex items-center gap-2 mb-5">
            <h2 className="text-[18px] font-bold text-white">📊 Live Standings</h2>
          </div>
          
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#ffffff50" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                />
                <YAxis 
                  stroke="#ffffff50" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ 
                    backgroundColor: '#0a1628', 
                    border: '1px solid #ffffff10',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="votes" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => {
                    let color = '#42A5F5'; // Default blue
                    if (entry.name.includes('Ben 10')) color = '#00FF41';
                    if (entry.name.includes('Dragon Ball')) color = '#FFD700';
                    if (entry.name.includes('Naruto')) color = '#FF4444';
                    if (entry.name.includes('One Piece')) color = '#42A5F5';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Current Leader */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full p-6 rounded-[20px] bg-white/5 border border-white/10 box-border"
        >
          <div>
            <h2 className="text-[16px] font-medium text-white/60 mb-3">🏆 Current Leader</h2>
            
            {totalVotes > 0 ? (
              <div className="mb-4">
                <p className="text-[28px] font-extrabold text-white mb-2 leading-tight">{winner.name}</p>
                <div className="flex items-baseline gap-1.5">
                  <p className="text-[16px] text-[#00C853] font-semibold">{winner.voteCount}</p>
                  <p className="text-[14px] text-white/50">votes</p>
                </div>
              </div>
            ) : (
              <p className="text-white/30 italic mb-4">No votes cast yet</p>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-between items-center">
            <p className="text-white/50 text-[13px]">Total Votes Cast</p>
            <p className="text-white font-semibold text-[16px]">{totalVotes}</p>
          </div>
        </motion.div>

        {/* Detailed Breakdown */}
        <div className="w-full p-6 rounded-[20px] bg-white/5 border border-white/10 box-border">
          <h3 className="text-white font-semibold mb-5 text-[16px]">Detailed Breakdown</h3>
          <div className="space-y-5">
            {candidates.map((c, i) => (
              <div key={c.id} className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium text-[14px]">{c.name}</span>
                  <span className="text-white/50 text-[12px]">{c.voteCount} votes</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${totalVotes > 0 ? (c.voteCount / totalVotes) * 100 : 0}%` }}
                    className={`h-full ${
                      c.name.includes('Ben 10') ? 'bg-[#00FF41]' :
                      c.name.includes('Dragon Ball') ? 'bg-[#FFD700]' :
                      c.name.includes('Naruto') ? 'bg-[#FF4444]' :
                      'bg-[#42A5F5]'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

  );
};
