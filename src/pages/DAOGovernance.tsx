import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, FileText, CheckCircle2, Clock, Users, ShieldCheck, ChevronRight, TrendingUp, Info } from 'lucide-react';

interface Proposal {
    id: string;
    title: string;
    description: string;
    status: 'active' | 'passed' | 'failed' | 'queued';
    votesFor: number;
    votesAgainst: number;
    endTime: string;
    author: string;
    category: 'Logistics' | 'Sourcing' | 'Platform' | 'Treasury';
}

const PROPOSALS: Proposal[] = [
    {
        id: 'CH-DAO-042',
        title: 'Expand Eurasian Logistics Hub capacity by 25%',
        description: 'Proposal to allocate treasury funds for the expansion of the Kazakhstan distribution node to support increased volume in rare earth minerals.',
        status: 'active',
        votesFor: 1250000,
        votesAgainst: 420000,
        endTime: '2024-03-25T12:00:00Z',
        author: '0xChemical_Venture',
        category: 'Logistics'
    },
    {
        id: 'CH-DAO-041',
        title: 'Integrate Zero-Knowledge Proofs for Batch Auditing',
        description: 'Implementing ZK-Rollups for automated batch compliance verification to reduce platform latency.',
        status: 'passed',
        votesFor: 3200000,
        votesAgainst: 150000,
        endTime: '2024-03-10T12:00:00Z',
        author: 'Tech_Lead_Arkham',
        category: 'Platform'
    }
];

