import { BaggageClaim, PlaneTakeoff, CircleDollarSign, Bus, Wifi, ShieldAlert, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const guides = [
  {
    icon: BaggageClaim,
    title: '세부 여행 준비물',
    description: '여권부터 상비약까지 완벽 체크리스트',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    hover: 'hover:border-indigo-200 hover:shadow-indigo-100'
  },
  {
    icon: PlaneTakeoff,
    title: '공항에서 숙소 이동하기',
    description: '공항 픽업, 화이트 택시, 그랩 이용법',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    hover: 'hover:border-sky-200 hover:shadow-sky-100'
  },
  {
    icon: CircleDollarSign,
    title: '환전과 페소 사용법',
    description: '이중환전 꿀팁과 팁 문화 완벽 가이드',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    hover: 'hover:border-emerald-200 hover:shadow-emerald-100'
  },
  {
    icon: Bus,
    title: '세부 교통 이용방법',
    description: '지프니, 하발하발, 그랩 장단점 비교',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    hover: 'hover:border-amber-200 hover:shadow-amber-100'
  },
  {
    icon: Wifi,
    title: '유심과 인터넷 사용방법',
    description: '글로브 vs 스마트 현지 유심 추천',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    hover: 'hover:border-purple-200 hover:shadow-purple-100'
  },
  {
    icon: ShieldAlert,
    title: '여행 중 응급상황 대처',
    description: '병원, 경찰서 연락처 및 대처 매뉴얼',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    hover: 'hover:border-rose-200 hover:shadow-rose-100'
  }
];

export default function TravelGuides() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-mango-500 font-bold tracking-wider uppercase text-sm mb-2 block">Travel Guide</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
            세부 여행 가이드
          </h2>
          <p className="text-slate-500 text-lg">
            초보 여행자도 걱정 없는 세부 여행 필수 정보
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <motion.a
              key={guide.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 flex flex-col ${guide.hover}`}
            >
              <div className={`w-14 h-14 ${guide.bg} ${guide.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <guide.icon size={28} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-navy-900 transition-colors">
                {guide.title}
              </h3>
              <p className="text-slate-500 mb-6 flex-1 text-sm">
                {guide.description}
              </p>
              <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-mango-500 transition-colors mt-auto">
                자세히 보기 <ArrowRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
