import { Eye, MessageCircle, ThumbsUp, Clock, FileText, Image as ImageIcon } from 'lucide-react';
import { BoardControls, Pagination, CommentArea, DetailControls } from './BoardShared';
import { AIPostSummary } from './AIPostSummary';

const posts = Array.from({ length: 15 }).map((_, i) => ({
  id: 100 - i,
  category: i % 5 === 0 ? '질문' : (i % 3 === 0 ? '후기' : '일반'),
  title: i === 0 ? '이번 주말 세부 날씨 어떤가요?' : `세부 여행 정보 공유합니다 ${i}`,
  author: `여행러버${i}`,
  date: i === 0 ? '10:30' : `2026.07.${12 - (i % 5)}`,
  views: 120 + i * 15,
  comments: i % 5,
  likes: i % 10,
  hasImage: i % 2 === 0,
  isNew: i < 3
}));

export function FreeBoardList() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BoardControls bo_table="free" />
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header - Hidden on mobile */}
        <div className="hidden md:flex bg-slate-50 border-b border-slate-200 text-sm font-bold text-slate-500 py-4 px-6">
          <div className="w-16 text-center">번호</div>
          <div className="w-24 text-center">분류</div>
          <div className="flex-1">제목</div>
          <div className="w-32 text-center">작성자</div>
          <div className="w-24 text-center">날짜</div>
          <div className="w-16 text-center">조회</div>
        </div>
        
        {/* List */}
        <div className="divide-y divide-slate-100">
          {posts.map(post => (
            <div key={post.id} className="flex flex-col md:flex-row md:items-center py-4 px-4 md:px-6 hover:bg-slate-50 transition-colors">
              <div className="hidden md:block w-16 text-center text-sm text-slate-400">
                {post.id}
              </div>
              <div className="hidden md:block w-24 text-center">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  post.category === '질문' ? 'bg-rose-50 text-rose-500 border border-rose-100' :
                  post.category === '후기' ? 'bg-mango-50 text-mango-600 border border-mango-100' :
                  'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                  {post.category}
                </span>
              </div>
              
              <div className="flex-1 mb-2 md:mb-0 pr-4">
                <div className="md:hidden flex items-center gap-2 mb-1.5">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    post.category === '질문' ? 'bg-rose-50 text-rose-500 border border-rose-100' :
                    post.category === '후기' ? 'bg-mango-50 text-mango-600 border border-mango-100' :
                    'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {post.category}
                  </span>
                  {post.isNew && <span className="text-[10px] text-rose-500 font-bold border border-rose-200 px-1.5 py-0.5 rounded">N</span>}
                </div>
                <a href={`/bbs/board.php?bo_table=free&wr_id=${post.id}`} className="font-bold text-slate-800 hover:text-navy-900 transition-colors flex items-center gap-2">
                  <span className="line-clamp-1">{post.title}</span>
                  {post.comments > 0 && (
                    <span className="text-mango-500 text-xs font-bold flex items-center gap-0.5 shrink-0">
                      <MessageCircle size={12} /> {post.comments}
                    </span>
                  )}
                  {post.hasImage && <ImageIcon size={14} className="text-slate-400 shrink-0 hidden md:block" />}
                </a>
              </div>
              
              <div className="flex items-center justify-between md:justify-end text-xs md:text-sm text-slate-500 md:gap-0">
                <div className="md:w-32 md:text-center truncate">{post.author}</div>
                <div className="flex items-center gap-3">
                  <div className="md:w-24 md:text-center flex items-center gap-1 md:block"><Clock size={12} className="md:hidden" /> {post.date}</div>
                  <div className="md:w-16 md:text-center flex items-center gap-1 md:block"><Eye size={12} className="md:hidden" /> {post.views}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Pagination />
    </div>
  );
}

export function FreeBoardDetail({ wr_id }: { wr_id: string }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Detail Header */}
        <div className="p-6 md:p-8 border-b border-slate-200 bg-slate-50">
          <span className="inline-block bg-mango-50 border border-mango-100 text-mango-600 text-xs font-bold px-2.5 py-1 rounded mb-4">
            후기
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6 leading-tight">
            막탄 3박 4일 가족여행 리얼 후기 (일정표, 경비 포함) {wr_id && `#${wr_id}`}
          </h2>
          
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=1" alt="avatar" className="w-10 h-10 rounded-full" />
              <div>
                <div className="font-bold text-slate-800">세부러버</div>
                <div className="text-slate-400 text-xs">2026.07.12 10:30</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-slate-500 font-medium bg-white px-4 py-2 rounded-lg border border-slate-200">
              <div className="flex items-center gap-1"><Eye size={16} /> 2,304</div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center gap-1"><MessageCircle size={16} /> 45</div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center gap-1 text-mango-500"><ThumbsUp size={16} /> 12</div>
            </div>
          </div>
        </div>
        
        {/* File Attachments */}
        <div className="px-6 md:px-8 py-4 border-b border-slate-100 flex flex-col gap-2 bg-white">
          <a href="#" className="flex items-center gap-2 text-sm text-slate-600 hover:text-navy-900 transition-colors">
            <FileText size={16} className="text-slate-400" />
            세부_가족여행_일정표.pdf <span className="text-slate-400 text-xs">(1.2MB)</span>
          </a>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 min-h-[400px]">
          <AIPostSummary content={`안녕하세요! 이번에 부모님 모시고 3박 4일 일정으로 세부에 다녀왔습니다.
우기라서 걱정을 많이 했는데 다행히 스콜성 비만 잠깐 내리고 날씨가 정말 좋았어요!
항공은 대한항공 이용했고, 숙소는 제이파크 리조트 막탄 스위트룸을 잡았습니다.
부모님이랑 가신다면 제이파크 진짜 강력 추천합니다. 수영장 시설이 너무 잘 되어 있어서 안에서만 놀아도 충분했어요.
망고투어에서 제휴되어 있는 단독 호핑으로 다녀왔어요. 우리 가족만 타서 너무 편했고,
가이드분이 사진을 엄청 열정적으로 찍어주셔서 인생샷 많이 건졌네요 ㅎㅎ`} />
          <div className="prose prose-slate max-w-none prose-img:rounded-xl">
            <p>
              안녕하세요! 이번에 부모님 모시고 3박 4일 일정으로 세부에 다녀왔습니다.<br />
              우기라서 걱정을 많이 했는데 다행히 스콜성 비만 잠깐 내리고 날씨가 정말 좋았어요!
            </p>
          <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop" alt="세부 바다" />
          <h3>1. 항공 및 숙소</h3>
          <p>
            항공은 대한항공 이용했고, 숙소는 제이파크 리조트 막탄 스위트룸을 잡았습니다.<br />
            부모님이랑 가신다면 제이파크 진짜 강력 추천합니다. 수영장 시설이 너무 잘 되어 있어서 안에서만 놀아도 충분했어요.
          </p>
          <h3>2. 호핑투어</h3>
          <p>
            망고투어에서 제휴되어 있는 단독 호핑으로 다녀왔어요. 우리 가족만 타서 너무 편했고,<br />
            가이드분이 사진을 엄청 열정적으로 찍어주셔서 인생샷 많이 건졌네요 ㅎㅎ
          </p>
          <p>
            자세한 경비 내역은 첨부파일 엑셀표 참고해주세요!
          </p>
        </div>
        </div>
        
        <div className="p-6 md:p-8 flex justify-center border-t border-slate-100">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-mango-500 text-mango-600 font-bold rounded-full hover:bg-mango-50 transition-colors">
            <ThumbsUp size={20} /> 추천하기 12
          </button>
        </div>
      </div>
      
      <DetailControls bo_table="free" />
      <CommentArea />
    </div>
  );
}
