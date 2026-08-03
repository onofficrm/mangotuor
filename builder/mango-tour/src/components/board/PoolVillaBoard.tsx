import { useState } from 'react';
import { MapPin, Users, Bed, Bath, Waves, Car, MessageCircle, ChevronRight, Info } from 'lucide-react';
import { BoardControls, Pagination, CommentArea, DetailControls } from './BoardShared';

const villaImages = [
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2950&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2874&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2787&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2940&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop',
];

const villas = Array.from({ length: 9 }).map((_, i) => ({
  id: 100 - i,
  title: `망고 마제스틱 오션뷰 풀빌라 ${i + 1}`,
  location: i % 2 === 0 ? '막탄 푼타엔가뇨' : '세부 시티',
  guests: '최대 12인',
  bedrooms: '5개',
  bathrooms: '4개',
  hasPrivatePool: true,
  distance: '제이파크 10분, 공항 20분',
  priceInfo: '게시글 문의',
  labels: i % 2 === 0 ? ['가족여행 추천', '바다 전망'] : ['골프여행 추천', '단독 수영장'],
  image: villaImages[i],
}));

export function PoolVillaBoardList() {
  const [selectedRegion, setSelectedRegion] = useState('전체');
  
  const regions = ['전체', '세부', '막탄'];
  
  const filteredVillas = villas.filter(villa => {
    if (selectedRegion === '전체') return true;
    return villa.location.includes(selectedRegion);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BoardControls bo_table="poolvila" />
      
      {/* Region Filter */}
      <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
        {regions.map(region => (
          <button
            key={region}
            onClick={() => setSelectedRegion(region)}
            className={`px-6 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${
              selectedRegion === region
                ? 'bg-navy-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {region}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredVillas.map((villa) => (
          <div 
            key={villa.id}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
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
            
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-3">
                <MapPin size={16} className="text-aqua-500" />
                <span className="font-medium">{villa.location}</span>
              </div>
              
              <h3 className="font-bold text-slate-800 text-xl mb-6 group-hover:text-navy-900 transition-colors">
                {villa.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8 text-sm">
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
          </div>
        ))}
      </div>
      
      <Pagination />
    </div>
  );
}

export function PoolVillaBoardDetail({ wr_id }: { wr_id: string }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Villa Header & Main Image */}
      <div className="mb-12">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-navy-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold">가족여행 추천</span>
          <span className="bg-mango-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold">바다 전망</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-navy-900 mb-4 leading-tight">
          망고 마제스틱 오션뷰 풀빌라 {wr_id && `#${wr_id}`}
        </h2>
        <div className="flex items-center gap-2 text-slate-500 font-medium mb-8">
          <MapPin size={20} className="text-aqua-500" />
          <span className="text-lg">막탄 푼타엔가뇨 (제이파크 리조트 인근 10분 거리)</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-[400px] md:h-[500px]">
          <div className="md:col-span-1 lg:col-span-2 h-full rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop" alt="메인" className="w-full h-full object-cover" />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            <div className="flex-1 rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2874&auto=format&fit=crop" alt="서브1" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2950&auto=format&fit=crop" alt="서브2" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-bold text-lg">+ 사진 더보기</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="flex-1">
          {/* Quick Info Bar */}
          <div className="flex flex-wrap gap-6 py-6 border-y border-slate-200 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                <Users size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500">이용 인원</div>
                <div className="font-bold text-navy-900">최대 12인</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                <Bed size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500">침실</div>
                <div className="font-bold text-navy-900">5개</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                <Bath size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500">욕실</div>
                <div className="font-bold text-navy-900">4개</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-aqua-50 rounded-full flex items-center justify-center text-aqua-600">
                <Waves size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500">부대시설</div>
                <div className="font-bold text-navy-900">단독 수영장</div>
              </div>
            </div>
          </div>

          <div className="prose prose-slate max-w-none prose-headings:text-navy-900">
            <h3>풀빌라 소개</h3>
            <p>
              탁 트인 바다 전망과 넓은 프라이빗 수영장을 갖춘 최고급 풀빌라입니다.
              대가족 여행이나 골프 모임 등 단체 여행객에게 최적화된 시설을 자랑합니다.
            </p>
            
            <h3>객실 안내</h3>
            <ul>
              <li>마스터 베드룸 (킹사이즈 베드 1, 전용 욕실, 오션뷰 발코니)</li>
              <li>게스트 룸 1, 2 (퀸사이즈 베드 1, 전용 욕실)</li>
              <li>게스트 룸 3, 4 (싱글 베드 2)</li>
            </ul>

            <h3>부대 시설</h3>
            <ul>
              <li>15m 대형 프라이빗 인피니티 풀</li>
              <li>야외 바베큐 시설 및 다이닝 에어리어</li>
              <li>당구대, 노래방 기기 완비</li>
              <li>초고속 무료 Wi-Fi</li>
            </ul>

            <h3>이용 안내 및 주의사항</h3>
            <p>
              체크인은 오후 3시, 체크아웃은 오전 11시입니다.<br />
              풀빌라 내 실내 흡연은 엄격히 금지되어 있으며, 적발 시 클리닝 비용이 청구될 수 있습니다.
            </p>
          </div>
          
          <DetailControls bo_table="poolvila" />
          <CommentArea />
        </div>

        {/* Floating Action / Sidebar */}
        <div className="lg:w-80 shrink-0">
          <div className="sticky top-28 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 md:p-8">
            <h3 className="font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">예약 안내</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">1박 기준</span>
                <span className="text-2xl font-bold text-navy-900">문의요망</span>
              </div>
              <p className="text-xs text-slate-400 bg-slate-50 p-3 rounded-lg">
                성수기, 비수기 및 인원 수에 따라 요금이 변동될 수 있습니다. 정확한 견적은 문의를 통해 확인해주세요.
              </p>
            </div>
            
            <a 
              href={`/bbs/write.php?bo_table=poolvila_inquiry`}
              className="w-full flex items-center justify-center gap-2 bg-mango-500 hover:bg-mango-600 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-mango-500/30 text-lg mb-3"
            >
              <MessageCircle size={20} />
              예약 문의하기
            </a>
            
            <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-colors text-sm">
              카카오톡 채널 상담
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Fixed Bottom Bar */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-white border-t border-slate-200 p-4 z-40 flex items-center gap-4">
        <div className="flex-1">
          <span className="block text-xs text-slate-500">1박 기준</span>
          <span className="font-bold text-navy-900">게시글 문의</span>
        </div>
        <a 
          href={`/bbs/write.php?bo_table=poolvila_inquiry`}
          className="flex-1 flex items-center justify-center gap-2 bg-mango-500 text-white font-bold py-3 rounded-xl shadow-md"
        >
          문의하기
        </a>
      </div>
    </div>
  );
}
