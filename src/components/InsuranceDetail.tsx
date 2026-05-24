import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, Scale, ShieldCheck, FileText, Landmark, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function InsuranceDetail() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: "일상생활배상책임특약이 정확히 무엇이며 정말 누수 보상이 되나요?",
      a: "네, 그렇습니다! 일상생활배상책임특약(일배책)은 본인 혹은 가족이 타인의 신체나 재물에 피해를 주었을 때 발생하는 법적 배상책임을 보장해주는 보험입니다. 누수가 발생해 '아랫집' 천장 도배지를 망가트렸거나 가전제품을 복구해야 하는 상황은 100% 타인의 재물 피해에 해당하므로 정식 보상 범위입니다. 또한 추가 유출을 예방하기 위한 본인 집의 누수 배관 공사 비용(손해방지 비용) 역시 판례에 따라 보상이 가능합니다."
    },
    {
      q: "회사 전속 손해사정사와 '독립 손해사정사'의 차이는 무엇인가요?",
      a: "보험회사가 지정하여 파견한 고용 손해사정인은 보험회사의 이익을 우선하여 배상액을 '최소화' 또는 '지급 거절'하는 논리를 찾는 경우가 많습니다. 반면 헤이미쉬가 연계한 독립 손해사정사는 오직 '국민(소비자)' 편에서 실질적인 피해액과 굴착 복원 비용을 엄격히 계측하고 법적 근거를 제출하여 고객이 단 1원의 보상금도 부당하게 삭감당하지 않도록 일하므로, 지급률 유지가 월등하게 높습니다."
    },
    {
      q: "자가가 아니라 전세/월세 세입자인데도 보험 처리가 가능합니까?",
      a: "보통 기본 누수 탐지나 배관 자체의 수선 의무는 임대인(집주인)에게 있습니다. 이 경우 임대인이 보유하고 있는 '화재보험 내 배상책임특약' 또는 '임대인배상책임특약'을 활용해 아랫집과 윗집 공사비를 처리해야 합니다. 임대인분께서 보험이 없다고 난처해 하시는 경우에도 저희 손해사정 연계팀이 합의 중재 및 임대차 특약 법리와 결부하여 신속하게 조율해 드릴 수 있습니다."
    },
    {
      q: "공사대금 청구와 서류 접수까지 얼마나 걸리며, 제가 해야 하는 일은 뭔가요?",
      a: "고객님이 하실 일은 처음에 보유한 가입 보험사 목록을 알려주시는 것뿐입니다. 이후의 누수 탐지 기술소견서, 상세 현장사진대지, 공사 자재 소요 영수증, 아랫집 가구주 확인서, 손해배상 정밀 손해조사의견서 일체는 헤이미쉬와 독립손해사정 연계팀이 전산으로 자동 완비하여 대행 청구합니다. 대개 공사 완료 후 영업일 기준 5~10일 이내에 원스톱으로 환급금 지급이 실행됩니다."
    }
  ];

  return (
    <section id="insurance" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold rounded-full">
              <Scale className="h-3.5 w-3.5" />
              <span>왜 ‘독립’ 손해사정사일까요?</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
              보상 누수 걱정 차단! <br />
              대기업 보험사를 상대하는 가장 강력한 무기
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              누수를 아는 설비 기사는 보상 전문 지식이 부족해 보험 청구 서류에 허점을 남깁니다. 
              보험사는 이를 빌미로 도배 마감 비용을 깎거나 자기부담금을 늘리죠. 
              헤이미쉬는 <span className="font-semibold text-gray-950 underline decoration-blue-600 decoration-2">독립 손해사정사와 협업</span>하여 
              고객님이 정당하게 누려야 할 실비 그대로 완벽 입증하여 지급받도록 보호합니다.
            </p>
          </div>
          <div className="lg:col-span-5 bg-slate-50 border border-gray-100 p-6 rounded-3xl">
            <div className="text-center space-y-2">
              <div className="text-emerald-600 text-2xl font-black">자체 통계 결과</div>
              <div className="text-4xl font-black text-slate-900">96.4%</div>
              <p className="text-xs text-gray-400">
                헤이미쉬 의뢰건 중 피해 배상책임 보험 가입 고객의 실비 환급 성공률 (평균 보상 규모 280만 원)
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Default Company Case */}
          <div className="bg-gray-50 border border-gray-200/60 rounded-3xl p-6 sm:p-8 space-y-6 relative opacity-85">
            <div className="absolute top-4 right-4 bg-gray-200 text-gray-600 px-3 py-1 text-xs font-bold rounded-lg">
              일반 보급형 업체
            </div>
            
            <h3 className="text-lg font-bold text-gray-800">단순 탐지 배관 수리만 하는 곳</h3>
            
            <ul className="space-y-4 text-xs sm:text-sm text-gray-500">
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-extrabold mt-0.5">✕</span>
                <span>전문 도배나 피해 복구가 불가능해 인테리어 도배사를 별도로 직접 구해야 함.</span>
              </li>
              <li className="flex items-start space-x-2.5 font-normal">
                <span className="text-rose-500 font-extrabold mt-0.5">✕</span>
                <span>보험사 청구용 전문 일지 미작성. 간이 영수증만 끊어주어 서류 미비로 지급 거절되기 일쑤.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-extrabold mt-0.5">✕</span>
                <span>보험사 손해사정인이 찾아와 윗집 배관공사를 보상 항목에서 제외해도 대처 수단 없음.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-extrabold mt-0.5">✕</span>
                <span>아랫집 입주민과의 감정 조율 및 보상 합의를 전적으로 집주인이 중간에서 직접 참아야 함.</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-xs mt-4">
              <span className="font-semibold text-gray-400">총 고객 지출 비용</span>
              <span className="font-bold text-rose-600 text-base">공사비 전액 + 아랫집 합의금 (수백만 원 대)</span>
            </div>
          </div>

          {/* Heimish Premium Case */}
          <div className="bg-blue-50/60 border-2 border-blue-200 rounded-3xl p-6 sm:p-8 space-y-6 relative shadow-lg shadow-blue-500/5">
            <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 text-xs font-bold rounded-lg shadow-sm">
              헤이미쉬 안심 원스톱
            </div>
            
            <h3 className="text-lg font-bold text-blue-900 flex items-center space-x-2">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <span>헤이미쉬 × 독립 손해사정사 프로그램</span>
            </h3>
            
            <ul className="space-y-4 text-xs sm:text-sm text-gray-700 font-medium">
              <li className="flex items-start space-x-2.5">
                <span className="text-blue-600 font-extrabold mt-0.5">✓</span>
                <span>공사 즉시 전문 도배 건조 장비 투입 및 자체 마감으로 이중 지출 차단.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-blue-600 font-extrabold mt-0.5">✓</span>
                <span>공인 기술 자료, 디지털 장비 성적서, 상세 영수증 패키지를 손해사정사가 직접 완성.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-blue-600 font-extrabold mt-0.5">✓</span>
                <span>대기업 보험사의 감액 청구 압박에 손해조사의견서를 공식 발행하여 100% 한도 배상 소명.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-blue-600 font-extrabold mt-0.5">✓</span>
                <span>손해사정사가 법률 대리 검토를 협업하여 아랫집 피해자와의 마찰 없이 정중하게 보상 종결.</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-blue-100 flex justify-between items-center text-xs mt-4">
              <span className="font-bold text-blue-800">최종 체감 보상 정산</span>
              <span className="font-extrabold text-blue-700 text-lg">자기부담금 0원 ~ 최소공제 제외 전액 본사 보상</span>
            </div>
          </div>

        </div>

        {/* Claim Procedure Sequence */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 mb-16 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-400 tracking-wider font-mono">STEP-BY-STEP FLOW</span>
            <h3 className="text-2xl sm:text-3xl font-black">한 장의 사진만 첨부하면 완료되는 보상 케어</h3>
            <p className="text-slate-400 text-xs sm:text-sm">귀찮고 어려운 청약 검토는 전부 저희가 해드립니다.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            
            <div className="space-y-2.5 text-left bg-slate-800/50 p-5 rounded-2xl border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">01</div>
              <h4 className="font-bold text-sm text-slate-100">우선 예약 & 당일 출동</h4>
              <p className="text-xs text-slate-400">자가 자가진단 및 온라인 캘린더 예약을 통해 담당자가 당일 출동합니다.</p>
            </div>

            <div className="space-y-2.5 text-left bg-slate-800/50 p-5 rounded-2xl border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">02</div>
              <h4 className="font-bold text-sm text-slate-100">보험 분석 & 서류 기안</h4>
              <p className="text-xs text-slate-400">현장 탐지와 동시에 독립 손해사정 연계팀이 보험 가입 여부 및 한도를 조회 분석합니다.</p>
            </div>

            <div className="space-y-2.5 text-left bg-slate-800/50 p-5 rounded-2xl border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">03</div>
              <h4 className="font-bold text-sm text-slate-100">복구 시공 & 소견서 완성</h4>
              <p className="text-xs text-slate-400">친환경 복구 인테리어 시공 후 시각 자료 및 공학 소견서 영수증 일체를 전산 완료합니다.</p>
            </div>

            <div className="space-y-2.5 text-left bg-slate-800/50 p-5 rounded-2xl border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-xs font-bold text-white">04</div>
              <h4 className="font-bold text-sm text-slate-100">환급 실행 (환수 승인)</h4>
              <p className="text-xs text-slate-400">손해사정서 일괄 접수 후 평균 1주일 이내 고객님 계좌로 안전하게 보상금이 입금 완료됩니다.</p>
            </div>

          </div>
        </div>

        {/* Brand FAQ */}
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">도움이 되는 보험 누수 Q&A</h3>
            <p className="text-xs text-gray-500 mt-1">자주 질문하시는 핵심 보상 꿀팁들을 확인해 보세요.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-gray-50 hover:bg-gray-100/70 border border-gray-100 rounded-2xl transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4.5 px-6 text-left flex justify-between items-center font-bold text-xs sm:text-sm text-gray-900 cursor-pointer"
                >
                  <div className="flex items-center space-x-2.5 pr-4">
                    <span className="text-blue-600 font-extrabold">Q.</span>
                    <span>{faq.q}</span>
                  </div>
                  {activeFaq === idx ? (
                    <ChevronUp className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pb-5 px-6 border-t border-gray-200/50 pt-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2"
                  >
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
