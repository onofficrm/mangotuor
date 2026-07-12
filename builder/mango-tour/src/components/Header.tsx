import { Plane, Search, Menu, User, Bell, Home, MessageSquare, Building2, Newspaper, X, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const mainMenu = [
  { name: '여행톡', href: '/bbs/board.php?bo_table=free' },
  { name: '여행갤러리', href: '/bbs/board.php?bo_table=gallery' },
  { name: '세부 새소식', href: '/bbs/board.php?bo_table=news' },
  { name: '세부 풀빌라', href: '/bbs/board.php?bo_table=poolvila' },
];

const subMenu = [
  '세부 여행코스', '호핑투어', '맛집', '마사지', '골프', '가족여행', '교통·픽업', '여행 준비정보'
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-sm' 
            : 'bg-white/95 backdrop-blur-md md:bg-white border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 cursor-pointer group shrink-0">
              <div className="p-1.5 md:p-2 rounded-xl bg-mango-100 text-mango-600 transition-colors duration-300">
                <Plane size={24} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg md:text-xl leading-none tracking-tight text-navy-900">
                  MANGO TOUR
                </span>
                <span className="text-[9px] md:text-[10px] font-medium tracking-widest text-slate-500">
                  망고투어
                </span>
              </div>
            </a>

            {/* Desktop Main Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {mainMenu.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  className="font-bold text-slate-700 hover:text-mango-500 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              
              {/* Dropdown Menu for Sub Nav */}
              <div className="relative group">
                <button className="flex items-center gap-1 font-bold text-slate-700 hover:text-mango-500 transition-colors outline-none py-4">
                  여행정보 <ChevronDown size={16} />
                </button>
                <div className="absolute top-full left-0 w-40 bg-white border border-slate-100 shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="py-2">
                    {subMenu.map((item) => (
                      <a 
                        key={item} 
                        href="#"
                        className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-mango-500 transition-colors"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 md:gap-4">
              <button className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors">
                <Search size={20} />
              </button>
              
              <div className="hidden md:flex items-center gap-3">
                <a href="/adm" className="text-sm font-bold text-rose-500 hover:text-rose-600 transition-colors">
                  관리자
                </a>
                <div className="w-px h-4 bg-slate-300 mx-1"></div>
                <a href="#" className="text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors">
                  로그인
                </a>
                <a href="#" className="text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors">
                  회원가입
                </a>
                <div className="w-px h-4 bg-slate-300 mx-1"></div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full font-medium bg-navy-900 text-white hover:bg-navy-800 shadow-md transition-all text-sm">
                  <User size={16} />
                  <span>마이페이지</span>
                </button>
              </div>

              <button 
                className="md:hidden p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 right-0 bottom-0 w-[280px] bg-white shadow-xl flex flex-col">
            <div className="p-4 flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
                <X size={24} />
              </button>
            </div>
            <div className="px-6 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                  <User size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">로그인이 필요합니다</p>
                  <div className="flex items-center gap-2">
                    <a href="#" className="font-bold text-navy-900">로그인</a>
                    <span className="text-slate-300">|</span>
                    <a href="#" className="font-bold text-navy-900">회원가입</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              <div className="px-6 mb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">주요 게시판</h3>
              </div>
              {mainMenu.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  className="block px-6 py-3 text-slate-700 font-medium hover:bg-slate-50"
                >
                  {item.name}
                </a>
              ))}
              
              <div className="px-6 mt-6 mb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">여행 정보</h3>
              </div>
              {subMenu.map((item) => (
                <a 
                  key={item} 
                  href="#"
                  className="block px-6 py-3 text-slate-600 text-sm hover:bg-slate-50"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <a href="/" className="flex flex-col items-center justify-center w-full h-full text-mango-500">
            <Home size={22} className="mb-1" />
            <span className="text-[10px] font-medium">홈</span>
          </a>
          <a href="/bbs/board.php?bo_table=free" className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-slate-700">
            <MessageSquare size={22} className="mb-1" />
            <span className="text-[10px] font-medium">여행톡</span>
          </a>
          <a href="/bbs/board.php?bo_table=poolvila" className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-slate-700">
            <Building2 size={22} className="mb-1" />
            <span className="text-[10px] font-medium">풀빌라</span>
          </a>
          <a href="/bbs/board.php?bo_table=news" className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-slate-700">
            <Newspaper size={22} className="mb-1" />
            <span className="text-[10px] font-medium">새소식</span>
          </a>
          <a href="#" className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-slate-700">
            <User size={22} className="mb-1" />
            <span className="text-[10px] font-medium">마이페이지</span>
          </a>
        </div>
      </div>
    </>
  );
}
