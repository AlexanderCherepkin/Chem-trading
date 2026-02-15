import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileText, Lock, Download, Eye, Clock, Upload, Shield, CheckCircle, Hash, Database } from 'lucide-react';

const secureFiles = [
    { id: '1', name: 'TradeContract_2024_05.pdf', size: '2.4 MB', type: 'NDA protected', status: 'Encrypted', owner: 'ChemTrading Admin' },
    { id: '2', name: 'LCH_Logistics_SLA.docx', size: '1.1 MB', type: 'Draft', status: 'In Review', owner: 'Legal Dept' },
    { id: '3', name: 'ISO_9001_Certification.pdf', size: '4.8 MB', type: 'Public', status: 'Verified', owner: 'Compliance' },
];

export default function DataRoom() {
    const [signedFiles, setSignedFiles] = useState<string[]>([]);
    const [isSmpcActive, setIsSmpcActive] = useState(false);

    const handleSign = (id: string) => {
        if (signedFiles.includes(id)) return;
        setSignedFiles(prev => [...prev, id]);
    };

    return (
        <div className='glass p-8 rounded-[32px] border border-white/5 h-full flex flex-col relative overflow-hidden'>
            <div className='absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none' />

            <div className='flex items-center justify-between mb-8 relative z-10'>
                <div>
                    <div className='flex items-center gap-2 text-primary mb-2'>
                        <Shield size={18} />
                        <span className='text-[10px] font-black uppercase tracking-widest'>Secure Data Room</span>
                    </div>
                    <h3 className='text-2xl font-bold text-white font-actioness'>Confidential Workspace</h3>
                </div>
                <div className='flex flex-col items-end gap-1'>
                    <div className='flex items-center gap-2 text-[10px] text-gray-400 font-mono'>
                        <Lock size={12} className='text-primary' />
                        AES-256 ACTIVE
                    </div>
                    <button
                        onClick={() => setIsSmpcActive(!isSmpcActive)}
                        className={`text-[9px] font-black uppercase tracking-tighter px-2 py-0.5 rounded border transition-all ${isSmpcActive ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-gray-500'}`}
                    >
                        SMPC: {isSmpcActive ? 'RUNNING' : 'STANDBY'}
                    </button>
                </div>
            </div>

            {/* SMPC Visualization Overlay */}
            <AnimatePresence>
                {isSmpcActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className='absolute inset-0 z-20 pointer-events-none'
                    >
                        <div className='absolute inset-0 bg-primary/5 backdrop-blur-[2px]' />
                        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4'>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                                className='w-24 h-24 border-2 border-dashed border-primary/40 rounded-full flex items-center justify-center'
                            >
                                <Database size={32} className='text-primary opacity-50' />
                            </motion.div>
                            <span className='text-[10px] text-primary font-mono animate-pulse uppercase tracking-[0.4em]'>Computing Multi-Party Segments...</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className='flex-1 space-y-3 overflow-y-auto pr-2 scrollbar-hide mb-8 relative z-10'>
                {secureFiles.map((file, idx) => (
                    <motion.div
                        key={file.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className='p-5 rounded-2xl bg-white/5 border border-white/5 group hover:border-primary/20 transition-all'
                    >
                        <div className='flex items-center justify-between mb-4'>
                            <div className='flex items-center gap-4'>
                                <div className='p-3 rounded-xl bg-white/5 text-gray-500 group-hover:text-primary transition-colors'>
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h4 className='text-sm font-bold text-white font-parker group-hover:text-primary transition-colors'>{file.name}</h4>
                                    <div className='flex items-center gap-2 text-[10px] text-gray-500 font-mono'>
                                        <span>{file.size}</span>
                                        <span>•</span>
                                        <span>{file.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity'>
                                <button className='p-2 rounded-lg bg-white/5 hover:bg-primary/20 text-gray-400 hover:text-primary'>
                                    <Eye size={16} />
                                </button>
                                <button
                                    onClick={() => handleSign(file.id)}
                                    className={`p-2 rounded-lg bg-white/5 hover:bg-primary/20 ${signedFiles.includes(file.id) ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}
                                >
                                    <CheckCircle size={16} />
                                </button>
                                <button className='p-2 rounded-lg bg-white/5 hover:bg-primary/20 text-gray-400 hover:text-primary'>
                                    <Download size={16} />
                                </button>
                            </div>
                        </div>

                        <div className='flex items-center justify-between border-t border-white/5 pt-3'>
                            <div className='flex items-center gap-1.5'>
                                <ShieldCheck size={12} className='text-primary' />
                                <span className='text-[10px] text-primary font-black uppercase tracking-tighter'>
                                    {signedFiles.includes(file.id) ? 'DIGITALLY SIGNED' : file.status}
                                </span>
                            </div>
                            <div className='flex items-center gap-4'>
                                {signedFiles.includes(file.id) && (
                                    <div className='flex items-center gap-1 text-[9px] text-primary/60 font-mono'>
                                        <Hash size={10} />
                                        sha256:7a...3e
                                    </div>
                                )}
                                <div className='flex items-center gap-1.5 text-[10px] text-gray-600 font-mono uppercase'>
                                    <Clock size={12} /> {file.owner}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className='grid grid-cols-2 gap-4 mt-auto relative z-10'>
                <button className='flex flex-col items-center justify-center p-6 rounded-2xl bg-primary text-background group hover:bg-white transition-all'>
                    <Upload size={20} className='mb-2' />
                    <span className='text-[10px] font-black uppercase tracking-widest'>Upload Securely</span>
                </button>
                <div className='flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 group cursor-default'>
                    <Lock size={20} className='mb-2 text-primary' />
                    <span className='text-[10px] font-black uppercase tracking-widest text-gray-400 text-center leading-tight'>Zero-Knowledge <br />Proof Active</span>
                </div>
            </div>
        </div>
    );
}
