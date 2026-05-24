import React, { useState } from 'react';
import { Booking } from '../types';
import { ShieldCheck, UserCheck, ShieldAlert, Phone, MapPin, Calendar, Clock, FileText, CheckCircle, Trash2, Settings, Download, Search, AlertCircle, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminPanelProps {
  bookings: Booking[];
  onUpdateStatus: (id: string, status: 'pending' | 'confirmed' | 'cancelled') => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDeleteBooking: (id: string) => void;
  onAddTestBooking: () => void;
}

export default function AdminPanel({ bookings, onUpdateStatus, onUpdateNotes, onDeleteBooking, onAddTestBooking }: AdminPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [tempNotes, setTempNotes] = useState<{ [key: string]: string }>({});

  const filteredBookings = bookings.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.phone.includes(searchQuery) ||
    b.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;

  const handleNoteSaveLocally = (id: string) => {
    const noteVal = tempNotes[id] ?? '';
    onUpdateNotes(id, noteVal);
    alert('관리자 메모가 정상적으로 업데이트 보전되었습니다.');
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bookings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href",     dataStr);
    downloadAnchor.setAttribute("download", `heimish_admin_bookings_${new Date().toISOString().substring(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <section id="admin-panel" className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-gray-200">
          <div className="text-left">
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md text-xs font-bold font-mono">
              <Settings className="h-3.5 w-3.5 animate-spin text-amber-600" />
              <span>SUPER ADMIN CONSOLE</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight mt-2">
              헤이미쉬 예약지원 및 보험상정 실시간 통합 리포트
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              *안내: 본 화면은 시범 운영용 데모 대시보드입니다. 방문 고객의 예약 신청 정보가 로컬 스토리지에 무사히 연동되어 표출됩니다.
            </p>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={onAddTestBooking}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              <span>테스트 데이터 생성</span>
            </button>

            <button
              onClick={handleExportData}
              disabled={bookings.length === 0}
              className="px-4 py-2 bg-white hover:bg-gray-100 disabled:opacity-50 border border-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>엑셀/JSON 출력</span>
            </button>
          </div>
        </div>

        {/* Counter Widget Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-left">
            <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase">총 누적 예약 신청</span>
            <div className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">{bookings.length}건</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-left">
            <span className="text-[10px] sm:text-xs font-bold text-amber-500 uppercase">배정 보류 (신규 연락 요망)</span>
            <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">{pendingCount}건</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-left">
            <span className="text-[10px] sm:text-xs font-bold text-emerald-500 uppercase">상담 승인 (기사 출동확정)</span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">{confirmedCount}건</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-left">
            <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase">최종 상담 취소 건</span>
            <div className="text-2xl sm:text-3xl font-black text-gray-400 mt-1">{cancelledCount}건</div>
          </div>
        </div>

        {/* Search tool block */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              placeholder="고객 성함, 연락처, 시공 지역으로 대조..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 focus:bg-white border border-gray-100 hover:border-blue-400 focus:border-blue-500 px-10 py-2.5 rounded-xl text-xs sm:text-sm outline-hidden font-medium"
            />
          </div>
          <div className="text-xs text-gray-400 font-medium whitespace-nowrap">
            매칭 결과: <strong className="text-slate-900">{filteredBookings.length}</strong>건 발견
          </div>
        </div>

        {/* Bookings listing container */}
        <div className="space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center border border-gray-250 text-gray-400 space-y-3">
              <AlertCircle className="h-10 w-10 mx-auto text-gray-300 animate-pulse" />
              <p className="text-sm font-semibold">데이터베이스에 보존된 예약 신청 내역이 아직 없습니다.</p>
              <p className="text-xs max-w-md mx-auto leading-relaxed">
                앞선 상단 폼을 작성하여 제출하거나, 우측 상단의 ‘테스트 데이터 생성’ 버튼을 누르면 정밀 모형 데이터가 실시간 생성되어 관리가 시뮬레이션됩니다.
              </p>
            </div>
          ) : (
            filteredBookings.map((b) => {
              const currentNotesValue = tempNotes[b.id] ?? b.adminNotes ?? '';
              
              return (
                <div 
                  key={b.id}
                  className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                    b.status === 'confirmed' ? 'border-emerald-200 bg-emerald-50/5' :
                    b.status === 'cancelled' ? 'border-gray-200 opacity-65' : 'border-gray-200'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
                    
                    {/* User and Location details (Col-4) */}
                    <div className="lg:col-span-4 space-y-3">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-sm font-extrabold text-gray-950 font-sans">{b.name} 고객님</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          b.status === 'cancelled' ? 'bg-gray-100 text-gray-600' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {b.status === 'confirmed' ? '배정 확정' : b.status === 'cancelled' ? '상담 취소' : '대기 승인'}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-gray-500 font-medium">
                        <div className="flex items-center space-x-1.5">
                          <Phone className="h-3.5 w-3.5 text-gray-400" />
                          <a href={`tel:${b.phone}`} className="hover:underline text-gray-800 font-bold">{b.phone}</a>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-gray-700">{b.address}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Calendar className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-blue-600 font-bold">{b.preferredDate}</span>
                          <span className="text-gray-400">|</span>
                          <Clock className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-gray-700 font-semibold">{b.preferredTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Leak Symptom description (Col-4) */}
                    <div className="lg:col-span-4 space-y-2 pb-4 lg:pb-0 lg:border-r lg:border-dotted lg:border-gray-200 lg:pr-6 h-full">
                      <div className="text-xs">
                        <span className="text-gray-400 block font-semibold uppercase">증상 분류</span>
                        <span className="text-xs font-bold text-gray-900 block mt-0.5">
                          {b.leakType === 'dripping' ? '💧 아랫집 천장 삼출 누수' : 
                           b.leakType === 'mold' ? '🦠 습기 및 벽면 검은 곰팡이' : 
                           b.leakType === 'water-bill' ? '🧾 과중 요금 고지서 이슈' : 
                           `🔍 직접 서술 (${b.customLeakType || '기타'})`}
                        </span>
                      </div>

                      <div>
                        <span className="text-gray-400 text-xs block font-semibold">고객 기록 사항</span>
                        <p className="text-xs text-gray-700 leading-normal mt-1 bg-gray-50 p-3 rounded-xl border border-gray-100 text-justify font-sans">
                          {b.details || "(추가 요구 사항 기입 안 함)"}
                        </p>
                      </div>

                      <div className="text-[10px] text-gray-400 font-mono">
                        접수일자: {b.createdAt}
                      </div>
                    </div>

                    {/* Admin memo tool + Action controls (Col-4) */}
                    <div className="lg:col-span-4 space-y-3 bg-slate-50 p-4.5 rounded-2xl border border-gray-100">
                      <div>
                        <label className="text-[11px] font-bold text-slate-500 block mb-1">관리팀 업무 메모 / 주치 기록</label>
                        <textarea
                          placeholder="예: 배관 엔지니어 이기사 배정, 롯데화재 일배책 조회 의뢰 완료."
                          value={currentNotesValue}
                          onChange={(e) => setTempNotes({ ...tempNotes, [b.id]: e.target.value })}
                          rows={2}
                          className="w-full bg-white border border-gray-200 focus:border-blue-400 p-2 rounded-xl text-xs outline-hidden"
                        />
                        <button
                          onClick={() => handleNoteSaveLocally(b.id)}
                          className="mt-1.5 w-full py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                        >
                          본 메모 저장하기
                        </button>
                      </div>

                      {/* State modifications */}
                      <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-gray-200/50">
                        <button
                          onClick={() => {
                            onUpdateStatus(b.id, 'confirmed');
                            alert('배정 확정 상태로 변경 완료되었습니다.');
                          }}
                          className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] transition-all cursor-pointer"
                        >
                          출동 확정
                        </button>
                        <button
                          onClick={() => {
                            onUpdateStatus(b.id, 'cancelled');
                            alert('보류/상담취소 상태로 변경 완료 되었습니다.');
                          }}
                          className="py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold rounded-lg text-[10px] transition-all cursor-pointer"
                        >
                          보류/취소
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('본 예약을 완전 영구 삭제 처리합니까?')) {
                              onDeleteBooking(b.id);
                            }
                          }}
                          className="py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-100 font-bold rounded-lg text-[10px] transition-all cursor-pointer flex items-center justify-center space-x-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>삭제</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
