import { Clock, Eye, MessageCircle, ChevronRight, Megaphone, Flame } from 'lucide-react';
import { BoardControls, Pagination, CommentArea, DetailControls } from './BoardShared';
import { AIPostSummary } from './AIPostSummary';

const newsImages = [
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2874&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544551763-92ab472cad5d?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2940&auto=format&fit=crop',
];

const newsPosts = Array.from({ length: 10 }).map((_, i) => ({
  id: 100 - i,
  category: i === 0 ? '공지' : (i === 1 ? '이벤트' : '여행정보'),
  title: i === 0 ? '2026년 하반기 세부 이트래블(eTravel) 작성법 완벽 가이드' : `세부 현지 뉴스 및 업데이트 사항 ${i}`,
  excerpt: '입국 심사를 빠르게 통과하기 위한 이트래블 작성법이 업데이트 되었습니다. 출발 72시간 전부터 작성 가능한 필수 서류 작성법을 확인하세요.',
  author: '관리자',
  date: `2026.07.${12 - (i % 5)}`,
  views: 1200 + i * 15,
  isNotice: i === 0,
  isHot: i === 1,
  image: newsImages[i],
}));

export function NewsBoardList() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BoardControls bo_table="news" />
      
      <div className="flex flex-col gap-6">
        {newsPosts.map((post) => (
          <a 
            key={post.id}
            href={`/bbs/board.php?bo_table=news&wr_id=${post.id}`}
            className={`group flex flex-col md:flex-row gap-6 bg-white rounded-3xl overflow-hidden border transition-all duration-300 ${
              post.isNotice ? 'border-navy-900 shadow-md' : 'border-slate-100 hover:shadow-xl hover:border-aqua-200'
            }`}
          >
            <div className="md:w-1/3 lg:w-1/4 aspect-video md:aspect-auto relative overflow-hidden shrink-0">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {post.isNotice && (
                  <span className="bg-navy-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Megaphone size={12} /> 공지
                  </span>
                )}
                {post.isHot && (
                  <span className="bg-rose-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm flex items-center gap-1">
                    <Flame size={12} /> HOT
                  </span>
                )}
              </div>
            </div>
            
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
              <span className="text-sm font-bold text-aqua-600 mb-2 block">{post.category}</span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 line-clamp-2 leading-snug group-hover:text-navy-900 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-500 mb-6 line-clamp-2 text-sm md:text-base">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center gap-4 text-slate-400 text-sm font-medium">
                <div className="flex items-center gap-1"><Clock size={14} /> {post.date}</div>
                <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                <div className="flex items-center gap-1"><Eye size={14} /> {post.views}</div>
              </div>
            </div>
          </a>
        ))}
      </div>
      
      <Pagination />
    </div>
  );
}

export function NewsBoardDetail({ wr_id }: { wr_id: string }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Detail Header */}
        <div className="p-6 md:p-10 border-b border-slate-200">
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-navy-900 text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
              <Megaphone size={12} /> 공지
            </span>
            <span className="text-sm font-bold text-aqua-600">여행정보</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-6 leading-tight">
            2026년 하반기 세부 이트래블(eTravel) 작성법 완벽 가이드 {wr_id && `#${wr_id}`}
          </h2>
          
          <div className="flex items-center justify-between text-slate-500 font-medium text-sm">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-700">망고투어 관리자</span>
              <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
              <div className="flex items-center gap-1"><Clock size={14} /> 2026.07.12 10:00</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1"><Eye size={14} /> 12,405</div>
            </div>
          </div>
        </div>
        
        {/* Featured Image */}
        <div className="w-full aspect-[21/9] bg-slate-100 relative">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop" 
            alt="헤더 이미지" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 min-h-[400px]">
          <AIPostSummary content={`필리핀 입국 시 필수 서류인 이트래블(eTravel) 작성법이 2026년 하반기 기준으로 새롭게 변경되었습니다. 종이 서류 대신 모바일로 미리 작성하여 빠른 입국 심사를 받으세요. 1. 이트래블이란? 필리핀에 입국하는 모든 내외국인이 필수로 작성해야 하는 전자 검역/입국 신고서입니다. 항공기 탑승 시간 기준 72시간 전부터 작성이 가능합니다. 2. 준비물: 유효기간 6개월 이상 남은 여권, 항공권 정보, 세부 현지 체류 숙소 영문 주소 및 연락처, 백신 접종 증명서`} />
          <div className="prose prose-slate max-w-none prose-headings:text-navy-900 prose-a:text-aqua-600">
            <p className="lead text-xl text-slate-600 mb-8">
              필리핀 입국 시 필수 서류인 이트래블(eTravel) 작성법이 2026년 하반기 기준으로 새롭게 변경되었습니다.
              종이 서류 대신 모바일로 미리 작성하여 빠른 입국 심사를 받으세요.
            </p>
          
          <h3>1. 이트래블이란?</h3>
          <p>
            필리핀에 입국하는 모든 내외국인이 필수로 작성해야 하는 전자 검역/입국 신고서입니다.
            항공기 탑승 시간 기준 72시간 전부터 작성이 가능합니다.
          </p>
          
          <h3>2. 준비물</h3>
          <ul>
            <li>유효기간 6개월 이상 남은 여권</li>
            <li>항공권 정보 (항공편명, 출도착 시간)</li>
            <li>세부 현지 체류 숙소 영문 주소 및 연락처</li>
            <li>백신 접종 증명서 (해당 시)</li>
          </ul>
          
          <h3>3. 작성 단계별 가이드</h3>
          <p>
            공식 홈페이지(etravel.gov.ph)에 접속하여 아래 순서대로 입력합니다...
          </p>
        </div>
        </div>
      </div>
      
      <DetailControls bo_table="news" />
      <CommentArea />
    </div>
  );
}
