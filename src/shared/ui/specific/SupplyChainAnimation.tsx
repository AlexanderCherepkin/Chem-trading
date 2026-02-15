import { motion } from 'framer-motion';
import { Factory, MapPin, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

export default function SupplyChainAnimation() {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      icon: Factory,
      title: t('animation.processing'),
      desc: t('animation.processing_desc'),
      color: 'text-primary',
      glow: 'shadow-[0_0_20px_#39FF14]',
      stroke: '#39FF14',
    },
    {
      id: 2,
      icon: MapPin,
      title: t('animation.logistics'),
      desc: t('animation.logistics_desc'),
      color: 'text-blue-400',
      glow: 'shadow-[0_0_20px_#3b82f6]',
      stroke: '#3b82f6',
    },
    {
      id: 3,
      icon: Globe,
      title: t('animation.delivery'),
      desc: t('animation.delivery_desc'),
      color: 'text-primary',
      glow: 'shadow-[0_0_20px_#39FF14]',
      stroke: '#39FF14',
    },
  ];

  return (
    <div className='relative w-full py-20 overflow-hidden'>
      {/* Background Elements */}
      <div className='absolute inset-0 bg-transparent'>
        <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]' />
      </div>

      <div className='container mx-auto px-4 relative z-10'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-12 relative'>

          {/* Connecting Circuit Line (Desktop) */}
          <div className='hidden md:block absolute top-[88px] left-0 w-full h-1 bg-white/5 rounded-full overflow-hidden'>
            <motion.div
              className='h-full bg-gradient-to-r from-primary via-blue-500 to-primary w-full'
              initial={{ x: '-100%' }}
              whileInView={{ x: '100%' }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className='relative flex flex-col items-center text-center group w-full md:w-1/3'
              onMouseEnter={() => setActiveStep(step.id)}
              onMouseLeave={() => setActiveStep(null)}
            >
              {/* Number Backdrop */}
              <div className='absolute -top-20 text-[120px] font-black text-white/5 select-none font-actioness transition-colors duration-500 group-hover:text-white/10'>
                0{step.id}
              </div>

              {/* Node Point */}
              <div className={`relative w-44 h-44 rounded-full flex items-center justify-center mb-8 transition-all duration-500 ${activeStep === step.id ? 'scale-110' : 'scale-100'}`}>
                {/* Outer Ring */}
                <div className={`absolute inset-0 rounded-full border border-white/10 group-hover:border-white/20 transition-colors bg-[#0D1117]/80 backdrop-blur-sm z-10`} />

                {/* Spinning Gradient Ring */}
                <div className={`absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-transparent to-${index === 1 ? 'blue-500' : 'primary'}/50 animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0`} />

                {/* Icon Container */}
                <div className={`relative z-20 w-24 h-24 rounded-2xl bg-[#0D1117] flex items-center justify-center border border-white/10 group-hover:border-${index === 1 ? 'blue-500' : 'primary'}/50 transition-colors shadow-2xl`}>
                  <step.icon className={`w-10 h-10 ${step.color} transition-transform duration-300 group-hover:scale-110`} />
                </div>

                {/* Connecting Dots (Decor) */}
                <div className='absolute -inset-4 border border-dashed border-white/10 rounded-full animate-reverse-spin opacity-30' />
              </div>

              {/* Content */}
              <div className={`relative z-20 p-6 rounded-2xl border border-white/5 bg-[#0D1117]/50 backdrop-blur-md transition-all duration-300 ${activeStep === step.id ? 'bg-[#0D1117]/80 border-white/10 translate-y-2' : ''}`}>
                <h3 className={`text-2xl font-bold font-actioness mb-3 uppercase tracking-wide ${step.color}`}>
                  {step.title}
                </h3>
                <p className='text-gray-400 font-parker leading-relaxed min-h-[3rem]'>
                  {step.desc}
                </p>

                {/* Mobile Connector Line */}
                {index < steps.length - 1 && (
                  <div className="md:hidden absolute -bottom-12 left-1/2 w-0.5 h-12 bg-gradient-to-b from-white/10 to-transparent" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Global Status Bar */}
      <div className='container mx-auto px-4 mt-20 border-t border-white/5 pt-8 flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <div className='w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_#39FF14]' />
          <span className='font-mono text-xs text-primary/80 uppercase tracking-widest'>{t('animation.status')}</span>
        </div>
        <div className='hidden md:flex items-center gap-2 text-white/20 text-xs font-mono'>
          <span>ID: 8492-BX</span>
          <span>//</span>
          <span>LAT: 43.23</span>
          <span>//</span>
          <span>LON: 76.88</span>
        </div>
      </div>

    </div>
  );
}
