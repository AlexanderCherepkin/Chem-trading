import { useTranslation } from 'react-i18next';
import {
    Package,
    ShieldCheck,
    Zap,
    Globe,
    History,
    Eye,
    Star,
    ArrowRight,
    Download,
    Filter,
    Plus
} from 'lucide-react';
import { useAuth } from '@/shared/providers/AuthContext';
import MobileLazySection from './MobileLazySection';
import { lazy, Suspense } from 'react';
import SkeletonLoader from '@/shared/ui/common/SkeletonLoader';
import ChunkErrorBoundary from '@/shared/ui/common/ChunkErrorBoundary';

const PredictiveChart = lazy(() => import('./PredictiveChart'));
const EconomicCalendar = lazy(() => import('./EconomicCalendar'));
const BlockchainLedger = lazy(() => import('./BlockchainLedger'));
const ComplianceCenter = lazy(() => import('./ComplianceCenter'));
const DataRoom = lazy(() => import('./DataRoom'));
const AITradingSignals = lazy(() => import('./AITradingSignals'));

const mockTrades = [
    { id: 1, product: 'Diesel Euro-5', volume: '2,500 MT', status: 'In Transit', time: '2h ago', pnl: '+4.2%' },
    { id: 2, product: 'LPG Mix (SPBT)', volume: '1,200 MT', status: 'Loading', time: '5h ago', pnl: '-1.1%' },
    { id: 3, product: 'Methanol', volume: '800 MT', status: 'Delivered', time: '1d ago', pnl: '+12.5%' },
];

const watchlist = [
    { name: 'Brent Oil', price: '$82.40', change: '+0.5%', trend: 'up' },
    { name: 'Natural Gas', price: '$2.15', change: '-2.1%', trend: 'down' },
    { name: 'Caustic Soda', price: '$410.00', change: '+1.2%', trend: 'up' },
];

