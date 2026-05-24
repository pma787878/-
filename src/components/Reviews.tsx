import React, { useState } from 'react';
import { Star, Shield, Award, HelpCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Review } from '../types';

export default function Reviews() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const initialReviews: Review[] = [
    {
      id: "rev1",
      name: "김민재 님 (임대인)",
      location: "마포구 아현동 아파트",
      rating: 5,
      leakType: "dripping",
      content: "세입자 분이 새벽에 아래층 주방 둥근 천장에서 물방울이 떨어진다고 전화와서 진짜 막막했습니다. 급하게 헤이미쉬에 당일 예약했는데 2시간만에 방문하셔서 냉수 배관 삼출 확인하셨고, 도배작업까지 자사 인테리어팀이 한 번에 해주셨네요. 특히 손해사정사님이 임대인배상책임 서류 완벽히 정리해주셔서 제 생돈은 전혀 안 들었습니다! 최고의 서비스입니다.",
      insuranceCovered: true,
      date: "2026-05-18"
    },
    {
      id: "rev2",
      name: "이지연 님 (실거주)",
      location: "분당구 정자동 주택",
      rating: 5,
      leakType: "water-bill",
      content: "저번 달 수도세가 평소보다 15만원 더 많이 나왔어요. 원인불명이어서 보일러 난방 분배기를 보라고 하더군요. 검사를 받아보니 미세 균열이 여러개였어요. 타사에서는 바닥을 전부 다 뜯어야 한다며 몇백을 부르던데, 헤이미쉬는 최첨단 음향 추적기로 딱 균열 부위 타일 2개만 뜯고 바로 잡았습니다. 덕택에 화장실 전체 공사 할 뻔한거 수십만원에 마쳤습니다.",
      insuranceCovered: true,
      date: "2026-05-12"
    },
    {
      id: "rev3",
      name: "박동근 님 (실거주)",
      location: "용산구 이촌동 빌라",
      rating: 5,
      leakType: "mold",
      content: "안방 장롱 뒤를 열었눈데 흰색 곰팡이랑 얼룩이 온통 가득해서 깜짝 놀랐습니다. 습기 결로인줄 알았는데 누수 전문가가 전용 열화상 카메라로 스캔을 해주시니 벽 내측 파이프에서 번지던 삼출 누수였더군요. 곰팡이 방조 코팅부터 향균 도배지 마감까지 당일 원스톱으로 마쳐서 아늑한 감성 다시 찾았습니다. 보상 대행도 정말 친절했습니다.",
      insuranceCovered: true,
      date: "2026-04-29"
    }
  ];

  const filteredReviews = selectedCategory === 'all' 
    ? initialReviews 
    : initialReviews.filter(r => r.leakType === selectedCategory);

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 tracking-wider bg-blue-50 px-3 py-1.5 rounded-full uppercase">
            Customer Case Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
            실제 백퍼센트 내돈내산 고객 리얼 수기
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            누수로 인해 지치고 예민해진 마음에 평화와 만족을 되찾아 드렸습니다. <br />
            실제 가구주 분들께서 직접 체험하신 보상 대금 해결과 완벽 공사 후기를 그대로 전해드립니다.
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {[
              { id: 'all', label: '전체 고객 후기' },
              { id: 'dripping', label: '💧 아랫집 천장 누수' },
              { id: 'water-bill', label: '🧾 수도 요금 폭증' },
              { id: 'mold', label: '🦠 가구/벽지 곰팡이' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-4.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredReviews.map((review) => (
            <div 
              key={review.id}
              className="bg-gray-50/50 border border-gray-100 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating & Insurance badge */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {review.insuranceCovered && (
                    <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg px-2 py-0.5 text-[10px] font-bold">
                      <Shield className="h-3 w-3" />
                      <span>자기부담 0원 종결</span>
                    </span>
                  )}
                </div>

                {/* Content */}
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-normal">
                  "{review.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-gray-100 flex justify-between items-end mt-6">
                <div className="text-left">
                  <div className="text-xs font-bold text-gray-900">{review.name}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{review.location}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 font-mono block">{review.date}</span>
                  <span className="text-[10px] text-blue-600 font-bold block mt-0.5">
                    {review.leakType === 'dripping' ? '천장누수케어' : review.leakType === 'mold' ? '방습/향균도배' : '수도요금감진'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Security / Liability Insurances trust partners display */}
        <div className="mt-14 pt-8 border-t border-gray-100">
          <p className="text-[11px] font-bold text-gray-400 tracking-wider uppercase text-center mb-6">
            손해사정 연계 증빙 실비 청구 가능 대표 보험사 목록
          </p>
          <div className="flex flex-wrap gap-4 items-center justify-center opacity-60 text-xs font-semibold text-gray-500">
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">Samsung Fire • 삼성화재</span>
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">Hyundai Marine • 현대해상</span>
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">KB Insurance • KB손해보험</span>
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">DB Insurance • DB손해보험</span>
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">Meritz Fire • 메리츠화재</span>
            <span className="px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl">Hanwha General • 한화손해</span>
          </div>
        </div>

      </div>
    </section>
  );
}
