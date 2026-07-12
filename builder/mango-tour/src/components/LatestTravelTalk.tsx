import { MessageCircle, Eye, Clock, Flame, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const featuredPost = {
  id: 1,
  title: '막탄 3박 4일 가족여행 리얼 후기 (일정표, 경비 포함)',
  excerpt: '부모님 모시고 다녀온 세부 여행! 우기라서 걱정했는데 날씨 요정이 도와줘서 완벽했습니다. 제이파크 리조트 후기부터 렌트카 정보까지 상세히 적어봤어요.',
  author: '세부러버',
  date: '2026.07.12',
  views: '2,304',
  comments: '45',
  image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop',
  isNew: true,
  isHot: true,
};

const recentPosts = [
  {
    id: 2,
    title: '입국심사 요즘 얼마나 걸리나요?',
    excerpt: '다음주 출국인데 이트래블 작성은 다 했고, 혹시 밤 비행기로 도착하면 보통 얼마나 대기하는지 아시는 분 계실까요?',
    author: '여행준비생',
    date: '2시간 전',
    views: '128',
    comments: '5',
    isNew: true,
    isHot: false,
  },
  {
    id: 3,
    title: '탑스힐 야경 보러 가는 방법 추천 부탁드려요',
    excerpt: '렌트카 없이 그랩이나 택시로 다녀오신 분 계실까요? 왕복으로 잡아야 하는지, 비용은 어느정도 드는지 궁금합니다.',
    author: '밤마실',
    date: '5시간 전',
    views: '342',
    comments: '12',
    isNew: false,
    isHot: false,
  },
  {
    id: 4,
    title: '환전 꿀팁! 100달러짜리로 가져가는게 무조건 이득입니다',
    excerpt: '아얄라몰 환전소에서 바꿨는데 환율 젤 좋네요. 50달러랑 100달러 환율 쳐주는게 다르니 꼭 큰 단위 달러로 가져가세요.',
    author: '알뜰살뜰',
    date: '하루 전',
    views: '1,502',
    comments: '28',
    isNew: false,
    isHot: true,
  },
  {
    id: 5,
    title: '모알보알 거북이 후기 (사진 있음)',
    excerpt: '정어리떼랑 거북이 보고 왔어요. 스노클링 장비는 개인꺼 챙겨가면 더 좋고, 방수팩 꼭 튼튼한걸로 가져가세요!',
    author: '물개',
    date: '하루 전',
    views: '850',
    comments: '16',
    isNew: false,
    isHot: false,
  }
];

export default function LatestTravelTalk() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900 mb-2">여행자들이 지금 많이 보는 이야기</h2>
            <p className="text-slate-500">생생한 리뷰와 꿀팁을 확인하세요</p>
          </div>
          <a 
            href="/bbs/board.php?bo_table=free" 
            className="hidden md:flex items-center gap-1 text-slate-500 hover:text-mango-600 font-medium transition-colors"
          >
            전체보기 <ChevronRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          <motion.a 
            href={`/bbs/board.php?bo_table=free&wr_id=${featuredPost.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group block relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto bg-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute inset-0">
              <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent"></div>
            </div>
            
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
              <div className="flex gap-2 mb-4">
                {featuredPost.isHot && (
                  <span className="bg-rose-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                    <Flame size={12} /> HOT
                  </span>
                )}
                {featuredPost.isNew && (
                  <span className="bg-mango-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                    <Sparkles size={12} /> NEW
                  </span>
                )}
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 line-clamp-2 leading-tight">
                {featuredPost.title}
              </h3>
              <p className="text-white/80 line-clamp-2 mb-5 text-sm md:text-base text-balance">
                {featuredPost.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <span className="font-medium text-white">{featuredPost.author}</span>
                <span className="w-1 h-1 bg-white/30 rounded-full"></span>
                <div className="flex items-center gap-1"><Clock size={14} /> {featuredPost.date}</div>
                <div className="flex items-center gap-1"><Eye size={14} /> {featuredPost.views}</div>
                <div className="flex items-center gap-1"><MessageCircle size={14} /> {featuredPost.comments}</div>
              </div>
            </div>
          </motion.a>

          {/* Recent Posts List */}
          <div className="flex flex-col justify-between gap-4">
            {recentPosts.map((post, index) => (
              <motion.a 
                key={post.id}
                href={`/bbs/board.php?bo_table=free&wr_id=${post.id}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-5 md:p-6 rounded-2xl md:rounded-[2rem] border border-slate-100/80 hover:border-mango-200 bg-white hover:bg-mango-50/50 hover:shadow-xl hover:shadow-mango-100/50 transition-all duration-300"
              >
                <div className="flex gap-2 mb-3">
                  {post.isHot && (
                    <span className="text-rose-500 text-[10px] md:text-xs font-bold border border-rose-200 bg-rose-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Flame size={12} /> HOT
                    </span>
                  )}
                  {post.isNew && (
                    <span className="text-mango-600 text-[10px] md:text-xs font-bold border border-mango-200 bg-mango-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles size={12} /> NEW
                    </span>
                  )}
                </div>
                <h4 className="text-lg md:text-xl font-bold text-slate-800 mb-2 group-hover:text-mango-600 transition-colors line-clamp-1">
                  {post.title}
                </h4>
                <p className="text-slate-500 text-sm md:text-base line-clamp-1 mb-5">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs md:text-sm text-slate-400 font-medium">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-600">{post.author}</span>
                    <div className="flex items-center gap-1"><Clock size={14} /> {post.date}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 group-hover:text-mango-500 transition-colors"><Eye size={14} /> {post.views}</div>
                    <div className="flex items-center gap-1 group-hover:text-mango-500 transition-colors"><MessageCircle size={14} /> {post.comments}</div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 md:hidden text-center">
          <a href="/bbs/board.php?bo_table=free" className="inline-block px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-full w-full">
            여행톡 전체보기
          </a>
        </div>
      </div>
    </section>
  );
}
