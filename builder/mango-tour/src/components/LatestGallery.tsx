import { Eye, ChevronRight, ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

const galleryPosts = [
  {
    id: 1,
    title: '올랑고 섬 호핑투어 사진 방출합니다 🌴',
    author: '바다여행자',
    views: '1,205',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop'
  },
  {
    id: 2,
    title: '보홀 안경원숭이 너무 귀여워요 ㅠㅠ',
    author: '세부홀릭',
    views: '890',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2940&auto=format&fit=crop'
  },
  {
    id: 3,
    title: '크림슨 리조트 수영장 풍경',
    author: '호캉스매니아',
    views: '2,400',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2874&auto=format&fit=crop'
  },
  {
    id: 4,
    title: '막탄 맛집 해산물 파티 인증샷',
    author: '먹보요정',
    views: '3,150',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 5,
    title: '세부 밤바다 야경',
    author: '밤마실',
    views: '950',
    image: null // fallback test
  },
  {
    id: 6,
    title: '투말록 폭포 인생샷 건졌어요',
    author: '사진작가',
    views: '1,820',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop'
  },
  {
    id: 7,
    title: '산페드로 요새 나들이',
    author: '역사탐방',
    views: '670',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop'
  },
  {
    id: 8,
    title: '가와산 캐녀닝 완전 익스트림!',
    author: '모험가',
    views: '4,500',
    image: 'https://images.unsplash.com/photo-1544551763-92ab472cad5d?q=80&w=2940&auto=format&fit=crop'
  }
];

export default function LatestGallery() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900 mb-2">사진으로 먼저 떠나는 세부 여행</h2>
            <p className="text-slate-500">여행자들의 아름다운 순간들</p>
          </div>
          <a 
            href="/bbs/board.php?bo_table=gallery" 
            className="hidden md:flex items-center gap-1 text-slate-500 hover:text-aqua-600 font-medium transition-colors"
          >
            전체보기 <ChevronRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryPosts.map((post, index) => (
            <motion.a 
              key={post.id}
              href={`/bbs/board.php?bo_table=gallery&wr_id=${post.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-3 bg-slate-200">
                {post.image ? (
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100 group-hover:scale-105 transition-transform duration-500">
                    <ImageIcon size={32} className="mb-2 opacity-50" />
                    <span className="text-xs">No Image</span>
                  </div>
                )}
                {/* Overlay gradient for hover effect */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              
              <div className="px-1">
                <h4 className="font-bold text-slate-800 text-sm md:text-base line-clamp-1 group-hover:text-aqua-600 transition-colors mb-1">
                  {post.title}
                </h4>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{post.author}</span>
                  <div className="flex items-center gap-1">
                    <Eye size={12} />
                    <span>{post.views}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <a href="/bbs/board.php?bo_table=gallery" className="inline-block px-6 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-full w-full shadow-sm">
            갤러리 전체보기
          </a>
        </div>
      </div>
    </section>
  );
}
