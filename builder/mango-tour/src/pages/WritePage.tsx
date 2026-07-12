import { BoardHeader } from '../components/board/BoardShared';
import { Image as ImageIcon, Paperclip, Lock, Check } from 'lucide-react';

export default function WritePage({ bo_table }: { bo_table: string }) {
  let title = '글쓰기';
  let description = '소중한 여행 정보와 질문을 남겨주세요.';

  if (bo_table === 'free') {
    title = '여행톡 글쓰기';
  } else if (bo_table === 'gallery') {
    title = '갤러리 글쓰기';
  } else if (bo_table === 'poolvila_inquiry') {
    title = '풀빌라 예약 문의';
    description = '일정과 인원을 남겨주시면 빠르게 안내해 드리겠습니다.';
  }

  return (
    <>
      <BoardHeader title={title} description={description} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <form className="p-6 md:p-8 space-y-6">
            
            {/* Category */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="md:w-24 font-bold text-slate-700">분류</label>
              <select className="flex-1 bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-mango-500 focus:border-mango-500 block p-3 outline-none">
                <option>선택하세요</option>
                <option>질문</option>
                <option>후기</option>
                <option>정보</option>
                <option>일반</option>
              </select>
            </div>

            {/* Title */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="md:w-24 font-bold text-slate-700">제목</label>
              <input 
                type="text" 
                placeholder="제목을 입력해주세요." 
                className="flex-1 bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-mango-500 focus:border-mango-500 block p-3 outline-none"
              />
            </div>

            {/* Options */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="md:w-24 font-bold text-slate-700">옵션</label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div className="relative flex items-center">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="w-5 h-5 border-2 border-slate-300 rounded flex items-center justify-center peer-checked:bg-mango-500 peer-checked:border-mango-500 transition-colors">
                      <Check size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-600 flex items-center gap-1">
                    <Lock size={14} /> 비밀글
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <div className="relative flex items-center">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="w-5 h-5 border-2 border-slate-300 rounded flex items-center justify-center peer-checked:bg-mango-500 peer-checked:border-mango-500 transition-colors">
                      <Check size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-600 flex items-center gap-1">
                    공지
                  </span>
                </label>
              </div>
            </div>

            {/* Editor */}
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <label className="font-bold text-slate-700">본문</label>
                <div className="flex gap-2 text-sm text-slate-500">
                  <button type="button" className="hover:text-mango-500 transition-colors">HTML</button>
                  <button type="button" className="hover:text-mango-500 transition-colors">TEXT</button>
                </div>
              </div>
              <textarea 
                className="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-mango-500 focus:border-mango-500 block p-4 outline-none min-h-[400px] resize-y"
                placeholder="내용을 입력해주세요.&#13;&#10;욕실, 비방, 광고성 글은 무통보 삭제될 수 있습니다."
              ></textarea>
            </div>

            {/* Attachments */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <label className="md:w-24 font-bold text-slate-700 flex items-center gap-1">
                  <ImageIcon size={16} /> 사진 첨부
                </label>
                <div className="flex-1 flex items-center gap-2">
                  <input type="file" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-mango-50 file:text-mango-600 hover:file:bg-mango-100 cursor-pointer border border-slate-200 rounded-xl" />
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <label className="md:w-24 font-bold text-slate-700 flex items-center gap-1">
                  <Paperclip size={16} /> 파일 첨부
                </label>
                <div className="flex-1 flex items-center gap-2">
                  <input type="file" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-slate-600 hover:file:bg-slate-200 cursor-pointer border border-slate-200 rounded-xl" />
                </div>
              </div>
            </div>

            {/* Captcha - Mockup */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 pt-4 border-t border-slate-100">
              <label className="md:w-24 font-bold text-slate-700">자동등록방지</label>
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 px-4 py-2 rounded-lg font-mono font-bold tracking-widest text-slate-600 line-through decoration-slate-400">
                  392014
                </div>
                <input 
                  type="text" 
                  placeholder="왼쪽 숫자를 입력하세요" 
                  className="w-48 bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-mango-500 focus:border-mango-500 block p-3 outline-none"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-4 pt-8">
              <a href={`/bbs/board.php?bo_table=${bo_table}`} className="w-32 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-colors text-center">
                취소
              </a>
              <button type="submit" className="w-32 bg-mango-500 hover:bg-mango-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm">
                등록
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </>
  );
}
