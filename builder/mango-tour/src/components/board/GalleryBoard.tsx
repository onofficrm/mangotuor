import { Eye, MessageCircle, Heart, ChevronRight, ImageIcon } from 'lucide-react';
import { BoardControls, Pagination, CommentArea, DetailControls } from './BoardShared';

const galleryImages = [
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2874&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop',
  null, // intentional empty slot (No Image UI)
  'https://images.unsplash.com/photo-1544551763-92ab472cad5d?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2940&auto=format&fit=crop',
];

const galleryPosts = Array.from({ length: 12 }).map((_, i) => ({
  id: 100 - i,
  title: `세부 여행의 추억 ${i}`,
  author: `포토그래퍼${i}`,
  date: `2026.07.${12 - (i % 5)}`,
  views: 120 + i * 15,
  comments: i % 5,
  likes: i % 10,
  image: galleryImages[i],
}));

export function GalleryBoardList() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BoardControls bo_table="gallery" />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {galleryPosts.map((post) => (
          <a 
            key={post.id}
            href={`/bbs/board.php?bo_table=gallery&wr_id=${post.id}`}
            className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-aqua-200 transition-all duration-300"
          >
            <div className="relative aspect-square overflow-hidden bg-slate-100">
              {post.image ? (
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon size={48} className="mb-2 opacity-50" />
                  <span className="text-sm font-medium">No Image</span>
                </div>
              )}
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            
            <div className="p-4 md:p-5">
              <h4 className="font-bold text-slate-800 text-sm md:text-base line-clamp-1 group-hover:text-aqua-600 transition-colors mb-2">
                {post.title}
              </h4>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400 font-medium pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1"><Eye size={14} /> {post.views}</div>
                <div className="flex items-center gap-1"><MessageCircle size={14} /> {post.comments}</div>
                <div className="flex items-center gap-1 text-rose-500 ml-auto"><Heart size={14} /> {post.likes}</div>
              </div>
            </div>
          </a>
        ))}
      </div>
      
      <Pagination />
    </div>
  );
}

export function GalleryBoardDetail({ wr_id }: { wr_id: string }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Detail Header */}
        <div className="p-6 md:p-8 border-b border-slate-200 text-center bg-slate-50">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-4 leading-tight">
            올랑고 섬 호핑투어 사진 방출합니다 🌴 {wr_id && `#${wr_id}`}
          </h2>
          
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500 font-medium">
            <span className="text-slate-800 font-bold">바다여행자</span>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <span>2026.07.12</span>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div className="flex items-center gap-1"><Eye size={16} /> 1,205</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div className="flex items-center gap-1"><MessageCircle size={16} /> 12</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-12 prose prose-slate max-w-none text-center prose-img:rounded-2xl prose-img:mx-auto prose-img:shadow-md">
          <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop" alt="호핑투어 1" className="w-full max-w-3xl" />
          <p className="mt-4 mb-12">날씨가 너무 좋아서 물색이 예술이었어요.</p>
          
          <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop" alt="호핑투어 2" className="w-full max-w-3xl" />
          <p className="mt-4">선상에서 먹었던 라면 잊지 못합니다 ㅎㅎ</p>
        </div>
        
        <div className="p-6 md:p-8 flex justify-center border-t border-slate-100">
          <button className="flex items-center gap-2 px-8 py-3 bg-white border-2 border-rose-500 text-rose-500 font-bold rounded-full hover:bg-rose-50 transition-colors">
            <Heart size={20} className="fill-current" /> 좋아요 24
          </button>
        </div>
      </div>
      
      <DetailControls bo_table="gallery" />
      <CommentArea />
    </div>
  );
}
