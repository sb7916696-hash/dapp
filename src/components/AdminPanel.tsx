import React from 'react';
import { UserPlus, PlusCircle, Play, Square, ExternalLink, Users, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { testVoters } from '../constants/testVoters';

interface AdminPanelProps {
  bulkRegister: (hashes: string[]) => Promise<void>;
  addCandidate: (name: string) => Promise<void>;
  toggleVoting: (status: boolean) => Promise<void>;
  votingActive: boolean;
  txHash: string | null;
  loading: boolean;
  onBack?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  bulkRegister,
  addCandidate,
  toggleVoting,
  votingActive,
  txHash,
  loading,
  onBack
}) => {
  const [candidateName, setCandidateName] = React.useState('');

  const handleBulkRegister = async () => {
    const aadhaarNumbers = testVoters.map(v => v.aadhaarNumber);
    await bulkRegister(aadhaarNumbers);
  };

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (candidateName) {
      await addCandidate(candidateName);
      setCandidateName('');
    }
  };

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
        {/* Bulk Registration */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full p-6 rounded-[20px] bg-white/5 border border-white/10 box-border"
        >
          <h2 className="text-[20px] font-bold text-white mb-3">Voter Management</h2>
          <p className="text-white/60 text-[14px] leading-relaxed mb-5">
            Quickly register all 5 pre-defined test voters to the blockchain in a single transaction.
          </p>
          <button
            onClick={handleBulkRegister}
            disabled={loading}
            className="w-full h-[52px] rounded-[26px] bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-[15px] shadow-lg shadow-emerald-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Register All Test Voters
          </button>
        </motion.div>

        {/* Candidate Management */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full p-6 rounded-[20px] bg-white/5 border border-white/10 box-border"
        >
          <h2 className="text-[20px] font-bold text-white mb-4">Add Candidate</h2>
          <form onSubmit={handleAddCandidate} className="flex flex-col">
            <input
              type="text"
              placeholder="Enter candidate name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="w-full h-[52px] rounded-[14px] bg-black/40 border border-white/10 text-white placeholder:text-white/20 px-4 text-[15px] mb-3 focus:outline-none focus:border-blue-500/50 transition-all box-border"
            />
            <button
              type="submit"
              disabled={loading || !candidateName}
              className="w-full h-[52px] rounded-[26px] bg-blue-500 hover:bg-blue-600 text-white font-semibold text-[15px] shadow-lg shadow-blue-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-5 h-5" />
              Add to Ballot
            </button>
          </form>
        </motion.div>
      </div>

      {/* Voting Control */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full p-6 rounded-[20px] bg-white/5 border border-white/10 flex flex-col items-center gap-5 box-border"
      >
        <div className="text-center">
          <h2 className="text-[20px] font-bold text-white mb-1">Election Control</h2>
          <p className="text-white/60 text-[14px]">Open or close the ballot for all registered identities.</p>
        </div>
        <button
          onClick={() => toggleVoting(!votingActive)}
          disabled={loading}
          className={`w-full h-[52px] rounded-[26px] font-bold text-[15px] transition-all flex items-center justify-center gap-3 ${
            votingActive 
              ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20' 
              : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-xl shadow-emerald-500/20'
          }`}
        >
          {votingActive ? (
            <>
              <Square className="w-5 h-5 fill-current" />
              Stop Voting
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              Start Voting
            </>
          )}
        </button>
      </motion.div>
    </div>

  );
};