export default function TradingDashboard() {
    const { t } = useTranslation();
    const { user } = useAuth();

    if (!user) return null;

    return (
        <section className='py-12 px-4 md:py-24 md:px-6 bg-surface/10 border-y border-white/5'>
            <div className='container mx-auto'>
                <div className='mb-12'>
                    <h2 className='text-3xl md:text-5xl font-bold text-white mb-4 font-actioness uppercase tracking-tight'>
                        {t('dashboard.title') || 'Mission Control'}
                    </h2>
                    <p className='text-gray-400 font-parker'>{t('dashboard.description')}</p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 mb-4 md:mb-8'>
                    <div className='lg:col-span-2 glass p-4 md:p-8 rounded-2xl md:rounded-3xl group transition-all'>
                        <MobileLazySection label='Predictive Chart' skeletonHeight='250px'>
                            <ChunkErrorBoundary componentName="Predictive Chart" fallback={<SkeletonLoader height="250px" />}>
                                <Suspense fallback={<SkeletonLoader height="250px" />}>
                                    <PredictiveChart />
                                </Suspense>
                            </ChunkErrorBoundary>
                        </MobileLazySection>
                    </div>
                    <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl'>
                        <MobileLazySection label='Economic Calendar' skeletonHeight='200px'>
                            <ChunkErrorBoundary componentName="Economic Calendar" fallback={<SkeletonLoader height="200px" />}>
                                <Suspense fallback={<SkeletonLoader height="200px" />}>
                                    <EconomicCalendar />
                                </Suspense>
                            </ChunkErrorBoundary>
                        </MobileLazySection>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8'>
                    {/* Left Column: Market Intelligence */}
                    <div className='lg:col-span-2 space-y-8'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
                            <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl group hover:border-primary/30 transition-all'>
                                <ChunkErrorBoundary componentName="Trading Signals" fallback={<SkeletonLoader height="150px" />}>
                                    <Suspense fallback={<SkeletonLoader height="150px" />}>
                                        <AITradingSignals />
                                    </Suspense>
                                </ChunkErrorBoundary>
                            </div>

                            <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl group hover:border-primary/30 transition-all'>
                                <div className='flex items-center justify-between mb-6'>
                                    <div className='p-3 rounded-2xl bg-blue-500/10 text-blue-500'>
                                        <Globe size={24} />
                                    </div>
                                    <span className='text-xs font-mono text-blue-500'>GLOBAL_OPS</span>
                                </div>
                                <h3 className='text-xl font-bold text-white mb-2 font-actioness'>Logistics Flow</h3>
                                <p className='text-sm text-gray-500 mb-6 font-parker'>Strategic route monitoring and intermodal status updates.</p>
                                <div className='space-y-4'>
                                    <div className='flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5'>
                                        <span className='text-gray-400 text-sm'>Active Vessels</span>
                                        <div className='font-bold text-white'>12</div>
                                    </div>
                                    <div className='flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5'>
                                        <span className='text-gray-400 text-sm'>Rail Congestion</span>
                                        <div className='text-yellow-500 text-sm font-bold'>Moderate</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl'>
                            <div className='flex items-center justify-between mb-8'>
                                <div className='flex items-center gap-3'>
                                    <div className='p-2 rounded-xl bg-primary/10 text-primary'>
                                        <History size={18} />
                                    </div>
                                    <h3 className='text-xl font-bold text-white font-actioness'>My Trades</h3>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <button className='p-2 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-colors'>
                                        <Filter size={16} />
                                    </button>
                                    <button className='p-2 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-colors'>
                                        <Download size={16} />
                                    </button>
                                    <button className='text-xs font-bold text-primary uppercase tracking-widest hover:gap-2 flex items-center transition-all ml-2'>
                                        Full Ledger <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                            <div className='overflow-x-auto'>
                                <table className='w-full text-left'>
                                    <thead>
                                        <tr className='border-b border-white/10'>
                                            <th className='pb-4 text-xs font-mono text-gray-500 uppercase'>Product</th>
                                            <th className='pb-4 text-xs font-mono text-gray-500 uppercase'>PnL</th>
                                            <th className='pb-4 text-xs font-mono text-gray-500 uppercase'>Status</th>
                                            <th className='pb-4 text-xs font-mono text-gray-500 uppercase text-right'>Updated</th>
                                        </tr>
                                    </thead>
                                    <tbody className='divide-y divide-white/5'>
                                        {mockTrades.map((trade) => (
                                            <tr key={trade.id} className='group'>
                                                <td className='py-4'>
                                                    <div className='flex items-center gap-3'>
                                                        <Package size={16} className='text-primary' />
                                                        <span className='text-sm font-bold text-white'>{trade.product}</span>
                                                    </div>
                                                </td>
                                                <td className={`py-4 text-sm font-mono ${trade.pnl.startsWith('+') ? 'text-primary' : 'text-red-500'}`}>
                                                    {trade.pnl}
                                                </td>
                                                <td className='py-4'>
                                                    <span className='text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white uppercase font-bold tracking-tighter'>
                                                        {trade.status}
                                                    </span>
                                                </td>
                                                <td className='py-4 text-sm text-gray-500 text-right font-mono'>{trade.time}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8'>
                            <ChunkErrorBoundary componentName="Blockchain Ledger" fallback={<SkeletonLoader height="300px" />}>
                                <Suspense fallback={<SkeletonLoader height="300px" />}>
                                    <BlockchainLedger />
                                </Suspense>
                            </ChunkErrorBoundary>
                            <ChunkErrorBoundary componentName="Data Room" fallback={<SkeletonLoader height="300px" />}>
                                <Suspense fallback={<SkeletonLoader height="300px" />}>
                                    <DataRoom />
                                </Suspense>
                            </ChunkErrorBoundary>
                        </div>
                    </div>

                    {/* Right Column: User Quick Access & KPIs */}
                    <div className='space-y-8'>
                        <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl'>
                            <div className='flex items-center justify-between mb-6'>
                                <h3 className='text-xl font-bold text-white font-actioness'>Watchlist</h3>
                                <div className='flex items-center gap-1'>
                                    <button className='p-2 rounded-xl bg-white/5 text-gray-500 hover:text-primary transition-colors'>
                                        <Plus size={14} />
                                    </button>
                                    <div className='p-2 rounded-xl bg-white/5 text-gray-500'>
                                        <Eye size={16} />
                                    </div>
                                </div>
                            </div>
                            <div className='space-y-4'>
                                {watchlist.map((item) => (
                                    <div key={item.name} className='flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group hover:border-primary/20 transition-all cursor-pointer'>
                                        <div className='flex items-center gap-3'>
                                            <Star size={14} className='text-gray-600 group-hover:text-primary transition-colors' />
                                            <div>
                                                <div className='text-sm font-bold text-white'>{item.name}</div>
                                                <div className='text-[10px] text-gray-500 uppercase font-black'>{item.price}</div>
                                            </div>
                                        </div>
                                        <div className={`text-xs font-mono font-bold ${item.trend === 'up' ? 'text-primary' : 'text-red-500'}`}>
                                            {item.change}
                                        </div>
                                    </div>
                                ))}
                                <button className='w-full py-3 rounded-xl border border-dashed border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-primary/30 hover:text-white transition-all'>
                                    + Add Commodity
                                </button>
                            </div>
                        </div>

                        <ChunkErrorBoundary componentName="Compliance Center" fallback={<SkeletonLoader height="250px" />}>
                            <Suspense fallback={<SkeletonLoader height="250px" />}>
                                <ComplianceCenter />
                            </Suspense>
                        </ChunkErrorBoundary>

                        <div className='glass-heavy p-4 md:p-8 rounded-2xl md:rounded-3xl border border-primary/20'>
                            <h3 className='text-xl font-bold text-white mb-6 font-actioness'>Trust Score</h3>
                            <div className='flex flex-col items-center py-6'>
                                <div className='relative w-32 h-32 flex items-center justify-center'>
                                    <svg className='w-full h-full transform -rotate-90'>
                                        <circle cx='64' cy='64' r='58' stroke='currentColor' strokeWidth='8' fill='transparent' className='text-white/5' />
                                        <circle cx='64' cy='64' r='58' stroke='currentColor' strokeWidth='8' fill='transparent' className='text-primary' strokeDasharray='364.4' strokeDashoffset='91.1' />
                                    </svg>
                                    <div className='absolute inset-0 flex flex-col items-center justify-center'>
                                        <span className='text-2xl font-bold text-white font-mono'>75%</span>
                                        <span className='text-[10px] text-gray-500 uppercase font-black'>Score</span>
                                    </div>
                                </div>
                                <p className='mt-6 text-center text-sm text-gray-400 font-parker'>Compliance score is high. Ready for enterprise grade transactions.</p>
                            </div>
                            <div className='grid grid-cols-2 gap-4 mt-4'>
                                <div className='p-4 rounded-2xl bg-white/5 text-center'>
                                    <ShieldCheck size={20} className='mx-auto mb-2 text-primary' />
                                    <span className='text-[10px] font-bold text-white block uppercase tracking-tighter'>Verified</span>
                                </div>
                                <div className='p-4 rounded-2xl bg-white/5 text-center'>
                                    <Zap size={20} className='mx-auto mb-2 text-primary' />
                                    <span className='text-[10px] font-bold text-white block uppercase tracking-tighter'>Fast Track</span>
                                </div>
                            </div>
                        </div>

                        <div className='glass p-4 md:p-8 rounded-2xl md:rounded-3xl'>
                            <h3 className='text-xl font-bold text-white mb-6 font-actioness'>Smart Actions</h3>
                            <div className='space-y-3 font-parker'>
                                <button className='w-full p-4 rounded-2xl bg-primary text-background font-black uppercase tracking-widest text-xs hover:bg-white transition-all'>
                                    Request Market Quote
                                </button>
                                <button className='w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-background transition-all'>
                                    Sync ERP Data
                                </button>
                                <button className='w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-background transition-all'>
                                    Contact Trade Desk
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
