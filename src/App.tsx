import React, { useState, useEffect, useRef } from 'react';
import { useVoting } from './hooks/useVoting';
import { AdminPanel } from './components/AdminPanel';
import { VotingPanel } from './components/VotingPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { LoginPage } from './components/LoginPage';
import { 
  LayoutDashboard, 
  Vote, 
  BarChart3, 
  ShieldAlert, 
  Loader2, 
  XCircle, 
  LogOut, 
  Info, 
  ExternalLink,
  Home,
  History,
  User,
  X,
  MapPin,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Fingerprint,
  Wallet,
  Globe,
  Smartphone,
  Download,
  Award,
  Calendar,
  Hash,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { sendOTP, verifyOTPCode } from './services/otpService';
import { testVoters } from './constants/testVoters';

type Tab = 'home' | 'history' | 'profile' | 'results' | 'admin';

const DisclaimerBanner = () => (
  <div className="bg-gold-400 text-navy-900 py-[10px] px-5 text-center font-bold text-[12px] flex items-center justify-center gap-2 sticky top-0 z-[999] shadow-lg box-border w-full tracking-[0.5px]">
    <Info className="w-3 h-3" />
    <span className="uppercase tracking-wider">⚠️ DEMO PROJECT — All voter data is fictional and created for demonstration only.</span>
  </div>
);

const CertificateModal = ({ isOpen, onClose, voterName, voterId, txHash, date }: { isOpen: boolean; onClose: () => void; voterName: string; voterId: string; txHash: string; date: string }) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const downloadCertificate = async () => {
    if (certificateRef.current) {
      const canvas = await html2canvas(certificateRef.current, {
        backgroundColor: '#0a192f',
        scale: 2
      });
      const link = document.createElement('a');
      link.download = `VoteChain_Certificate_${voterName.replace(/\s/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[300]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[500px] z-[310] flex flex-col gap-6"
          >
            <div 
              ref={certificateRef}
              className="relative aspect-[1.4/1] bg-navy-900 border-4 border-gold-400/30 rounded-3xl p-8 overflow-hidden shadow-2xl"
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-gold-400 rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-32 h-32 border-r-4 border-t-4 border-gold-400 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 border-l-4 border-b-4 border-gold-400 rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-gold-400 rounded-br-2xl" />
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              
              <div className="relative z-10 flex flex-col items-center text-center h-full justify-between py-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-gold-400 rounded-xl flex items-center justify-center shadow-lg shadow-gold-400/20 mb-2">
                    <ShieldCheck className="text-navy-900 w-7 h-7" />
                  </div>
                  <h2 className="text-gold-400 font-black tracking-[0.2em] uppercase text-sm">Certificate of Participation</h2>
                  <div className="h-[1px] w-24 bg-gold-400/30" />
                </div>

                <div className="space-y-4">
                  <p className="text-white/60 text-xs italic">This is to certify that</p>
                  <h1 className="text-4xl font-black text-white tracking-tight">{voterName}</h1>
                  <p className="text-white/60 text-xs max-w-[300px] mx-auto leading-relaxed">
                    has successfully exercised their democratic right in the 
                    <span className="text-gold-400 font-bold"> MLA Election 2026 </span>
                    via the VoteChain Decentralized Protocol.
                  </p>
                </div>

                <div className="grid grid-cols-2 w-full gap-8 mt-4">
                  <div className="text-left space-y-1">
                    <p className="text-[8px] text-white/30 uppercase font-bold tracking-widest">Voter ID</p>
                    <p className="text-[10px] text-white font-mono">{voterId}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[8px] text-white/30 uppercase font-bold tracking-widest">Date Issued</p>
                    <p className="text-[10px] text-white font-mono">{date}</p>
                  </div>
                </div>

                <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Verified on Ethereum</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[6px] text-white/20 font-mono truncate max-w-[150px]">{txHash}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={downloadCertificate}
                className="flex-1 h-14 bg-gold-400 text-navy-900 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-gold-300 transition-colors shadow-xl shadow-gold-400/20"
              >
                <Download className="w-5 h-5" />
                Download PNG
              </button>
              <button 
                onClick={onClose}
                className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const {
    account,
    candidates,
    isOwner,
    votingActive,
    loading,
    error,
    txHash,
    connectWallet,
    bulkRegister,
    addCandidate,
    castVote,
    toggleVoting,
    checkStatus,
    hashAadhaar,
    fetchData
  } = useVoting();

  const [voter, setVoter] = useState<{ aadhaar: string; name: string } | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);

  // OTP State for Election Entry
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [activeOtpIndex, setActiveOtpIndex] = useState(0);
  const [timer, setTimer] = useState(45);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [demoOtp, setDemoOtp] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isShake, setIsShake] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const loggedInVoter = voter ? testVoters.find(v => v.aadhaarNumber === voter.aadhaar.replace(/\s/g, '')) : null;

  const handleLogin = (aadhaar: string, name: string) => {
    setVoter({ aadhaar, name });
  };

  const handleLogout = () => {
    setVoter(null);
    setActiveTab('home');
    setIsProfileOpen(false);
  };

  useEffect(() => {
    if (account) {
      fetchData();
    }
  }, [account, fetchData]);

  // Handle successful voting celebration
  useEffect(() => {
    if (txHash) {
      setLastTxHash(txHash);
    } else if (lastTxHash && !loading && !error) {
      // Transaction finished successfully
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#ffffff']
      });
      setLastTxHash(null);
    }
  }, [txHash, loading, error, lastTxHash]);

  useEffect(() => {
    if (isOtpModalOpen && otpSent && timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [isOtpModalOpen, otpSent, timer]);

  const handleProceedToVote = async () => {
    if (!loggedInVoter) return;
    setIsSendingOtp(true);
    setErrorMsg(null);
    setDemoOtp(null);
    setIsOtpModalOpen(true);
    
    const result = await sendOTP(loggedInVoter.mobile);
    
    setIsSendingOtp(false);
    if (result.success) {
      setOtpSent(true);
      setTimer(45);
    } else {
      setOtpSent(true);
      setTimer(45);
      setDemoOtp(result.demoOTP || null);
    }
  };

  const handleOtpChange = (val: string, index: number) => {
    const cleanVal = val.replace(/\D/g, '').slice(-1);
    if (!cleanVal && val !== '') return;
    
    const newOtp = [...otp];
    newOtp[index] = cleanVal;
    setOtp(newOtp);
    
    if (cleanVal && index < 5) {
      const nextInput = document.getElementById(`modal-otp-${index + 1}`);
      nextInput?.focus();
      setActiveOtpIndex(index + 1);
    }

    if (newOtp.every(d => d !== '') && newOtp.join('').length === 6) {
      setTimeout(() => {
        handleVerifyOtp(newOtp.join(''));
      }, 500);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`modal-otp-${index - 1}`);
      prevInput?.focus();
      setActiveOtpIndex(index - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData.length === 6) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      handleVerifyOtp(pastedData);
    }
  };

  const handleVerifyOtp = async (enteredOtp: string) => {
    if (!loggedInVoter) return;
    setIsVerifyingOtp(true);
    
    const result = verifyOTPCode(loggedInVoter.mobile, enteredOtp);
    
    if (result.ok) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsOtpModalOpen(false);
        setActiveTab('vote');
        // Reset OTP state
        setOtp(['', '', '', '', '', '']);
        setOtpSent(false);
        setIsSuccess(false);
      }, 800);
    } else {
      setIsShake(true);
      setErrorMsg(result.msg);
      setTimeout(() => {
        setIsShake(false);
        setOtp(['', '', '', '', '', '']);
        setActiveOtpIndex(0);
        document.getElementById('modal-otp-0')?.focus();
      }, 1000);
    }
    setIsVerifyingOtp(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning! 🌅";
    if (hour < 17) return "Good Afternoon! ☀️";
    if (hour < 21) return "Good Evening! 🌇";
    return "Good Night! 🌙";
  };

  return (
    <div className="min-h-screen text-white selection:bg-blue-400/30">
      <DisclaimerBanner />
      
      {/* Floating Orbs */}
      <div className="floating-orb top-[-100px] left-[-100px]" />
      <div className="floating-orb bottom-[-100px] right-[-100px]" style={{ animationDelay: '2s', background: 'rgba(66,165,245,0.1)' }} />
      <div className="floating-orb top-[40%] left-[60%]" style={{ animationDelay: '4s', width: '300px', height: '300px' }} />

      {!voter ? (
        <div className="min-h-screen flex flex-col items-center justify-start px-5 pb-10 overflow-y-auto overflow-x-hidden box-border relative z-[1]">
          <LoginPage 
            onLogin={handleLogin} 
            connectWallet={connectWallet} 
            account={account} 
            loading={loading} 
          />
        </div>
      ) : (
        <div className="relative z-[1] pb-[88px]">
          {/* Top Navigation */}
          <nav className="h-16 bg-navy-900/80 backdrop-blur-xl border-b border-white/5 sticky top-[32px] sm:top-[40px] z-50 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Vote className="text-white w-5 h-5" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tighter">VoteChain</span>
                <div className="live-indicator" />
              </div>
            </div>

            <button 
              onClick={() => setIsProfileOpen(true)}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-300 p-[2px] shadow-lg shadow-gold-400/20 hover:scale-105 transition-transform"
            >
              <div className="w-full h-full rounded-full bg-navy-900 flex items-center justify-center text-gold-400 font-bold text-sm">
                {voter.name.split(' ').map(n => n[0]).join('')}
              </div>
            </button>
          </nav>

          <main className="max-w-[420px] mx-auto px-5 pt-8 pb-[88px]">
            <AnimatePresence mode="wait">
              {activeTab === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col gap-4"
                >
                  {/* Welcome Banner */}
                  <div className="relative rounded-[2rem] p-6 overflow-hidden bg-gradient-to-br from-blue-600 to-navy-800 shadow-2xl">
                    <div className="absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full bg-white/5" />
                    <div className="relative z-10">
                      <p className="text-xs font-medium text-white/70 mb-1">{getGreeting()}</p>
                      <h2 className="text-3xl font-extrabold mb-1">{voter.name}</h2>
                      <div className="flex items-center gap-2 text-white/60 text-sm mb-6">
                        <MapPin className="w-4 h-4" />
                        <span>Chennai Central</span>
                      </div>
                      <div className="bg-black/20 rounded-xl p-3 flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-widest uppercase">🪪 {loggedInVoter?.voterID}</span>
                        <div className="flex items-center gap-1.5 text-green-400 text-[10px] font-bold uppercase">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Verified Voter</span>
                        </div>
                      </div>
                    </div>
                  </div>

                    {/* Election Entry Card */}
                    <div className="glass-card !p-6 rounded-[20px]">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                          <Vote className="w-5 h-5 text-blue-400" />
                          Enter Election
                        </h3>
                        <Info className="w-4 h-4 text-white/20" />
                      </div>
                      
                      <div className="flex flex-col gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Election Code</label>
                          <div className="relative">
                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                            <input type="text" defaultValue="MLA_TN_2026" className="w-full h-[52px] rounded-[14px] bg-black/40 border border-white/10 text-white placeholder:text-white/20 pl-10 pr-4 text-[14px] focus:outline-none focus:border-blue-500/50 transition-all box-border" />
                          </div>
                        </div>
                        
                        <div>
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Voter ID</label>
                          <div className="relative">
                            <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                            <input type="text" value={loggedInVoter?.voterID} readOnly className="w-full h-[52px] rounded-[14px] bg-white/5 border border-white/10 text-white pl-10 pr-4 text-[14px] focus:outline-none box-border" />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-green-500/10 border border-green-500/20 rounded-full px-2 py-0.5 text-[8px] font-bold text-green-500 uppercase">
                              Verified
                            </div>
                          </div>
                        </div>

                        <button 
                          className="w-full h-[52px] rounded-[26px] bg-blue-500 hover:bg-blue-600 text-white font-bold text-[15px] shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 mt-2"
                          onClick={handleProceedToVote}
                        >
                          <span>Proceed to Vote</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="glass-card !p-6 rounded-[20px]">
                      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <History className="w-5 h-5 text-blue-400" />
                        Recent Activity
                      </h3>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(0,200,83,0.5)]" />
                            <div>
                              <p className="text-sm font-bold">Tamil Nadu Assembly 2021</p>
                              <p className="text-[10px] text-green-400 font-bold uppercase">✅ Participated</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-white/30 font-bold">Apr 2021</span>
                        </div>
                      </div>
                    </div>
                </motion.div>
              )}

              {activeTab === 'vote' && (
                <motion.div
                  key="vote"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <VotingPanel 
                    candidates={candidates} 
                    castVote={castVote} 
                    checkStatus={checkStatus}
                    hashAadhaar={hashAadhaar}
                    voterName={voter.name}
                    voterAadhaar={voter.aadhaar}
                    votingActive={votingActive}
                    loading={loading}
                    onBack={() => setActiveTab('home')}
                  />
                </motion.div>
              )}

              {activeTab === 'results' && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <ResultsPanel 
                    candidates={candidates} 
                    onBack={() => setActiveTab('home')}
                  />
                </motion.div>
              )}

              {activeTab === 'admin' && isOwner && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <AdminPanel 
                    bulkRegister={bulkRegister}
                    addCandidate={addCandidate}
                    toggleVoting={toggleVoting}
                    votingActive={votingActive}
                    txHash={txHash}
                    loading={loading}
                    onBack={() => setActiveTab('home')}
                  />
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <button 
                    onClick={() => setActiveTab('home')}
                    className="inline-flex items-center gap-[6px] text-white/60 hover:text-white transition-colors group mb-5 text-[13px] font-medium uppercase tracking-[1px] py-2 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to Home</span>
                  </button>
                  <h2 className="text-2xl font-bold px-2">Voting History</h2>
                  <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                    <div className="relative">
                      <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-green-500 shadow-[0_0_12px_rgba(0,200,83,0.5)]" />
                      <div className="glass-card !p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold">MLA Election 2026</h4>
                          <span className="bg-green-500/20 text-green-400 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Voted</span>
                        </div>
                        <p className="text-[10px] text-white/40 mb-3">Mar 28, 2026 • 15:25 IST</p>
                        <div className="flex items-center justify-between border-t border-white/5 pt-3">
                          <span className="text-[8px] font-mono text-white/20">0xA3f8...B92c</span>
                          <button 
                            onClick={() => setIsCertificateOpen(true)}
                            className="text-[10px] font-bold text-blue-400 hover:underline"
                          >
                            View Certificate
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Bottom Navigation */}
          <nav className="fixed bottom-0 left-0 right-0 h-[68px] bg-[#0A1628]/95 backdrop-blur-2xl border-t border-white/[0.08] z-[100] flex items-center justify-around px-4">
            <button 
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 flex-1 transition-all duration-300 ${activeTab === 'home' ? 'text-blue-400 scale-110' : 'text-white/40'}`}
            >
              <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-blue-400/20' : ''}`} />
              <span className="text-[11px] font-bold uppercase tracking-wider">Home</span>
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`flex flex-col items-center gap-1 flex-1 transition-all duration-300 ${activeTab === 'history' ? 'text-blue-400 scale-110' : 'text-white/40'}`}
            >
              <History className={`w-6 h-6 ${activeTab === 'history' ? 'fill-blue-400/20' : ''}`} />
              <span className="text-[11px] font-bold uppercase tracking-wider">History</span>
            </button>
            <button 
              onClick={() => setActiveTab('results')}
              className={`flex flex-col items-center gap-1 flex-1 transition-all duration-300 ${activeTab === 'results' ? 'text-blue-400 scale-110' : 'text-white/40'}`}
            >
              <BarChart3 className={`w-6 h-6 ${activeTab === 'results' ? 'fill-blue-400/20' : ''}`} />
              <span className="text-[11px] font-bold uppercase tracking-wider">Results</span>
            </button>
            {isOwner && (
              <button 
                onClick={() => setActiveTab('admin')}
                className={`flex flex-col items-center gap-1 flex-1 transition-all duration-300 ${activeTab === 'admin' ? 'text-blue-400 scale-110' : 'text-white/40'}`}
              >
                <LayoutDashboard className={`w-6 h-6 ${activeTab === 'admin' ? 'fill-blue-400/20' : ''}`} />
                <span className="text-[11px] font-bold uppercase tracking-wider">Admin</span>
              </button>
            )}
          </nav>

          {/* OTP Modal for Election Entry */}
          <AnimatePresence>
            {isOtpModalOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsOtpModalOpen(false)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md z-[400]"
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  className="fixed bottom-0 left-0 right-0 bg-navy-900 border-t border-white/10 rounded-t-[32px] p-8 z-[410] max-w-[420px] mx-auto"
                >
                  <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
                  
                  <div className="flex flex-col items-center text-center mb-8">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4 relative">
                      <Smartphone className="w-8 h-8 text-blue-400" />
                      <div className="absolute inset-0 rounded-full border border-blue-400/30 signal-ring" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">OTP Verification</h2>
                    <p className="text-sm text-white/50">
                      {otpSent ? `OTP sent to ••••••${loggedInVoter?.mobile.slice(-4)}` : `Sending OTP to ••••••${loggedInVoter?.mobile.slice(-4)}`}
                    </p>
                  </div>

                  {!otpSent || isSendingOtp ? (
                    <div className="flex flex-col items-center py-10">
                      <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                      <p className="text-blue-400 font-bold tracking-widest uppercase text-xs">Sending OTP...</p>
                    </div>
                  ) : (
                    <>
                      {demoOtp && (
                        <div className="bg-amber-500/10 border border-amber-500/30 rounded-[14px] p-[14px_16px] mb-6 flex items-center gap-[10px]">
                          <span className="text-xl">⚠️</span>
                          <div className="flex flex-col flex-1">
                            <span className="text-[12px] text-amber-500/70 font-bold uppercase tracking-tight">Demo Mode — SMS unavailable</span>
                            <span className="text-[22px] font-extrabold text-amber-500 tracking-[4px] font-mono leading-none mt-1">{demoOtp}</span>
                          </div>
                        </div>
                      )}

                      <motion.div 
                        className="flex justify-between gap-2 mb-8"
                        animate={isShake ? { x: [-10, 10, -10, 10, 0] } : {}}
                        transition={{ duration: 0.4 }}
                      >
                        {otp.map((digit, idx) => (
                          <input
                            key={idx}
                            id={`modal-otp-${idx}`}
                            type="text"
                            maxLength={1}
                            className={`w-full h-16 rounded-2xl bg-white/5 border-2 text-center text-2xl font-bold transition-all duration-200 outline-none ${
                              isSuccess ? 'border-green-500 bg-green-500/10' :
                              isShake ? 'border-red-500 bg-red-500/10' :
                              activeOtpIndex === idx ? 'border-blue-400 bg-blue-400/10 scale-105 shadow-[0_0_0_4px_rgba(66,165,245,0.2)]' : 
                              digit ? 'border-blue-600 bg-blue-600/30' : 'border-white/15'
                            }`}
                            value={digit}
                            onPaste={handlePaste}
                            onChange={(e) => handleOtpChange(e.target.value, idx)}
                            onKeyDown={(e) => handleKeyDown(e, idx)}
                            onFocus={() => setActiveOtpIndex(idx)}
                          />
                        ))}
                      </motion.div>

                      {errorMsg && (
                        <p className="text-center text-red-400 text-xs font-bold mb-6 animate-bounce">{errorMsg}</p>
                      )}

                      <div className="text-center mb-8">
                        {timer > 0 ? (
                          <p className="text-xs text-white/40">Resend OTP in <span className="text-white font-bold">0:{timer.toString().padStart(2, '0')}</span></p>
                        ) : (
                          <button 
                            className="text-xs text-blue-400 font-bold hover:underline flex items-center justify-center gap-1 mx-auto"
                            onClick={handleProceedToVote}
                          >
                            <RefreshCw className="w-3 h-3" />
                            Resend OTP →
                          </button>
                        )}
                      </div>

                      <button 
                        className="w-full h-14 rounded-full bg-green-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
                        onClick={() => handleVerifyOtp(otp.join(''))}
                        disabled={otp.join('').length !== 6 || isVerifyingOtp}
                      >
                        {isVerifyingOtp ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                        <span>{isVerifyingOtp ? 'Verifying...' : 'Verify & Proceed'}</span>
                      </button>
                    </>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Profile Drawer */}
          <AnimatePresence>
            {isProfileOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsProfileOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
                />
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed right-0 top-0 bottom-0 w-[85%] max-w-[380px] bg-navy-800 border-l border-white/10 z-[210] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] flex flex-col"
                >
                  <div className="h-48 bg-gradient-to-br from-blue-600 to-navy-900 p-8 relative overflow-hidden">
                    <div className="absolute top-[-20px] left-[-20px] w-32 h-32 rounded-full bg-white/5" />
                    <button 
                      onClick={() => setIsProfileOpen(false)}
                      className="absolute top-6 right-6 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center hover:bg-black/40 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    
                    <div className="flex flex-col items-center mt-4">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-300 p-[3px] shadow-2xl shadow-gold-400/30 mb-4">
                        <div className="w-full h-full rounded-full bg-navy-900 flex items-center justify-center text-gold-400 font-bold text-2xl">
                          {voter.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold">{voter.name}</h3>
                      <div className="mt-2 bg-green-500/20 border border-green-500/30 rounded-full px-3 py-0.5 text-[10px] font-bold text-green-400 uppercase">
                        Verified Voter
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                    <div className="glass-card !p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                        <Fingerprint className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Voter ID</p>
                        <p className="text-sm font-bold">{loggedInVoter?.voterID}</p>
                      </div>
                    </div>
                    <div className="glass-card !p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Constituency</p>
                        <p className="text-sm font-bold">Chennai Central</p>
                      </div>
                    </div>
                    <div className="glass-card !p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Aadhaar</p>
                        <p className="text-sm font-bold">XXXX XXXX 9012</p>
                      </div>
                    </div>
                    <div className="glass-card !p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                        <Wallet className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Wallet</p>
                        <p className="text-sm font-bold truncate font-mono">{account}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-white/5">
                    <button 
                      onClick={handleLogout}
                      className="w-full h-14 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout Securely</span>
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Certificate Modal */}
          <CertificateModal 
            isOpen={isCertificateOpen}
            onClose={() => setIsCertificateOpen(false)}
            voterName={voter.name}
            voterId={loggedInVoter?.voterID || "TN/2024/00123"}
            txHash="0xA3f87B92c4D1E5F6G7H8I9J0K1L2M3N4O5P6Q7R8"
            date="March 28, 2026"
          />

          {/* Error Display */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-24 left-6 right-6 z-[150] p-4 bg-red-500/20 border border-red-500/30 backdrop-blur-xl rounded-2xl flex items-center justify-between text-red-500"
              >
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5" />
                  <span className="text-xs font-bold">{error}</span>
                </div>
                <button className="p-1 hover:bg-red-500/20 rounded-lg transition-colors">
                  <XCircle className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Global Loading Overlay */}
          <AnimatePresence>
            {loading && !txHash && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-navy-950/90 backdrop-blur-md z-[300] flex flex-col items-center justify-center"
              >
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-blue-500/20 rounded-full" />
                  <Loader2 className="w-24 h-24 text-blue-500 animate-spin absolute top-0 left-0" />
                </div>
                <p className="text-white font-black text-xl mt-8 tracking-widest uppercase animate-pulse">Processing</p>
                <p className="text-white/40 text-sm mt-2">Please confirm in MetaMask</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
