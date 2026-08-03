import { Plane, Instagram, Youtube, Facebook, Mail, Phone, MessageCircle } from 'lucide-react';

const KAKAO_CONSULT_URL = 'https://open.kakao.com/o/sJ3ksWci';

export default function Footer() {
  return (
    <>
      <footer className="bg-navy-900 text-slate-300 pt-16 pb-24 md:pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand */}
            <div className="space-y-6 lg:col-span-1">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-mango-500 rounded-xl text-white">
                  <Plane size={24} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-bold text-xl leading-none text-white tracking-tight">
                    MANGO TOUR
                  </span>
                  <span className="text-[10px] font-medium tracking-widest text-mango-400">
                    망고투어
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed text-balance">
                망고투어는 세부 여행자들이 여행정보와 경험을 공유하는 여행 커뮤니티입니다.
              </p>
              <div className="flex gap-4">
                <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mango-500 hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" aria-label="Youtube" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mango-500 hover:text-white transition-all">
                  <Youtube size={18} />
                </a>
                <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mango-500 hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Links 1 */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">주요 메뉴</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="/bbs/board.php?bo_table=free" className="hover:text-mango-400 transition-colors">여행톡</a></li>
                <li><a href="/bbs/board.php?bo_table=gallery" className="hover:text-mango-400 transition-colors">여행갤러리</a></li>
                <li><a href="/bbs/board.php?bo_table=news" className="hover:text-mango-400 transition-colors">세부 새소식</a></li>
                <li><a href="/bbs/board.php?bo_table=poolvila" className="hover:text-mango-400 transition-colors">세부 풀빌라</a></li>
              </ul>
            </div>

            {/* Links 2 */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">고객 지원</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-mango-400 transition-colors">이용약관</a></li>
                <li><a href="#" className="text-white hover:text-mango-400 transition-colors font-medium">개인정보처리방침</a></li>
                <li><a href="#" className="hover:text-mango-400 transition-colors">이메일무단수집거부</a></li>
                <li><a href="#" className="hover:text-mango-400 transition-colors">광고/제휴 문의</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">운영자 정보</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li>상호: 정보 입력</li>
                <li>대표자: 정보 입력</li>
                <li>사업자등록번호: 정보 입력</li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-mango-500 shrink-0" /> 연락처: 정보 입력
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={14} className="text-mango-500 shrink-0" /> 이메일: 정보 입력
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© MANGO TOUR. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Kakao consultation floating button */}
      <a
        href={KAKAO_CONSULT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-24 md:bottom-8 z-50 group flex items-center gap-0 hover:gap-2 pl-0 hover:pl-4 pr-0 rounded-full bg-[#FEE500] text-[#3C1E1E] shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="카카오톡 상담"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-bold text-sm opacity-0 group-hover:max-w-[7rem] group-hover:opacity-100 transition-all duration-300">
          카톡 상담
        </span>
        <span className="w-14 h-14 rounded-full flex items-center justify-center shrink-0">
          <MessageCircle size={26} strokeWidth={2.4} fill="currentColor" className="opacity-90" />
        </span>
      </a>
    </>
  );
}