export default function DAOGovernance() {
    const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(PROPOSALS[0]);

    const calculatePercentage = (forVotes: number, againstVotes: number) => {
        const total = forVotes + againstVotes;
        if (total === 0) return 0;
        return (forVotes / total) * 100;
    };

    return (
        <div className='min-h-screen pt-32 pb-20 px-4 md:px-12 lg:px-24 font-parker relative'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='mb-16 flex flex-col md:flex-row items-end justify-between gap-8'>
                    <div className='max-w-2xl'>
                        <div className='flex items-center gap-3 mb-6'>
                            <div className='w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(57,255,20,0.2)]'>
                                <Users size={24} />
                            </div>
                            <div>
                                <h1 className='text-4xl font-bold text-white font-actioness tracking-tight'>Decentralized Governance</h1>
                                <p className='text-[10px] text-primary font-black uppercase tracking-[0.3em]'>DAO_PROTOCOL_V2.1 // COMMUNITY_DRIVEN_TRADING</p>
                            </div>
                        </div>
                        <p className='text-gray-400 text-lg leading-relaxed'>
                            Shape the future of global chemical trade. Propose, vote, and govern the protocols that drive the Chem Trading ecosystem.
                        </p>
                    </div>

                    <div className='flex gap-4'>
                        <div className='glass p-6 rounded-3xl border border-white/10 text-center min-w-[140px]'>
                            <p className='text-[10px] text-gray-500 uppercase font-black mb-1'>Treasury</p>
                            <p className='text-2xl font-bold text-white font-mono'>$4.2M</p>
                        </div>
                        <div className='glass p-6 rounded-3xl border border-white/10 text-center min-w-[140px]'>
                            <p className='text-[10px] text-gray-500 uppercase font-black mb-1'>Total Votes</p>
                            <p className='text-2xl font-bold text-primary font-mono'>8.1M</p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12'>
                    {/* Proposals List */}
                    <div className='lg:col-span-4 space-y-6'>
                        <h3 className='text-white font-bold font-actioness uppercase tracking-widest text-sm flex items-center gap-2 mb-8'>
                            <FileText size={16} className='text-primary' /> Proposals Feed
                        </h3>
                        {PROPOSALS.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => setSelectedProposal(p)}
                                className={`w-full text-left p-6 rounded-[24px] border transition-all group ${selectedProposal?.id === p.id
                                    ? 'glass-heavy border-primary shadow-[0_0_30px_rgba(57,255,20,0.1)]'
                                    : 'glass border-white/5 hover:border-white/20'}`}
                            >
                                <div className='flex items-center justify-between mb-4'>
                                    <span className='text-[8px] font-black text-gray-500 uppercase tracking-widest'>{p.id}</span>
                                    <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest ${p.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-white/10 text-white/60'}`}>
                                        {p.status}
                                    </span>
                                </div>
                                <h4 className='text-white font-bold leading-snug group-hover:text-primary transition-colors mb-3 line-clamp-2'>
                                    {p.title}
                                </h4>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        <div className='w-4 h-4 rounded-full bg-white/10' />
                                        <span className='text-[10px] text-gray-400'>{p.author.slice(0, 10)}...</span>
                                    </div>
                                    <ChevronRight size={14} className={`transition-transform ${selectedProposal?.id === p.id ? 'translate-x-1 text-primary' : 'text-gray-600'}`} />
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Proposal Details */}
                    <div className='lg:col-span-8'>
                        <AnimatePresence mode='wait'>
                            {selectedProposal ? (
                                <motion.div
                                    key={selectedProposal.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className='glass-heavy p-12 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden'
                                >
                                    {/* Category Watermark */}
                                    <div className='absolute top-[-20%] right-[-10%] text-[15rem] font-black text-white/[0.02] pointer-events-none select-none italic'>
                                        {selectedProposal.category.toUpperCase()}
                                    </div>

                                    <div className='relative z-10'>
                                        <div className='flex flex-wrap items-center gap-6 mb-8'>
                                            <span className='px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest'>
                                                {selectedProposal.category}
                                            </span>
                                            <div className='flex items-center gap-2 text-gray-400 text-xs'>
                                                <Clock size={14} />
                                                <span>Ends in {new Date(selectedProposal.endTime).toLocaleDateString()}</span>
                                            </div>
                                            <div className='flex items-center gap-2 text-gray-400 text-xs'>
                                                <ShieldCheck size={14} />
                                                <span>Audit Verified</span>
                                            </div>
                                        </div>

                                        <h2 className='text-4xl font-bold text-white mb-8 font-actioness leading-[1.1]'>
                                            {selectedProposal.title}
                                        </h2>

                                        <p className='text-gray-400 text-lg leading-relaxed mb-12 font-parker italic'>
                                            "{selectedProposal.description}"
                                        </p>

                                        {/* Voting Interface */}
                                        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 mb-16'>
                                            <div className='space-y-4'>
                                                <div className='flex justify-between items-end'>
                                                    <div>
                                                        <h5 className='text-xs font-black text-primary uppercase tracking-widest mb-1'>For</h5>
                                                        <p className='text-3xl font-bold text-white font-mono'>
                                                            {(selectedProposal.votesFor / 1000000).toFixed(2)}M
                                                        </p>
                                                    </div>
                                                    <span className='text-sm text-gray-500 font-mono'>
                                                        {calculatePercentage(selectedProposal.votesFor, selectedProposal.votesAgainst).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className='h-4 bg-white/5 rounded-full overflow-hidden border border-white/5'>
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${calculatePercentage(selectedProposal.votesFor, selectedProposal.votesAgainst)}%` }}
                                                        className='h-full bg-primary shadow-[0_0_15px_rgba(57,255,20,0.5)]'
                                                    />
                                                </div>
                                                <button className='w-full py-5 rounded-2xl bg-primary text-background font-black uppercase tracking-[0.2em] text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3'>
                                                    <Vote size={14} /> Cast Vote For
                                                </button>
                                            </div>

                                            <div className='space-y-4 pt-10 md:pt-0'>
                                                <div className='flex justify-between items-end'>
                                                    <div>
                                                        <h5 className='text-xs font-black text-red-500 uppercase tracking-widest mb-1'>Against</h5>
                                                        <p className='text-3xl font-bold text-white font-mono'>
                                                            {(selectedProposal.votesAgainst / 1000000).toFixed(2)}M
                                                        </p>
                                                    </div>
                                                    <span className='text-sm text-gray-500 font-mono'>
                                                        {(100 - calculatePercentage(selectedProposal.votesFor, selectedProposal.votesAgainst)).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className='h-4 bg-white/5 rounded-full overflow-hidden border border-white/5'>
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${100 - calculatePercentage(selectedProposal.votesFor, selectedProposal.votesAgainst)}%` }}
                                                        className='h-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                                                    />
                                                </div>
                                                <button className='w-full py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] hover:bg-red-500/10 hover:border-red-500/30 transition-all flex items-center justify-center gap-3'>
                                                    <Info size={14} /> Cast Vote Against
                                                </button>
                                            </div>
                                        </div>

                                        {/* Activity Log */}
                                        <div className='border-t border-white/5 pt-12'>
                                            <h4 className='text-white font-bold font-actioness uppercase tracking-widest text-xs mb-8 flex items-center gap-2'>
                                                <TrendingUp size={14} className='text-primary' /> Recent Activity
                                            </h4>
                                            <div className='space-y-6'>
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className='flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5'>
                                                        <div className='flex items-center gap-4'>
                                                            <div className='w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary'>
                                                                <CheckCircle2 size={14} />
                                                            </div>
                                                            <div>
                                                                <p className='text-xs text-white font-bold tracking-tight'>0x{Math.random().toString(16).slice(2, 10)}... casted 45k votes</p>
                                                                <p className='text-[8px] text-gray-600 font-mono uppercase'>2 minutes ago // block_#184,204</p>
                                                            </div>
                                                        </div>
                                                        <span className='text-[10px] font-black text-primary'>FOR</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className='h-full flex flex-col items-center justify-center text-center p-12 glass border border-white/5 rounded-[40px]'>
                                    <div className='w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-gray-600 mb-6'>
                                        <FileText size={32} />
                                    </div>
                                    <h4 className='text-white font-bold'>Select a proposal to view details</h4>
                                    <p className='text-gray-500 text-sm'>Select from the feed on the left to participate in governance.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
