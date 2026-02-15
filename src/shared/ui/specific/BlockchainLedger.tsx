import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Link as LinkIcon, ShieldCheck, Search, RefreshCw } from 'lucide-react';

interface Block {
    hash: string;
    prevHash: string;
    txId: string;
    status: 'Confirmed' | 'Pending';
    timestamp: Date;
}

const generateHash = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

export default function BlockchainLedger() {
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [isSyncing, setIsSyncing] = useState(false);

    useEffect(() => {
        const initialBlocks: Block[] = [
            {
                hash: '0x8f2...a3e',
                prevHash: '0x000...000',
                txId: 'TX-99021',
                status: 'Confirmed',
                timestamp: new Date(Date.now() - 3600000)
            },
            {
                hash: '0x7c1...b2d',
                prevHash: '0x8f2...a3e',
                txId: 'TX-99022',
                status: 'Confirmed',
                timestamp: new Date(Date.now() - 1800000)
            },
        ];
        setBlocks(initialBlocks);
    }, []);

    const addMockBlock = () => {
        setIsSyncing(true);
        setTimeout(() => {
            const lastBlock = blocks[blocks.length - 1];
            const newBlock: Block = {
                hash: `0x${generateHash().substring(0, 8)}...${generateHash().substring(0, 3)}`,
                prevHash: lastBlock ? lastBlock.hash : '0x000...000',
                txId: `TX-${Math.floor(Math.random() * 100000)}`,
                status: 'Confirmed',
                timestamp: new Date(),
            };
            setBlocks(prev => [...prev, newBlock]);
            setIsSyncing(false);
        }, 2000);
    };

    return (
        <div className='glass p-8 rounded-[32px] border border-white/5 relative overflow-hidden h-full flex flex-col'>
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <div className='flex items-center gap-2 text-primary mb-2'>
                        <Database size={18} />
                        <span className='text-[10px] font-black uppercase tracking-widest'>Immutable Ledger</span>
                    </div>
                    <h3 className='text-2xl font-bold text-white font-actioness'>Trade Audit Trail</h3>
                </div>
                <button
                    onClick={addMockBlock}
                    disabled={isSyncing}
                    className='p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-background transition-all'
                >
                    <RefreshCw size={20} className={isSyncing ? 'animate-spin' : ''} />
                </button>
            </div>

            <div className='flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-hide'>
                <AnimatePresence initial={false}>
                    {[...blocks].reverse().map((block) => (
                        <motion.div
                            key={block.hash}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className='p-5 rounded-2xl bg-black/40 border border-white/5 group hover:border-primary/20 transition-all'
                        >
                            <div className='flex items-center justify-between mb-3'>
                                <div className='flex items-center gap-2'>
                                    <div className='w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#39FF14]' />
                                    <span className='text-xs font-mono text-white'>{block.txId}</span>
                                </div>
                                <span className='text-[10px] font-mono text-gray-500'>{block.timestamp.toLocaleTimeString()}</span>
                            </div>

                            <div className='space-y-2'>
                                <div className='flex items-center gap-3'>
                                    <LinkIcon size={12} className='text-gray-600' />
                                    <span className='text-[10px] font-mono text-gray-500 truncate'>HASH: <span className='text-gray-300'>{block.hash}</span></span>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <ShieldCheck size={12} className='text-primary/40' />
                                    <span className='text-[10px] font-mono text-gray-500 truncate'>PREV: <span className='text-gray-400'>{block.prevHash}</span></span>
                                </div>
                            </div>

                            <div className='mt-4 flex items-center justify-between border-t border-white/5 pt-3'>
                                <div className='flex items-center gap-1 text-[10px] text-primary font-black uppercase tracking-tighter'>
                                    <div className='w-1.5 h-1.5 rounded-full bg-primary animate-ping' />
                                    Confirmed on Chain
                                </div>
                                <div className='flex items-center gap-3'>
                                    <span className='text-[10px] text-gray-600 font-mono'>v4.1.2</span>
                                    <Search size={14} className='text-gray-600 group-hover:text-primary transition-colors cursor-pointer' />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className='mt-6 p-4 rounded-2xl bg-primary/5 border border-primary/10'>
                <p className='text-[10px] text-gray-400 font-parker leading-relaxed'>
                    All transactions are hashed and linked sequentially. Modification of historical data requires recalculating all downstream blocks.
                </p>
            </div>
        </div>
    );
}
