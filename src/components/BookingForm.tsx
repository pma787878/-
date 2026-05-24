import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, Phone, CheckSquare, HelpCircle, ShieldAlert, Award, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface BookingFormProps {
  onBookingSubmit: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
}

export default function BookingForm({ onBookingSubmit }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [leakType, setLeakType] = useState('dripping');
  const [customLeakType, setCustomLeakType] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 - 11:00');
  const [details, setDetails] = useState('');
  const [isInsuranceChecked, setIsInsuranceChecked] = useState(true);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Set default date as tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setPreferredDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const timeSlots = [
    '09:00 - 11:00 (오전 첫 타임 선호)',
    '11:00 - 13:00 (오전/점심 타임)',
    '13:00 - 15:00 (가장 따뜻한 오후)',
    '15:00 - 18:00 (오후 늦은 타임)',
    '18:00 - 20:00 (직장인 퇴근 후 긴급)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !preferredDate) {
      alert('성함, 연락처, 시공 주소, 희망 예약일을 올바르게 기입해 주세요.');
      return;
    }

    onBookingSubmit({
      name,
      phone,
      address,
      leakType,
      customLeakType: leakType === 'other' ? customLeakType : undefined,
      preferredDate,
      preferredTime,
      details: isInsuranceChecked 
        ? `[ 보상 사전 검토 희망 ]\n${details}` 
        : details,
    });

    setSubmittedSuccess(true);
    
    // Clear form
    setName('');
    setPhone('');
    setAddress('');
    setCustomLeakType('');
    setDetails('');
  };

  return (
    <section id="booking-section" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Copywriting / Guarantees list */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs font-bold text-blue-600 tracking-wider bg-blue-50 px-3 py-1.5 rounded-full block w-fit">
                ONLINE RESERVATION & SCHEDULING
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
                망설이는 사이에 <br />아랫집 복구비는 불어납니다. <br />
                <span className="text-blue-600 block">원하는 시간에 맞춰 안심 예약</span>
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                헤이미쉬는 현장 기사님 한 명만 덜렁 찾아와 대충 둘러보는 부실 진단을 거부합니다. 
                첨단 음향 스캔 가젯 장비 일체와 손해사정 코디네이터가 한 팀이 되어 정밀 진단 예약을 맞추어 방문합니다.
              </p>
            </div>

            {/* Service Promises */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-600 mt-0.5">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-950">당일 시간 약속 미준수 시 보증제</h4>
                  <p className="text-xs text-gray-500 mt-0.5">약속한 예약 시간에서 30분 초과 지연 출동 시, 기본 탐지 공임의 10%를 즉시 선할인해 드립니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600 mt-0.5">
                  <CheckSquare className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-950">미탐지 전액 환불 메이지 공약</h4>
                  <p className="text-xs text-gray-500 mt-0.5">최첨단 장비를 동원해서도 누수 원인 포인트를 짚어내지 못한다면 출장비를 일체 받지 않으며 정직하게 퇴출합니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 mt-0.5">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-950">독립 손해사정 연계 상시 프리 패스</h4>
                  <p className="text-xs text-gray-500 mt-0.5">보상 및 특약 사전 해독 가이드가 무료로 진행되며 대행 제정 서류 수수료 전액 본사 귀속 면제 처리됩니다.</p>
                </div>
              </div>
            </div>

            {/* Micro warning indicator */}
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-xs text-amber-800 flex items-start space-x-2">
              <ShieldAlert className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <span>
                <strong>실시간 안심 예약 현황:</strong> 현재 수도권/남부권 당일 예약 승인 대기가 원만합니다. 
                예약 시 담당 엔지니어가 15분 내에 유선 전화를 드려 세부 현장 가전 조언을 먼저 진행합니다.
              </span>
            </div>
          </div>

          {/* Column 2: Booking Form Card with interactive inputs */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-inner" id="interactive-booking">
            
            <AnimatePresence mode="wait">
              {submittedSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-full mx-auto animate-float">
                    <CheckSquare className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold">접수 수수 완료!</span>
                    <h3 className="text-2xl font-black text-gray-950">원스톱 예약이 안전하게 전송되었습니다.</h3>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto">
                      헤이미쉬 예약지원실 및 독립 손해사정 전담 분석관이 배정되었습니다. 
                      입력하신 번호로 <strong>15분 이내</strong>에 전화를 드려 비용 공제 가능 자격을 먼저 브리핑해 올리겠습니다.
                    </p>
                  </div>

                  <div className="bg-white p-4.5 rounded-2xl border border-gray-100 max-w-sm mx-auto text-left text-xs space-y-2">
                    <div className="font-bold text-gray-800">💡 엔지니어 연락 대기 시 필수 지침</div>
                    <ul className="space-y-1 text-gray-500">
                      <li>• 추가 손실 예방을 위해 계량기 밸브를 잠그고 계세요.</li>
                      <li>• 피해 부위 벽면이나 천장을 찍은 사진이 있다면 미리 카카오톡 또는 문자로 받을 수 있게 정돈해 두세요.</li>
                    </ul>
                  </div>

                  <button
                    onClick={() => setSubmittedSuccess(false)}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    새로운 예약 작성하기
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6 text-left"
                >
                  <div className="border-b border-gray-200/60 pb-4 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">헤이미쉬 기사 × 손해사정사 공동 배정 신청</h3>
                      <p className="text-xs text-gray-400">원하시는 일자와 기본 정보를 기재해 예약을 확보하세요.</p>
                    </div>
                  </div>

                  {/* Customer Information Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 flex items-center space-x-1">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        <span>의뢰인 성함 (필수)</span>
                      </label>
                      <input
                        placeholder="성함을 입력하세요"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3 rounded-xl text-xs sm:text-sm transition-all outline-hidden font-medium text-gray-950"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 flex items-center space-x-1">
                        <Phone className="h-3.5 w-3.5 text-slate-400" />
                        <span>휴대폰 연락처 (필수)</span>
                      </label>
                      <input
                        placeholder="예: 010-1234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3 rounded-xl text-xs sm:text-sm transition-all outline-hidden font-medium text-gray-950"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 flex items-center space-x-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>시공 주소지 (필수)</span>
                    </label>
                    <input
                      placeholder="상세 빌라/아파트 동 호수까지 기재해 주세요"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3 rounded-xl text-xs sm:text-sm transition-all outline-hidden font-medium text-gray-950"
                    />
                  </div>

                  {/* Leak Symptom select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">
                      현재 의심되는 증상 대분류
                    </label>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        type="button"
                        onClick={() => setLeakType('dripping')}
                        className={`py-2 px-3 border rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                          leakType === 'dripping'
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white hover:bg-gray-100/50 border-gray-200 text-gray-600'
                        }`}
                      >
                        💧 아랫집에 천장 누수
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeakType('mold')}
                        className={`py-2 px-3 border rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                          leakType === 'mold'
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white hover:bg-gray-100/50 border-gray-200 text-gray-600'
                        }`}
                      >
                        🦠 벽 속 곰팡이/습기
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeakType('water-bill')}
                        className={`py-2 px-3 border rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                          leakType === 'water-bill'
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white hover:bg-gray-100/50 border-gray-200 text-gray-600'
                        }`}
                      >
                        🧾 수도 누진 요금 폭탄
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeakType('other')}
                        className={`py-2 px-3 border rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                          leakType === 'other'
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white hover:bg-gray-100/50 border-gray-200 text-gray-600'
                        }`}
                      >
                        🔍 기타 상세 직접 기술
                      </button>
                    </div>

                    {leakType === 'other' && (
                      <motion.input
                        placeholder="이곳에 간략히 내용을 서술해 주세요."
                        value={customLeakType}
                        onChange={(e) => setCustomLeakType(e.target.value)}
                        className="w-full mt-2 bg-white border border-gray-200 p-3 rounded-lg text-xs outline-hidden"
                      />
                    )}
                  </div>

                  {/* Desired schedule slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>희망 서비스 방문일</span>
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        required
                        className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3 rounded-xl text-xs sm:text-sm text-gray-950 transition-all outline-hidden font-medium"
                      />
                    </div>

                    {/* Preferred Time block selection */}
                    <div className="space-y-1.5 font-sans">
                      <label className="text-xs font-bold text-gray-600 flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>우선 시간 대역 선택</span>
                      </label>
                      
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3.5 rounded-xl text-xs sm:text-sm text-gray-800 transition-all outline-hidden font-medium"
                      >
                        {timeSlots.map((ts, idx) => (
                          <option key={idx} value={ts}>{ts}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Detailed Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">
                      상세 상황 서술 (선택)
                    </label>
                    <textarea
                      placeholder="예: 아랫집 부엌 천장에서 물방울이 맺혀 벽지를 젖게 하고 있으며 어제부터 보일러 물보충이 뜹니다."
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full bg-white border border-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-4 py-3 rounded-xl text-xs sm:text-sm transition-all outline-hidden font-medium text-gray-950"
                    />
                  </div>

                  {/* Free Loss Adjuster checkbox option */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-start space-x-3.5 cursor-pointer" onClick={() => setIsInsuranceChecked(!isInsuranceChecked)}>
                    <input
                      type="checkbox"
                      checked={isInsuranceChecked}
                      onChange={() => {}} // completely controlled by outer box click for comfort
                      className="mt-1 h-4 w-4 text-emerald-600 border-emerald-300 rounded-md focus:ring-emerald-500 focus:ring-offset-0"
                    />
                    <div className="text-left">
                      <span className="text-xs font-bold text-emerald-950 block">독립 손해사정 1:1 보상 사전 검토 서비스 무상 포함</span>
                      <p className="text-[11px] text-emerald-700 leading-normal mt-0.5 font-medium">
                        저희 현장 수수료에서 차감 지원되는 무료 솔루션입니다. 본인 및 배우자가 가입한 손해 실손보험 내 ‘일상생활 배상 책임 한도’ 조회를 제휴 손해사정사의 감사 지원 하에 우선 승인해 드립니다.
                      </p>
                    </div>
                  </div>

                  {/* Submit CTA button with reassuring tagline */}
                  <div className="pt-2 text-center space-y-2">
                    <button
                      type="submit"
                      className="w-full py-4.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:scale-[1.005] transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <span>안심 무료 현장 상담 신청하기</span>
                    </button>
                    <p className="text-[10px] text-gray-400">
                      🛡️ 본사는 개인정보보호법에 의거하여 배정 목적 이외의 마케팅 광고 전화를 유도하지 않으며 안전하게 조수됩니다.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
