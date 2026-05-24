import { Search, Home, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const serviceList = [
    {
      icon: Search,
      badge: '원인 완벽 추적',
      title: '첨단 장비 정밀 누수탐지',
      description: '단순히 ‘감’에 의존하지 않습니다. 초미세 음파 청음기, 열화상 감지, 친환경 가스식 추적 탐지를 병행하여, 보이지 않는 벽 속 한 방울까지 굴착을 최소화하고 찾아냅니다.',
      features: [
        '최신 유선·무선 디지털 청음식 지향 탐지',
        '미세 누수용 헬륨-수소 혼합가스 추적법',
        '수분 포화도 및 냉 온수 배관 열화상 진단',
        '불필요한 파쇄나 바닥 철거 원천 방지'
      ],
      color: 'blue'
    },
    {
      icon: Home,
      badge: '감쪽같은 마감',
      title: '인테리어 전문가의 피해복구',
      description: '누수 지점을 고친 후, 축축해져 곰팡이가 피어오르는 도배지와 마루는 복구의 큰 과제입니다. 헤이미쉬는 전문 도배·인테리어팀이 즉각 투입되어, 원래보다 더 세련되고 깨끗한 공간으로 복원해 드립니다.',
      features: [
        '콘크리트 습기 가열 및 살균 건조 드라이 공정',
        '곰팡이 재발 방지 전문 방습 약품 코팅',
        '친환경 실크/합지 최고급 도배 마감',
        '걸레받이, 등기구, 몰딩 정밀 맞춤 목공 복구'
      ],
      color: 'emerald'
    },
    {
      icon: Shield,
      badge: '자기부담 0원 솔루션',
      title: '독립 손해사정사 전담 매칭',
      description: '손해배상 보험 청구는 증빙 서류와 입증 책임의 싸움입니다. 대다수 고객들이 몰라서 못 받는 보상금을 헤이미쉬 협약 독립 손해사정사가 1:1로 직접 청구서를 감리하여 원상복구 비용의 90%~100% 한도 보상을 대행합니다.',
      features: [
        '‘일상생활배상책임보험’ 증권 즉각 해독 솔루션',
        '손해사정사의 공신력 있는 누수공사 기술의견서',
        '과실 책임 소재 및 보상 제외 항목 사전 대면 조율',
        ' downstairs 피해자 보상 및 공공 배관 책임 규명 지원'
      ],
      color: 'indigo'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full"
          >
            HEIMISH SERVICE INTEGRATION
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950"
          >
            탐지 작업부터 원스톱 인테리어 마감, <br className="hidden sm:inline" />
            협약 손해사정사의 보험 처리까지 단 한 번에!
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            기존에는 누수 탐지사, 인테리어 도배사, 그리고 보험 담당자까지 직접 따로 알아보시느라 힘드셨죠?<br />
            헤이미쉬는 각 영역의 공인된 최고의 파트너들이 결합하여 원스톱 패키지로 고객의 스트레스를 제로로 만듭니다.
          </motion.p>
        </div>

        {/* Services Bento Grid style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            
            // Setup dynamic styling based on colors
            const badgeClasses = 
              service.color === 'blue' ? 'bg-blue-50 text-blue-700 border-blue-100' :
              service.color === 'emerald' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
              'bg-indigo-50 text-indigo-700 border-indigo-100';

            const iconBgClasses = 
              service.color === 'blue' ? 'bg-blue-600 text-white' :
              service.color === 'emerald' ? 'bg-emerald-600 text-white' :
              'bg-indigo-600 text-white';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <span className={`inline-block px-3 py-1 font-semibold text-xs border rounded-lg ${badgeClasses}`}>
                      {service.badge}
                    </span>
                    <span className={`p-3 rounded-2xl ${iconBgClasses} shadow-md`}>
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-3 mb-6">
                    <h3 className="text-xl font-bold tracking-tight text-gray-900">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="border-t border-gray-50 pt-5 mt-auto">
                  <span className="text-[11px] font-bold text-gray-400 block mb-3 uppercase tracking-wider">포함 핵심 기술/지원</span>
                  <ul className="space-y-2.5">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2 text-xs text-gray-700 font-medium">
                        <CheckCircle2 className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                          service.color === 'blue' ? 'text-blue-600' :
                          service.color === 'emerald' ? 'text-emerald-600' :
                          'text-indigo-600'
                        }`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            );
          })}
        </div>



      </div>
    </section>
  );
}
