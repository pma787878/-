import React from 'react';
import { Phone, MessageSquare, ShieldAlert, Award, Menu, X, Settings } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
  openBookingModal: () => void;
}

export default function Header({ isAdmin, setIsAdmin, openBookingModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="bg-blue-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-blue-200">
              <Award className="h-6 w-6" />
            </span>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-gray-950 font-display block">
                헤이미쉬
              </span>
              <span className="text-[10px] font-medium text-blue-600 block -mt-1 tracking-wider uppercase font-mono">
                Leak & Restore
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <button 
              onClick={() => scrollToSection('why-us')}
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors cursor-pointer"
            >
              브랜드 소개
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors cursor-pointer"
            >
              전문 서비스
            </button>
            <button 
              onClick={() => scrollToSection('insurance')}
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors cursor-pointer"
              id="nav-insurance"
            >
              손해사정 & 보험청구
            </button>
            <button 
              onClick={() => scrollToSection('reviews')}
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors cursor-pointer"
            >
              고객 후기
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Admin toggle button */}
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
                isAdmin 
                  ? 'bg-amber-50 border-amber-200 text-amber-700 shadow-inner' 
                  : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-600'
              }`}
            >
              <Settings className={`h-3.5 w-3.5 ${isAdmin ? 'animate-spin' : ''}`} />
              <span>{isAdmin ? '관리자 모드 On' : '관리자'}</span>
            </button>

            {/* Tel & Kakao */}
            <a
              href="tel:010-8799-6085"
              className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-semibold text-sm shadow-sm"
            >
              <Phone className="h-4 w-4 text-blue-400" />
              <span>010-8799-6085</span>
            </a>

            <a
              href="https://pf.kakao.com/_heimish" // representative placeholder
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center space-x-1.5 px-4 py-2 bg-[#FEE500] text-[#191919] rounded-xl hover:brightness-95 transition-all font-semibold text-sm shadow-xs"
            >
              <MessageSquare className="h-4 w-4 fill-current text-amber-950" />
              <span>카카오톡 문의</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`p-2 rounded-lg border text-xs cursor-pointer ${
                isAdmin 
                  ? 'bg-amber-50 border-amber-200 text-amber-700' 
                  : 'bg-gray-50 border-gray-200 text-gray-500'
              }`}
            >
              <Settings className={`h-4 w-4 ${isAdmin ? 'animate-spin' : ''}`} />
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-gray-100 bg-gray-50 text-gray-600 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-gray-100 bg-white"
        >
          <div className="px-4 pt-2 pb-6 space-y-3 shadow-inner">
            <button
              onClick={() => scrollToSection('why-us')}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-sm"
            >
              🏠 헤이미쉬 소개
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-sm"
            >
              ⚙️ 전문 서비스
            </button>
            <button
              onClick={() => scrollToSection('insurance')}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-sm"
            >
              💼 손해사정 & 보험협업
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-sm"
            >
              ⭐️ 고객 리얼 후기
            </button>

            <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
              <a
                href="tel:010-8799-6085"
                className="flex items-center justify-center space-x-1.5 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-xs"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                <span>전화 연결</span>
              </a>

              <a
                href="https://pf.kakao.com/_heimish"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center space-x-1.5 py-3 bg-[#FEE500] text-[#191919] rounded-xl font-bold text-sm shadow-xs"
              >
                <MessageSquare className="h-4 w-4 fill-current text-amber-950" />
                <span>카카오 문의</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
