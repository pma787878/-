import { Phone, MessageSquare, ShieldCheck, MapPin, Clock, FileText, CalendarRange } from 'lucide-react';

interface FooterProps {
  onStartBooking: () => void;
}

export default function Footer({ onStartBooking }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-24 md:pb-16 text-left relative" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="bg-blue-600 text-white p-2 rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white font-display">
                헤이미쉬 누수탐지 & 피해복구
              </span>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              "당신의 가정을 원래의 아늑함(Heimish)으로 케어합니다." <br />
              첨단 비파괴 장비 검사기법과 건설업 면허 복구팀, 보상 전문가가 함께 만드는 최적의 원스톱 주거 관리 솔루션입니다.
            </p>
          </div>

          {/* Core hours */}
          <div className="space-y-3 col-span-1">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">상담 및 긴급 출동 안내</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li className="flex items-center space-x-2">
                <Clock className="h-3.5 w-3.5 text-blue-500" />
                <span>평일/주말 24시 긴급 출동 대기</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>고객센터: 010-8799-6085</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>카카오 채널: @heimish_leak</span>
              </li>
            </ul>
          </div>

          {/* Legal Partner disclaimer */}
          <div className="space-y-3 col-span-1">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">법률 및 보상 자문 공시</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
              헤이미쉬의 연계 독립 손해사정사는 금융감독원 정식 등록(금감원 사정사 자격 제00000호) 자격 보유 공인 사정사로 공과 사를 정직하게 판단하여 사정의 범위를 규정합니다.
            </p>
          </div>

        </div>

        {/* Corporate Details */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center text-[11px] text-slate-500 gap-6">
          <div className="space-y-1">
            <p>상호명: 주식회사 헤이미쉬종합케어 | 대표자: 이헤임 | 사업자등록번호: 220-88-00000 [건설업 면허 확보 및 면허번호 제2026-서울-001호] </p>
            <p>본사 소호지: 서울특별시 영등포구 여의대로 108, 38층 (여의도동) | 기술연구소: 서울 금천구 가산디지털로 142</p>
            <p>© {currentYear} HEIMISH Leak & Restoration Inc. All rights reserved.</p>
          </div>
          
          <div className="flex space-x-4">
            <a href="#main-header" className="hover:text-white transition-colors">이용약관</a>
            <span className="text-slate-700">|</span>
            <a href="#main-header" className="hover:text-white transition-colors font-semibold">개인정보처리방침</a>
          </div>
        </div>

      </div>

      {/* Persistent Floating Quick Bar (Extremely critical for high conversion in localized services) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-150 py-3 px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex md:hidden justify-between items-center gap-3">
        {/* Tel Call */}
        <a 
          href="tel:010-8799-6085" 
          className="flex-1 bg-slate-950 text-white rounded-xl py-3 text-xs font-black flex items-center justify-center space-x-1.5 transition-all outline-hidden active:scale-95"
          id="mobile-call-link"
        >
          <Phone className="h-4 w-4 text-blue-400" />
          <span>전화 바로 연결</span>
        </a>

        {/* Kakao talk chat */}
        <a 
          href="https://pf.kakao.com/_heimish" 
          target="_blank" 
          referrerPolicy="no-referrer"
          className="flex-1 bg-[#FEE500] text-[#191919] rounded-xl py-3 text-xs font-black flex items-center justify-center space-x-1.5 transition-all outline-hidden active:scale-95"
        >
          <MessageSquare className="h-4 w-4 fill-current text-amber-950" />
          <span>카카오톡 문의</span>
        </a>

        {/* Booking slot */}
        <button 
          onClick={onStartBooking}
          className="p-3 bg-blue-600 text-white rounded-xl transition-all active:scale-95"
          title="간편 상담 예약"
        >
          <CalendarRange className="h-5 w-5" />
        </button>
      </div>

    </footer>
  );
}
