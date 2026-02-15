import { motion } from 'framer-motion';
import { Shield, Lock, Fingerprint, Eye, CheckCircle2, AlertTriangle, FileCheck } from 'lucide-react';

const complianceSteps = [
    { title: 'Identity Verification (KYC)', status: 'Verified', date: '2024-05-10', icon: Fingerprint, level: 'Level 2' },
    { title: 'AML Sanction Screening', status: 'Passed', date: '2024-05-11', icon: Shield, level: 'Continuous' },
    { title: 'Company Documentation', status: 'Pending Review', date: '---', icon: FileCheck, level: 'Level 3' },
];

export default function ComplianceCenter() {
    return (
        <div className='glass p-8 rounded-[32px] border border-white/5 h-full flex flex-col overflow-hidden'>
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <div className='flex items-center gap-2 text-primary mb-2'>
                        <Lock size={18} />
                        <span className='text-[10px] font-black uppercase tracking-widest'>Enterprise Security</span>
                    </div>
                    <h3 className='text-2xl font-bold text-white font-actioness'>Compliance Center</h3>
                </div>
                <div className='px-4 py-1.5 rounded-full bg-primary text-background font-black text-[10px] uppercase tracking-widest'>
                    Trust Score: 98
                </div>
            </div>

            <div className='flex-1 space-y-4'>
                {complianceSteps.map((step, idx) => (
                    <motion.div
                        key={step.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className='p-5 rounded-3xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all'
                    >
                        <div className='flex items-center gap-4'>
                            <div className='p-3 rounded-2xl bg-white/5 text-gray-400 group-hover:text-primary transition-colors'>
                                <step.icon size={20} />
                            </div>
                            <div>
                                <h4 className='text-sm font-bold text-white font-parker'>{step.title}</h4>
                                <div className='flex items-center gap-2 text-[10px] text-gray-500 font-mono'>
                                    <span>{step.level}</span>
                                    <span>•</span>
                                    <span>{step.date}</span>
                                </div>
                            </div>
                        </div>

                        <div className='flex items-center gap-2'>
                            {step.status === 'Verified' || step.status === 'Passed' ? (
                                <div className='flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-tighter'>
                                    <CheckCircle2 size={14} /> {step.status}
                                </div>
                            ) : (
                                <div className='flex items-center gap-1.5 text-[10px] font-black text-yellow-500 uppercase tracking-tighter'>
                                    <AlertTriangle size={14} /> {step.status}
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className='mt-8 pt-8 border-t border-white/10'>
                <div className='flex items-center justify-between mb-6'>
                    <div className='flex items-center gap-2 text-xs text-gray-400'>
                        <Eye size={14} /> MFA Status
                    </div>
                    <div className='flex items-center gap-2 text-primary text-[10px] font-black uppercase'>
                        <div className='w-2 h-2 rounded-full bg-primary animate-pulse' /> Biometric Active
                    </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <button className='p-4 rounded-2xl bg-white/5 border border-white/5 text-center group hover:border-primary/50 transition-all'>
                        <Lock size={18} className='mx-auto mb-2 text-gray-500 group-hover:text-primary' />
                        <span className='text-[10px] font-bold text-white uppercase tracking-tighter'>Keys Management</span>
                    </button>
                    <button className='p-4 rounded-2xl bg-white/5 border border-white/5 text-center group hover:border-primary/50 transition-all'>
                        <Shield size={18} className='mx-auto mb-2 text-gray-500 group-hover:text-primary' />
                        <span className='text-[10px] font-bold text-white uppercase tracking-tighter'>Audit Logs</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
