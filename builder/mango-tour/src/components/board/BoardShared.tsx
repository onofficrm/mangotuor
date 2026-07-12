import { Search, PenSquare, Eye, MessageCircle, ThumbsUp, ChevronLeft, ChevronRight, Share2, MoreVertical, Paperclip, Clock, Flame, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

export function BoardHeader({ 
  title, 
  description, 
  bgImage = "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2874&auto=format&fit=crop" 
}: { 
  title: string, 
  description: string,
  bgImage?: string
}) {
  return (
    <div className="relative overflow-hidden bg-navy-900 pt-24 pb-16 md:pt-32 md:pb-20 border-b border-white/10">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40 z-10"></div>
        <img src={bgImage} alt={title} className="w-full h-full object-cover object-center opacity-50" />
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
          {title}
        </h1>
        <p className="text-slate-300 text-lg md:text-xl max-w-2xl font-light">
          {description}
        </p>
      </div>
    </div>
  );
}

export function BoardControls({ bo_table }: { bo_table: string }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div className="flex items-center gap-2">
        <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-mango-500 focus:border-mango-500 block p-2.5 outline-none">
          <option>전체보기</option>
          <option>공지사항</option>
          <option>일반</option>
          <option>질문</option>
        </select>
        
        <div className="relative flex items-center">
          <input 
            type="text" 
            placeholder="검색어를 입력하세요" 
            className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-mango-500 focus:border-mango-500 block w-full pl-3 pr-10 py-2.5 outline-none"
          />
          <button className="absolute right-2 text-slate-400 hover:text-mango-500">
            <Search size={18} />
          </button>
        </div>
      </div>
      
      <a 
        href={`/bbs/write.php?bo_table=${bo_table}`}
        className="flex items-center gap-2 bg-mango-500 hover:bg-mango-600 text-white font-bold py-2.5 px-5 rounded-lg transition-colors shadow-sm w-full sm:w-auto justify-center"
      >
        <PenSquare size={18} />
        글쓰기
      </a>
    </div>
  );
}

export function Pagination() {
  return (
    <div className="flex justify-center mt-12 mb-8">
      <div className="flex items-center gap-1">
        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <ChevronLeft size={18} />
        </button>
        {[1, 2, 3, 4, 5].map((page) => (
          <button 
            key={page}
            className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition-colors ${
              page === 1 
                ? 'bg-navy-900 text-white' 
                : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {page}
          </button>
        ))}
        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export function CommentArea() {
  return (
    <div className="mt-16 bg-slate-50 rounded-2xl p-6 md:p-8">
      <h3 className="text-xl font-bold text-navy-900 mb-6 flex items-center gap-2">
        <MessageCircle size={24} className="text-mango-500" />
        댓글 <span className="text-mango-500">3</span>
      </h3>
      
      <div className="space-y-6 mb-8">
        {[1, 2, 3].map((comment, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex gap-4">
            <img src={`https://i.pravatar.cc/150?u=${idx + 10}`} alt="avatar" className="w-10 h-10 rounded-full shrink-0" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800">여행러버{idx}</span>
                  <span className="text-xs text-slate-400">2026.07.12 10:30</span>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreVertical size={16} />
                </button>
              </div>
              <p className="text-slate-600 text-sm">
                와 정말 유용한 정보네요! 다음 여행 때 꼭 참고해야겠어요. 좋은 글 감사합니다.
              </p>
              <div className="mt-3 flex gap-4">
                <button className="text-xs font-medium text-slate-500 hover:text-mango-500 flex items-center gap-1">
                  답글 달기
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden focus-within:border-mango-500 focus-within:ring-1 focus-within:ring-mango-500 transition-all">
        <textarea 
          placeholder="댓글을 남겨보세요." 
          className="w-full p-4 min-h-[120px] outline-none text-sm resize-none"
        ></textarea>
        <div className="bg-slate-50 px-4 py-3 flex justify-between items-center border-t border-slate-100">
          <div className="text-xs text-slate-400">
            주제와 무관한 댓글이나 악플은 삭제될 수 있습니다.
          </div>
          <button className="bg-navy-900 hover:bg-navy-800 text-white font-bold py-2 px-6 rounded-lg transition-colors text-sm">
            등록
          </button>
        </div>
      </div>
    </div>
  );
}

export function DetailControls({ bo_table }: { bo_table: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mt-12 py-6 border-t border-slate-200">
      <div className="flex gap-2">
        <a href={`/bbs/board.php?bo_table=${bo_table}`} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
          목록
        </a>
        <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
          답변
        </button>
      </div>
      
      <div className="flex gap-2">
        <a href={`/bbs/write.php?bo_table=${bo_table}`} className="bg-mango-500 hover:bg-mango-600 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-sm text-sm flex items-center gap-1.5">
          <PenSquare size={16} /> 글쓰기
        </a>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
          수정
        </button>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-rose-500 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
          삭제
        </button>
      </div>
    </div>
  );
}
