import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import InsuranceDetail from './components/InsuranceDetail';
import BookingForm from './components/BookingForm';
import Reviews from './components/Reviews';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import { Booking } from './types';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Hydrate booking list from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('heimish_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse preserved bookings:', err);
      }
    } else {
      // Default placeholder bookings so admin looks fully functional out-of-the-box!
      const initialSeed: Booking[] = [
        {
          id: "m-1",
          name: "이강인",
          phone: "010-9876-5432",
          address: "서울시 영등포구 선유로 15길 10, 푸르지오 아파트 203동 1404호",
          leakType: "dripping",
          preferredDate: "2026-05-26",
          preferredTime: "09:00 - 11:00 (오전 첫 타임 선호)",
          details: "[자가진단 결과 연계] 아랫집 화장실 천장에서 변색 및 한방울씩 삼출됨. 메리츠화재 일상생활배상 가입되어 있음.",
          createdAt: "2026-05-24 10:15:30",
          status: "pending",
          adminNotes: "접수 즉시 서울 영등포 담당 이종하 팀장 배정 예정. 보상한도 정밀 스크리닝 의뢰 완료."
        },
        {
          id: "m-2",
          name: "박세리",
          phone: "010-1234-9876",
          address: "경기 용인시 기흥구 기흥로 54, 빌라 202호",
          leakType: "water-bill",
          preferredDate: "2026-05-27",
          preferredTime: "13:00 - 15:00 (가장 따뜻한 오후)",
          details: "자가진단 점수 80% 긴급 위험. 수도 요금이 저번 달 대비 18만원이나 폭증하였으나 가구 내 물샘 육안상 발견 안 됨. 탐지 출동 필요.",
          createdAt: "2026-05-24 12:40:11",
          status: "confirmed",
          adminNotes: "기술 이사 배정. 계량기 별침 회전 지속 확인 수립. 청음 가스 탐지 병행."
        }
      ];
      setBookings(initialSeed);
      localStorage.setItem('heimish_bookings', JSON.stringify(initialSeed));
    }
  }, []);

  const handleBookingSubmit = (newBooking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const fresh: Booking = {
      ...newBooking,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: 'pending',
    };

    const updated = [fresh, ...bookings];
    setBookings(updated);
    localStorage.setItem('heimish_bookings', JSON.stringify(updated));
  };

  const handleUpdateStatus = (id: string, status: 'pending' | 'confirmed' | 'cancelled') => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    setBookings(updated);
    localStorage.setItem('heimish_bookings', JSON.stringify(updated));
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, adminNotes: notes } : b);
    setBookings(updated);
    localStorage.setItem('heimish_bookings', JSON.stringify(updated));
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('heimish_bookings', JSON.stringify(updated));
  };

  // Add a fully-featured test template
  const handleAddTestBooking = () => {
    const randomNames = ['최수연', '정지훈', '서현우', '한지민'];
    const randomPhones = ['010-4455-6677', '010-8899-0011', '010-1111-2222', '010-3333-4444'];
    const randomAddresses = [
      '인천 부평구 주안로 33동 102호',
      '서울 서초구 사임당로 85, 남광 아파트',
      '경기 수원시 권선구 효원로 29',
      '서울 마포구 공덕 현대홈타운 104동'
    ];
    const types = ['dripping', 'mold', 'water-bill', 'other'];

    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

    const seed: Booking = {
      id: `bk-test-${Date.now()}`,
      name: pick(randomNames),
      phone: pick(randomPhones),
      address: pick(randomAddresses),
      leakType: pick(types),
      preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().substring(0, 10),
      preferredTime: '11:00 - 13:00 (오전/점심 타임)',
      details: '[자동 생성된 테스트 시뮬레이션 데이터] 아랫집 벽지에 곰팡이가 피고 눅눅하다고 연락이 와서 실비 지원되는 독립 손해사정 1:1 진단 서비스를 요청합니다.',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: 'pending'
    };

    const updated = [seed, ...bookings];
    setBookings(updated);
    localStorage.setItem('heimish_bookings', JSON.stringify(updated));
  };

  const startBookingScroll = () => {
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollInsurance = () => {
    const element = document.getElementById('insurance');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-800 bg-[#fefefe] selection:bg-blue-100 selection:text-blue-800">
      
      {/* Header Panel */}
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        openBookingModal={startBookingScroll} 
      />

      <main className="pb-16 flex flex-col">
        
        {/* Hero Section */}
        <Hero 
          onStartBooking={startBookingScroll}
          onReadInsurance={scrollInsurance}
        />

        {/* Brand Services Block */}
        <Services />

        {/* High Persuasive Loss-Adjustment Insurance Detail */}
        <InsuranceDetail />

        {/* Step-by-Step interactive booking scheduler */}
        <BookingForm 
          onBookingSubmit={handleBookingSubmit}
        />

        {/* High Rating Case Testimonials */}
        <Reviews />

        {/* Display Admin Panel if configured or toggled */}
        {isAdmin && (
          <AdminPanel 
            bookings={bookings}
            onUpdateStatus={handleUpdateStatus}
            onUpdateNotes={handleUpdateNotes}
            onDeleteBooking={handleDeleteBooking}
            onAddTestBooking={handleAddTestBooking}
          />
        )}

      </main>

      {/* Footer & Mobile Quick Actions */}
      <Footer onStartBooking={startBookingScroll} />

    </div>
  );
}
