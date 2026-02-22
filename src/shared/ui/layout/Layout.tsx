import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { lazy, Suspense } from 'react';

const PersonalAIAssistant = lazy(() => import('../specific/PersonalAIAssistant'));

export default function Layout() {
  return (
    <div className='flex flex-col min-h-screen bg-background text-gray-100 relative overflow-hidden font-dayleen'>
      {/* Background Mesh/Gradient */}
      <div className='fixed inset-0 z-0 pointer-events-none'>
        <div className='absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] mix-blend-screen' />
        <div className='absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen' />
      </div>

      <Header />
      <main className='flex-grow relative z-10 pt-[80px] md:pt-[124px]'>
        <Outlet />
      </main>

      <Footer />
      <Suspense fallback={null}>
        <PersonalAIAssistant />
      </Suspense>
    </div>
  );
}
