import { PenSquare, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const trustFeatures = [
  '실제 여행자가 공유하는 정보',
  '세부 현지 소식 업데이트',
  '생생한 여행후기와 사진',
  '모바일에서 편리한 정보 확인',
  '여행 전 궁금한 내용을 자유롭게 질문'
];

export default function CommunityCTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-mango-50/50 to-transparent -z-10 hidden md:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900 rounded-[2.5rem] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Inner decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-mango-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-aqua-500 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            <div className="text-center lg:text-left flex-1 max-w-2xl">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-mango-400 text-sm font-bold tracking-wider uppercase mb-6 border border-white/10">
                Community
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
                세부 여행이 궁금하신가요?
              </h2>
              <p className="text-lg md:text-xl text-slate-300 mb-10 text-balance font-light">
                직접 다녀온 여행자들과 세부 현지 생활자들에게 질문해보세요.
                망고투어 커뮤니티에서 유용한 팁을 나눌 수 있습니다.
              </p>
              
              <a 
                href="/bbs/write.php?bo_table=free" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-mango-500 hover:bg-mango-600 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-mango-500/20 w-full sm:w-auto"
              >
                <PenSquare size={20} />
                여행 질문 남기기
              </a>
            </div>

            <div className="flex-1 w-full lg:w-auto">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-3xl">
                <h3 className="text-white font-bold text-lg mb-6 border-b border-white/10 pb-4">
                  망고투어 커뮤니티의 장점
                </h3>
                <ul className="space-y-4">
                  {trustFeatures.map((feature, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-slate-200"
                    >
                      <CheckCircle2 className="text-mango-400 shrink-0 mt-0.5" size={20} />
                      <span className="font-medium text-[15px]">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
