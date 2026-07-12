import { Search, MapPin, SearchIcon } from 'lucide-react';
import { motion } from 'motion/react';
import QuickMenu from './QuickMenu';

const popularSearches = [
  '세부 풀빌라', '막탄 맛집', '호핑투어', '공항 픽업', '가족여행', '세부 마사지'
];

export default function Hero() {
  return (
    <>
      <section className="relative min-h-[700px] md:min-h-[85vh] flex flex-col items-center justify-center pt-48 pb-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/50 to-bg-base/90 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop" 
            alt="Cebu bangka boat and crystal clear sea" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-8 tracking-tight text-balance leading-tight"
          >
            세부 여행, <span className="text-mango-400">망고투어</span>에서 더 쉽게
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-2xl text-white/90 mb-12 max-w-3xl text-balance font-light leading-relaxed"
          >
            풀빌라부터 맛집, 투어, 교통, 생생한 여행 후기까지<br className="hidden md:block" />
            세부 여행에 필요한 정보를 한곳에서 확인하세요.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <button className="px-8 py-4 bg-mango-500 hover:bg-mango-600 text-white rounded-full font-bold transition-all shadow-lg shadow-mango-500/30">
              세부 여행정보 보기
            </button>
            <a href="/bbs/board.php?bo_table=free" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full font-bold transition-all flex items-center justify-center">
              여행 질문하기
            </a>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-3xl"
          >
            <div className="bg-white/95 backdrop-blur-md p-2 rounded-2xl md:rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 flex flex-col md:flex-row items-center gap-2 mb-6 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
              <div className="flex-1 w-full flex items-center px-5 py-4 md:py-2">
                <SearchIcon className="text-slate-400 mr-3" size={24} />
                <input 
                  type="text" 
                  placeholder="풀빌라, 호핑투어, 맛집, 마사지 정보를 검색해보세요." 
                  className="w-full bg-transparent border-none outline-none text-slate-800 md:text-lg placeholder:text-slate-400 focus:ring-0 p-0" 
                />
              </div>
              <button className="w-full md:w-auto mt-2 md:mt-0 bg-navy-900 hover:bg-mango-500 text-white p-4 md:px-8 md:py-4 rounded-xl md:rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-lg">
                검색
              </button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-white/90 font-medium mr-2">인기 검색어:</span>
              {popularSearches.map((term) => (
                <a key={term} href="#" className="px-4 py-1.5 rounded-full bg-black/20 hover:bg-mango-500 text-white backdrop-blur-md border border-white/10 transition-colors">
                  {term}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Menu component will be inserted below the hero */}
      <QuickMenu />
    </>
  );
}
