import { Building2, Anchor, Utensils, Sparkles, Bus, Flag, MessageCircle, HelpCircle } from 'lucide-react';

const quickMenus = [
  { name: '풀빌라', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50' },
  { name: '호핑투어', icon: Anchor, color: 'text-aqua-500', bg: 'bg-aqua-50' },
  { name: '맛집', icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50' },
  { name: '마사지', icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
  { name: '교통', icon: Bus, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { name: '골프', icon: Flag, color: 'text-green-600', bg: 'bg-green-50' },
  { name: '여행후기', icon: MessageCircle, color: 'text-rose-500', bg: 'bg-rose-50' },
  { name: '여행질문', icon: HelpCircle, color: 'text-mango-500', bg: 'bg-mango-50' },
];

export default function QuickMenu() {
  return (
    <section className="relative z-30 -mt-10 md:-mt-16 mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl md:rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-white p-6 md:p-8">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
            {quickMenus.map((menu) => (
              <a 
                key={menu.name} 
                href="#" 
                className="flex flex-col items-center justify-center gap-3 group"
              >
                <div className={`w-14 h-14 md:w-16 md:h-16 ${menu.bg} rounded-2xl flex items-center justify-center group-hover:-translate-y-2 group-hover:shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition-all duration-300`}>
                  <menu.icon className={`${menu.color} w-6 h-6 md:w-7 md:h-7 group-hover:scale-110 transition-transform duration-300`} strokeWidth={2} />
                </div>
                <span className="text-xs md:text-sm font-bold text-slate-700 group-hover:text-mango-500 transition-colors">
                  {menu.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
