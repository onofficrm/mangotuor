import { Map, Clock, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const courses = [
  {
    id: 1,
    title: '세부 3박 4일 가족여행',
    subtitle: '리조트 휴양과 알찬 관광을 동시에',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop',
    duration: '3박 4일',
    target: '가족',
    tags: ['제이파크', '여유로운일정', '키즈프렌들리']
  },
  {
    id: 2,
    title: '막탄 호핑투어 중심 여행',
    subtitle: '바다를 사랑하는 물개들을 위한 코스',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop',
    duration: '2박 3일',
    target: '커플/친구',
    tags: ['스노클링', '해산물맛집', '마사지']
  },
  {
    id: 3,
    title: '세부 시티투어 하루 코스',
    subtitle: '역사와 야경, 쇼핑까지 꽉 찬 하루',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2874&auto=format&fit=crop',
    duration: '1일',
    target: '누구나',
    tags: ['산페드로요새', '아얄라몰', '탑스힐']
  },
  {
    id: 4,
    title: '골프와 휴양을 함께 즐기는 코스',
    subtitle: '라운딩 후 마사지로 푸는 피로',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2940&auto=format&fit=crop',
    duration: '3박 4일',
    target: '성인/모임',
    tags: ['막탄CC', '럭셔리풀빌라', '프라이빗']
  }
];

export default function RecommendedCourses() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-aqua-500 font-bold tracking-wider uppercase text-sm mb-2 block">Recommended Course</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-3">추천 여행코스</h2>
            <p className="text-slate-500 text-lg">어떻게 가야 할지 막막하다면? 일정별 맞춤 코스 제안</p>
          </div>
          <button className="text-navy-900 font-semibold hover:text-mango-600 transition-colors flex items-center gap-1 group bg-slate-50 hover:bg-mango-50 px-5 py-2.5 rounded-full border border-slate-200 hover:border-mango-200">
            코스 전체보기 
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {courses.map((course, index) => (
            <motion.a 
              key={course.id}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col sm:flex-row bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-mango-200"
            >
              <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto relative overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-6 sm:p-8 sm:w-3/5 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-navy-900 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                  {course.subtitle}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 text-sm font-bold text-slate-700 mt-auto pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-mango-500" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={16} className="text-aqua-500" />
                    <span>{course.target}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
