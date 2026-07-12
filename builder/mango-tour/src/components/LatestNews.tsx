import { Megaphone, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const featuredNews = {
  id: 1,
  category: '공지',
  title: '2026년 하반기 세부 이트래블(eTravel) 작성법 완벽 가이드',
  excerpt: '입국 심사를 빠르게 통과하기 위한 이트래블 작성법이 업데이트 되었습니다. 출발 72시간 전부터 작성 가능한 필수 서류 작성법을 확인하세요.',
  date: '2026.07.10',
  image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop',
  isNotice: true,
  isHot: true,
};

const recentNews = [
  {
    id: 2,
    category: '여행정보',
    title: '막탄 공항 제2터미널 면세점 입점 브랜드 안내',
    excerpt: '새롭게 리뉴얼된 막탄 공항 면세점의 주요 브랜드와 쇼핑 리스트를 정리했습니다.',
    date: '2026.07.08',
    isNotice: false,
    isHot: true,
  },
  {
    id: 3,
    category: '이벤트',
    title: '망고투어 8월 여름 휴가 맞이 호핑투어 할인 이벤트',
    excerpt: '8월 한 달간 망고투어 제휴 호핑투어 예약 시 20% 특별 할인을 제공합니다.',
    date: '2026.07.05',
    isNotice: false,
    isHot: false,
  },
  {
    id: 4,
    category: '현지소식',
    title: '세부 시티 주요 쇼핑몰 영업시간 변경 안내 (아얄라, SM몰)',
    excerpt: '우기를 맞아 세부 시티 내 주요 쇼핑몰들의 주말 영업시간이 변경되었습니다.',
    date: '2026.07.01',
    isNotice: false,
    isHot: false,
  },
  {
    id: 5,
    category: '날씨',
    title: '이번 주 세부 날씨 예보 (우기철 스콜 대비법)',
    excerpt: '짧고 굵게 내리는 스콜성 비에 대비하는 여행 팁과 이번 주 주간 날씨를 알려드립니다.',
    date: '2026.06.28',
    isNotice: false,
    isHot: false,
  }
];

export default function LatestNews() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900 mb-2">놓치면 안 되는 세부 새소식</h2>
            <p className="text-slate-500">가장 빠른 세부 여행 정보와 공지사항</p>
          </div>
          <a 
            href="/bbs/board.php?bo_table=news" 
            className="hidden md:flex items-center gap-1 text-slate-500 hover:text-navy-900 font-medium transition-colors"
          >
            전체보기 <ChevronRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Featured News */}
          <motion.a 
            href={`/bbs/board.php?bo_table=news&wr_id=${featuredNews.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 group rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-video overflow-hidden">
              <img src={featuredNews.image} alt={featuredNews.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 flex gap-2">
                {featuredNews.isNotice && (
                  <span className="bg-navy-900 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Megaphone size={12} /> 공지
                  </span>
                )}
                {featuredNews.isHot && (
                  <span className="bg-rose-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-sm">
                    HOT
                  </span>
                )}
              </div>
            </div>
            
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <span className="text-sm font-bold text-aqua-600 mb-2 block">{featuredNews.category}</span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 line-clamp-2 leading-snug group-hover:text-navy-900 transition-colors">
                {featuredNews.title}
              </h3>
              <p className="text-slate-500 mb-6 line-clamp-3 text-sm md:text-base">
                {featuredNews.excerpt}
              </p>
              <div className="mt-auto flex items-center gap-1 text-slate-400 text-sm font-medium">
                <Clock size={14} /> {featuredNews.date}
              </div>
            </div>
          </motion.a>

          {/* Recent News List */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="border-t-2 border-navy-900 mb-4"></div>
            <div className="flex flex-col flex-1">
              {recentNews.map((news, index) => (
                <motion.a 
                  key={news.id}
                  href={`/bbs/board.php?bo_table=news&wr_id=${news.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group py-5 md:py-6 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-slate-100 hover:bg-slate-50 transition-colors px-2 rounded-xl`}
                >
                  <div className="flex items-center gap-3 sm:w-28 shrink-0">
                    {news.isNotice ? (
                      <span className="bg-navy-900 text-white text-xs font-bold px-2 py-1 rounded text-center min-w-[40px]">공지</span>
                    ) : news.isHot ? (
                      <span className="bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded text-center min-w-[40px]">HOT</span>
                    ) : (
                      <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded text-center min-w-[40px]">뉴스</span>
                    )}
                    <span className="text-sm font-bold text-aqua-600 hidden sm:block">{news.category}</span>
                  </div>
                  
                  <div className="flex-1">
                    <span className="text-xs font-bold text-aqua-600 mb-1 block sm:hidden">{news.category}</span>
                    <h4 className="text-base md:text-lg font-bold text-slate-800 mb-1 group-hover:text-navy-900 transition-colors line-clamp-1">
                      {news.title}
                    </h4>
                    <p className="text-slate-500 text-sm line-clamp-1 hidden md:block">
                      {news.excerpt}
                    </p>
                  </div>
                  
                  <div className="text-sm text-slate-400 font-medium sm:w-24 sm:text-right shrink-0">
                    {news.date}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 md:hidden text-center">
          <a href="/bbs/board.php?bo_table=news" className="inline-block px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-full w-full">
            새소식 전체보기
          </a>
        </div>
      </div>
    </section>
  );
}
