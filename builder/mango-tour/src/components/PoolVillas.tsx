import { MapPin, Users, Bed, Bath, Waves, Car, MessageCircle, ChevronRight, Info } from 'lucide-react';
import { motion } from 'motion/react';

const villas = [
  {
    id: 1,
    title: '망고 마제스틱 오션뷰 풀빌라',
    location: '막탄 푼타엔가뇨',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop',
    guests: '최대 12인',
    bedrooms: '5개',
    bathrooms: '4개',
    hasPrivatePool: true,
    distance: '제이파크 10분, 공항 20분',
    priceInfo: '시즌별 상이 (게시글 확인)',
    labels: ['가족여행 추천', '바다 전망', '프라이빗 수영장'],
    isFeatured: true
  },
  {
    id: 2,
    title: '세라비 가든 프라이빗 빌라',
    location: '막탄 마리곤돈',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2950&auto=format&fit=crop',
    guests: '최대 8인',
    bedrooms: '3개',
    bathrooms: '3개',
    hasPrivatePool: true,
    distance: '막탄CC 15분',
    priceInfo: '1박 30만원대~',
    labels: ['골프여행 추천', '프라이빗 수영장'],
    isFeatured: false
  },
  {
    id: 3,
    title: '블루사파이어 패밀리 풀빌라',
    location: '세부 시티',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2874&auto=format&fit=crop',
    guests: '최대 15인',
    bedrooms: '6개',
    bathrooms: '5개',
    hasPrivatePool: true,
    distance: '아얄라몰 15분',
    priceInfo: '상세페이지 참고',
    labels: ['단체여행 추천', '시내 중심'],
    isFeatured: false
  },
  {
    id: 4,
    title: '코코넛 힐스 리조트형 빌라',
    location: '막탄 코르도바',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2787&auto=format&fit=crop',
    guests: '최대 10인',
    bedrooms: '4개',
    bathrooms: '3개',
    hasPrivatePool: true,
    distance: '공항 30분',
    priceInfo: '게시글 문의',
    labels: ['가족여행 추천', '공항 근처'],
    isFeatured: false
  }
];

export default function PoolVillas() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-3">망고투어 추천 세부 풀빌라</h2>
            <p className="text-slate-500 text-lg">가족여행, 단체여행, 골프여행에 어울리는 세부 풀빌라를 확인하세요.</p>
          </div>
          <a 
            href="/bbs/board.php?bo_table=poolvila" 
            className="text-navy-900 font-semibold hover:text-mango-600 transition-colors flex items-center gap-1 group bg-white hover:bg-mango-50 px-6 py-3 rounded-full border border-slate-200 hover:border-mango-200 shadow-sm"
          >
            풀빌라 전체보기 
            <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {villas.map((villa, index) => (
            <motion.div 
              key={villa.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
                villa.isFeatured ? 'md:col-span-2 lg:col-span-3 md:flex-row' : 'col-span-1'
              }`}
            >
              <div className={`relative overflow-hidden ${villa.isFeatured ? 'md:w-1/2 lg:w-3/5 aspect-square md:aspect-auto' : 'aspect-[4/3]'}`}>
                <img 
                  src={villa.image} 
                  alt={villa.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 pr-4">
                  {villa.labels.map(label => (
                    <span key={label} className="bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className={`p-6 md:p-8 flex flex-col flex-1 ${villa.isFeatured ? 'md:w-1/2 lg:w-2/5 justify-center' : ''}`}>
                <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-3">
                  <MapPin size={16} className="text-aqua-500" />
                  <span className="font-medium">{villa.location}</span>
                </div>
                
                <h3 className={`font-bold text-slate-800 mb-6 group-hover:text-navy-900 transition-colors ${villa.isFeatured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                  {villa.title}
                </h3>
                
                <div className={`grid grid-cols-2 gap-y-4 gap-x-2 mb-8 ${villa.isFeatured ? 'text-base' : 'text-sm'}`}>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users size={18} className="text-slate-400" />
                    <span>{villa.guests}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Bed size={18} className="text-slate-400" />
                    <span>{villa.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Bath size={18} className="text-slate-400" />
                    <span>{villa.bathrooms}</span>
                  </div>
                  {villa.hasPrivatePool && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Waves size={18} className="text-aqua-500" />
                      <span>단독 수영장</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-slate-600 col-span-2">
                    <Car size={18} className="text-slate-400 shrink-0" />
                    <span className="truncate">{villa.distance}</span>
                  </div>
                </div>
                
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                    <span className="text-slate-500 text-sm font-medium">예상 비용</span>
                    <span className="font-bold text-navy-900">{villa.priceInfo}</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <a href={`/bbs/board.php?bo_table=poolvila&wr_id=${villa.id}`} className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-1.5">
                      <Info size={18} /> 상세 정보
                    </a>
                    <a href={`/bbs/write.php?bo_table=poolvila_inquiry`} className="flex-1 text-center bg-mango-500 hover:bg-mango-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1.5">
                      <MessageCircle size={18} /> 문의하기
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
