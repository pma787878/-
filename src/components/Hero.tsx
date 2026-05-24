import { Award, ShieldCheck, HeartHandshake, CheckCircle2, ChevronRight, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import heroBgImage from '../assets/images/hero_cobalt_asphalt_texture_1779639176889.png';

interface HeroProps {
  onStartBooking: () => void;
  onReadInsurance: () => void;
}

export default function Hero({ onStartBooking, onReadInsurance }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative bg-[#fcfcfd] pt-12 pb-24 md:py-32 overflow-hidden text-slate-800 border-b border-slate-100">
      
      {/* Subtly Textured Background Overlay with smooth mouse parallax shift */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
        style={{
          x: mousePos.x * -20,
          y: mousePos.y * -20,
        }}
      >
        <img
          src={heroBgImage}
          alt="Cobalt blue premium concrete wall texture"
          className="w-full h-full object-cover scale-110 opacity-[0.35] mix-blend-multiply"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant gradient overlays to blend the asphalt textures seamlessly into the page */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/25 via-[#fcfcfd]/75 to-[#fcfcfd]/90" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-[#fcfcfd]" />
      </motion.div>

      {/* Dynamic Interactive Sonar Tracking Beam following the client's mouse position */}
      <motion.div
        className="absolute pointer-events-none rounded-full blur-[90px] opacity-25 z-0"
        style={{
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(37,99,235,0.4) 0%, rgba(6,182,212,0.15) 60%, transparent 100%)',
          left: `calc(50% + ${mousePos.x * 110}%)`,
          top: `calc(50% + ${mousePos.y * 110}%)`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Micro-interactive floating sonar beacons */}
      <motion.div
        animate={{ y: [0, -10, 0], x: [0, 6, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        className="absolute top-[18%] left-[8%] w-3 h-3 bg-blue-500 rounded-full blur-[1px] z-10"
      />
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[28%] left-[22%] w-3.5 h-3.5 bg-blue-600 rounded-full blur-[2px] z-10"
      />
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, -6, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 2.5 }}
        className="absolute top-[32%] right-[32%] w-4 h-4 bg-indigo-500 rounded-full blur-[3px] z-10"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copywriting Block */}
          <div className="lg:col-span-7 space-y-8 text-left animate-fade-in">
            
            {/* Tag / Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200/60 px-4 py-2 rounded-full shadow-[0_2px_10px_rgba(37,99,235,0.04)]"
            >
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-950 tracking-tight">전문 건설업 등록 | 독립 손해사정사 연계 공식 협력사</span>
            </motion.div>

            {/* Core Persuasive Copywriting */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
              >
                누수 탐지부터 <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-600 drop-shadow-[0_1px_2px_rgba(37,99,235,0.05)]">
                  피해 복구 인테리어
                </span>
                까지, <br className="hidden sm:inline" />
                보험금 청구로 <span className="text-emerald-600 font-extrabold underline decoration-emerald-200 underline-offset-4 decoration-2">자기부담금 0원</span> 도전!
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal"
              >
                "집이 주는 아늑함(<span className="font-semibold text-slate-900">헤이미쉬</span>), 다시 돌려드립니다." <br />
                복잡한 아랫집 도배 복구, 까다로운 손해 보상 절차 때문에 불안하시죠? <br />
                업계 유일 <span className="font-semibold text-blue-700 bg-blue-50/80 border border-blue-100 px-2 py-0.5 rounded shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">독립 손해사정사와의 1:1 전담 매칭</span>을 통해 복잡한 보험 청구는 프리패스, 비용 부담은 최소화합니다.
              </motion.p>
            </div>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onStartBooking}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-bold text-base shadow-lg shadow-blue-500/15 transition-all text-center flex items-center justify-center space-x-2 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                id="btn-hero-booking"
              >
                <span>원하는 날짜/시간 우선예약</span>
                <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onReadInsurance}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 shadow-sm rounded-2xl font-bold text-base transition-all text-center flex items-center justify-center space-x-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <HeartHandshake className="h-5 w-5 text-emerald-600" />
                <span>손해사정 협업보험 상담</span>
              </button>
            </motion.div>

            {/* Core Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 max-w-md"
            >
              <div>
                <span className="block text-2xl font-black text-slate-900 font-display">99.8%</span>
                <span className="block text-xs text-slate-500 font-medium">실제 누수 발견 성공률</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-blue-600 font-display">4,500회+</span>
                <span className="block text-xs text-slate-500 font-medium">누수 해결 & 도배 복구</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-emerald-600 font-display">0원</span>
                <span className="block text-xs text-slate-500 font-medium">보험 적용 시 자부담 최소화</span>
              </div>
            </motion.div>

          </div>

          {/* Emotional & Professional Card Panel */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10 bg-white/90 border border-slate-200/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-900/5 space-y-6 text-slate-800 hover:border-blue-500/15 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <span className="inline-block bg-rose-50 text-rose-600 border border-rose-100 rounded-lg px-2.5 py-1 text-xs font-bold">
                  ⚠️ 긴급 상황인가요?
                </span>
                <a 
                  href="tel:010-8799-6085" 
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-xs font-bold animate-pulse"
                >
                  <PhoneCall className="h-3 w-3" />
                  <span>24시 긴급상담 직통</span>
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  아랫집 천장에서 물이 새고 있다면?
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  당황하지 마시고 원인 차단부터 보상 청구까지 순서대로 해결해 드립니다.
                </p>
              </div>

              {/* Seamless Steps with Micro copy */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center text-xs font-extrabold">1</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">당일 급속 정밀 누수탐지</h4>
                    <p className="text-xs text-slate-550 text-slate-500">배관 음파청음기, 열화상, 가스식 종합 탐지로 1cm 미세 점 탐색</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center text-xs font-extrabold">2</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">도배·바닥 원스톱 피해복구</h4>
                    <p className="text-xs text-slate-550 text-slate-500">피해 가구 합의 대행 및 전문 마감 시공으로 원상 복구 완료</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center text-xs font-extrabold">3</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">독립 손해사정 협력 보험 솔루션</h4>
                    <p className="text-xs text-slate-550 text-slate-500">손해사정사가 서류 검토 및 비용 손실액 증빙 제출을 직할 지원</p>
                  </div>
                </div>
              </div>

              {/* Immediate Booking Button snippet */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-slate-500 font-medium">평균 대기 시간</span>
                  <span className="text-emerald-600 font-extrabold">당일 2시간 이내 출동 가능</span>
                </div>
                <button
                  onClick={onStartBooking}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-900/5 cursor-pointer text-center"
                >
                  원하는 일시 간편 예약 캘린더 열기
                </button>
              </div>

            </motion.div>

            {/* Behind Graphics - slow rotating sonar/target radar ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 45, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[114%] h-[114%] border border-dashed border-blue-200/50 rounded-full pointer-events-none -z-1" 
            />
          </div>

        </div>
      </div>
    </section>
  );
}
