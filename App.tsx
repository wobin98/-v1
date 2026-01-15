
import React, { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  TrendingDown, 
  AlertCircle, 
  Award, 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Info,
  ArrowUpRight
} from 'lucide-react';
import { generateThematicImage } from './services/geminiService';

interface BookDetail {
  title: string;
  author: string;
  desc: string;
  details: string;
}

const App: React.FC = () => {
  const [heroImg, setHeroImg] = useState<string>('');
  const [workImg, setWorkImg] = useState<string>('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loadImages = useCallback(async () => {
    try {
      const [hero, work] = await Promise.all([
        generateThematicImage("Abstract minimalist laboratory glassware, macro photography, steel and glass"),
        generateThematicImage("Elegant office organization, minimal documents stack, professional atmosphere")
      ]);
      if (hero) setHeroImg(hero);
      if (work) setWorkImg(work);
    } catch (e) {
      console.error("Failed to load thematic images", e);
    }
  }, []);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const stats = [
    { label: "중복 문서 감소율", value: "35%", icon: <FileText className="w-6 h-6" /> },
    { label: "문의 건수 감소", value: "30%", icon: <TrendingDown className="w-6 h-6" /> },
    { label: "오류 발생률 감소", value: "40%", icon: <AlertCircle className="w-6 h-6" /> },
  ];

  const experience = [
    {
      company: "A제약 주식회사",
      role: "사무 행정 담당",
      period: "2023.01 - 2024.12",
      description: "문서 관리 고도화, 전사 회의 기획 및 자료 준비, 유관 부서 커뮤니케이션 조율",
      achievement: "문서 관리 프로세스 표준화로 팀 내 업무 처리 속도 30% 개선"
    },
    {
      company: "B바이오 기업",
      role: "경영지원 인턴",
      period: "2022.07 - 2022.12",
      description: "인사/총무 데이터 전산화 보조, 정기 보고서 작성 지원, 부서 자산 관리",
      achievement: "데이터 검수 프로세스 도입으로 월간 보고 오기입 20% 감소"
    }
  ];

  const lectures: BookDetail[] = [
    { 
      title: "엑셀로 배우는 사무 자동화", 
      author: "김철수", 
      desc: "사무 업무 자동화를 위한 실무 중심 강의",
      details: "복잡한 수동 작업을 엑셀의 고급 기능을 활용해 자동화하는 실무 테크닉을 다룹니다. 업무 시간 단축의 핵심 노하우를 제공합니다."
    },
    { 
      title: "업무를 표준화하는 기술", 
      author: "이영희", 
      desc: "반복 업무를 줄이는 프로세스 개선 방법 소개",
      details: "업무 매뉴얼 작성법부터 프로세스 가시화까지, 조직의 업무 효율을 극대화하는 표준화 전략을 구체적인 사례와 함께 제시합니다."
    },
    { 
      title: "일 잘하는 사무직의 문서력", 
      author: "박민수", 
      desc: "체계적인 문서 작성과 관리 노하우",
      details: "가독성 높은 보고서 작성법과 논리적 문서 구조 설계 능력을 배양합니다. 전문적인 비즈니스 라이팅 역량을 강화합니다."
    }
  ];

  return (
    <div className="min-h-screen selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6 flex justify-between items-center ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
        <a 
          href="#" 
          onClick={scrollToTop}
          className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform origin-left"
        >
          ADMIN EXPERT
        </a>
        
        <div className="hidden md:flex gap-12 text-sm font-bold uppercase tracking-widest">
          {['about', 'experience', 'projects', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} className="hover:opacity-50 transition-opacity relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button 
          className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 text-4xl font-black uppercase tracking-tighter transition-transform duration-700 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {['about', 'experience', 'projects', 'contact'].map((item) => (
          <a key={item} href={`#${item}`} onClick={() => setIsMenuOpen(false)} className="hover:italic transition-all">
            {item}
          </a>
        ))}
      </div>

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col justify-end p-6 md:p-12 overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          {heroImg ? (
            <img src={heroImg} className="w-full h-full object-cover opacity-50 grayscale fade-in" alt="Hero Background" />
          ) : (
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center animate-pulse">
              <span className="text-white/20 uppercase tracking-widest">Generating Visual...</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl w-full mx-auto pb-12">
          <h1 className="vucko-text text-[18vw] md:text-[14vw] font-black uppercase leading-[0.75] mb-8 select-none">
            PHARMA<br/>ADMIN
          </h1>
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <p className="text-xl md:text-2xl font-light leading-tight max-w-xl text-zinc-400">
              제약 산업 특유의 규정과 정확성을 바탕으로,<br/>
              행정 효율을 혁신하는 사무 운영 전문가입니다.
            </p>
            <div className="flex flex-col md:items-end gap-6">
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-500">Based in Seoul, South Korea</span>
              <a href="#contact" className="group bg-white text-black px-10 py-5 font-black text-sm tracking-widest uppercase rounded-full hover:bg-zinc-200 transition-all flex items-center gap-3">
                Collaborate with me <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section id="about" className="py-32 md:py-64 px-6 md:px-12 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-24">
            <div className="w-16 h-[2px] bg-black"></div>
            <span className="uppercase tracking-[0.4em] text-xs font-black italic">Key Performance Indicators</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="border-t-[3px] border-black pt-12 flex flex-col gap-6 group cursor-default">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest opacity-30">Pillar 0{idx+1}</span>
                  <div className="p-3 bg-black text-white rounded-full scale-75 group-hover:scale-100 transition-transform">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-[clamp(80px,10vw,140px)] font-black tracking-tighter leading-none group-hover:translate-x-6 transition-transform duration-700 ease-out">
                  {stat.value}
                </div>
                <div className="text-2xl font-black uppercase tracking-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-32 md:py-64 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="vucko-text text-[12vw] font-black uppercase mb-32 opacity-10 select-none">CAREER PATH</h2>
          
          <div className="space-y-40">
            {experience.map((exp, idx) => (
              <div key={idx} className="grid md:grid-cols-12 gap-12 group relative">
                <div className="md:col-span-4 sticky top-32 h-fit">
                  <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">{exp.company}</h3>
                  <div className="flex flex-col gap-1">
                    <span className="text-xl font-medium text-zinc-400">{exp.role}</span>
                    <span className="text-xs font-black uppercase tracking-widest opacity-40">{exp.period}</span>
                  </div>
                </div>
                <div className="md:col-span-8 flex flex-col justify-center border-l border-white/10 pl-12 py-4">
                  <p className="text-2xl md:text-3xl font-light leading-snug mb-12 text-zinc-300 group-hover:text-white transition-colors">
                    {exp.description}
                  </p>
                  <div className="inline-flex items-center gap-4 text-emerald-400 font-black text-sm tracking-widest uppercase italic bg-emerald-400/5 self-start px-6 py-3 rounded-full border border-emerald-400/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    {exp.achievement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Quote Section */}
      <section className="h-[70vh] relative overflow-hidden flex items-center justify-center">
        {workImg && <img src={workImg} className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.2] scale-105 hover:scale-110 transition-transform duration-[10s]" alt="Work Background" />}
        <div className="relative z-10 text-center px-6">
          <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-none">
            PRECISION<br/><span className="italic text-zinc-500">IS THE NEW</span><br/>EFFICIENCY
          </h3>
          <div className="w-24 h-1 bg-white mx-auto mt-8"></div>
        </div>
      </section>

      {/* Resources & DB Section */}
      <section id="projects" className="py-32 md:py-64 px-6 md:px-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-32 items-start">
            <div>
              <div className="flex items-center gap-4 mb-24">
                <div className="w-16 h-[2px] bg-white/20"></div>
                <span className="uppercase tracking-[0.4em] text-xs font-black opacity-40 italic">Academic & Literary Resources</span>
              </div>
              <div className="space-y-16">
                {lectures.map((lecture, idx) => (
                  <div key={idx} className="group cursor-pointer" onClick={() => setSelectedBook(lecture)}>
                    <div className="flex items-start gap-6 mb-4">
                      <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all">📖</span>
                      <div>
                        <h4 className="text-2xl font-black uppercase tracking-tight group-hover:text-emerald-400 transition-colors mb-2">{lecture.title}</h4>
                        <p className="text-sm font-bold opacity-30 uppercase tracking-widest">by {lecture.author}</p>
                      </div>
                    </div>
                    <p className="text-zinc-500 font-light leading-relaxed pl-16 group-hover:text-zinc-300 transition-colors">
                      {lecture.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-12">
              <a href="https://www.notion.so/2e9a8c9753d580a29264e998cb17f121" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden p-12 bg-white text-black rounded-2xl flex justify-between items-end transition-transform active:scale-95">
                <div className="relative z-10">
                  <span className="block text-xs font-black uppercase tracking-widest mb-4 opacity-50">Archive</span>
                  <h4 className="text-5xl font-black tracking-tighter uppercase leading-none">PROJECT<br/>DATABASE</h4>
                </div>
                <div className="relative z-10 p-4 bg-black text-white rounded-full group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight size={32} />
                </div>
              </a>
              
              <a href="https://www.notion.so/2e9a8c9753d580a485efd13fc30ea8bd" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden p-12 border border-white/10 rounded-2xl flex justify-between items-end hover:bg-white/5 transition-colors active:scale-95">
                <div>
                  <span className="block text-xs font-black uppercase tracking-widest mb-4 opacity-30">Expertise</span>
                  <h4 className="text-5xl font-black tracking-tighter uppercase leading-none">TECHNICAL<br/>SKILLSET</h4>
                </div>
                <div className="p-4 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <ArrowUpRight size={32} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Professional Footer */}
      <footer id="contact" className="py-32 md:py-64 px-6 md:px-12 bg-zinc-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-32 mb-48">
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="vucko-text text-[10vw] font-black uppercase leading-[0.7] mb-12">GET IN<br/>TOUCH</h2>
                <p className="text-2xl font-light text-zinc-500 max-w-sm leading-snug">
                  제약 행정의 표준을 제시합니다.<br/>
                  함께 성장할 파트너를 기다립니다.
                </p>
              </div>
              <div className="mt-16 text-xs font-black uppercase tracking-[0.5em] text-zinc-700 select-none">
                ADMIN EXPERT PORTFOLIO V1.0
              </div>
            </div>
            
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-xs font-black uppercase tracking-widest opacity-30">Contact Channel</span>
                <div className="grid gap-6">
                  {[
                    { icon: <Phone size={24} />, label: "Mobile", value: "010-9264-5900", href: "tel:01092645900" },
                    { icon: <Mail size={24} />, label: "Email", value: "littleubinwoo@naver.com", href: "mailto:littleubinwoo@naver.com" },
                    { icon: <MapPin size={24} />, label: "Office", value: "Seoul, South Korea", href: null }
                  ].map((item, i) => (
                    item.href ? (
                      <a key={i} href={item.href} className="group flex items-center gap-8 p-8 border border-white/5 rounded-2xl hover:bg-white hover:text-black transition-all duration-500">
                        <div className="p-4 rounded-full border border-current opacity-30 group-hover:opacity-100 transition-opacity">
                          {item.icon}
                        </div>
                        <div>
                          <span className="block text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-50">{item.label}</span>
                          <span className="text-2xl font-bold tracking-tight">{item.value}</span>
                        </div>
                      </a>
                    ) : (
                      <div key={i} className="flex items-center gap-8 p-8 border border-white/5 rounded-2xl">
                        <div className="p-4 rounded-full border border-current opacity-30">
                          {item.icon}
                        </div>
                        <div>
                          <span className="block text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-50">{item.label}</span>
                          <span className="text-2xl font-bold tracking-tight">{item.value}</span>
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="vucko-text text-8xl md:text-[14vw] font-black opacity-[0.03] select-none absolute bottom-0 left-0 -mb-12">ADMIN EXPERT</div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
              © 2024 Administrative Specialist. All rights reserved.
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-600">
              <a href="#" onClick={scrollToTop} className="hover:text-white transition-colors">Back to top ↑</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Detailed Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 backdrop-blur-3xl bg-black/60 transition-opacity fade-in">
          <div className="relative bg-zinc-100 text-black w-full max-w-4xl p-12 md:p-24 rounded-[32px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <button 
                onClick={() => setSelectedBook(null)}
                className="p-4 hover:bg-black/5 rounded-full transition-colors group"
                aria-label="Close"
              >
                <X size={32} className="group-hover:rotate-90 transition-transform" />
              </button>
            </div>
            
            <div className="relative z-10">
              <span className="text-7xl block mb-12 animate-bounce">📖</span>
              <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 leading-[0.85]">{selectedBook.title}</h3>
              <p className="text-xl font-bold text-zinc-400 mb-12 uppercase tracking-widest tracking-tighter italic">— {selectedBook.author}</p>
              
              <div className="grid md:grid-cols-2 gap-16 border-t border-black/10 pt-12">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-6 block">Course Overview</span>
                  <p className="text-2xl font-bold leading-tight">{selectedBook.desc}</p>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-6 block">Key Learnings</span>
                  <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                    {selectedBook.details}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => setSelectedBook(null)}
                className="mt-16 bg-black text-white px-12 py-5 font-black text-sm tracking-widest uppercase rounded-full hover:bg-zinc-800 transition-all active:scale-95 shadow-xl"
              >
                Return to portfolio
              </button>
            </div>

            {/* Background Accent */}
            <div className="absolute -bottom-24 -right-24 text-[300px] font-black text-black/5 select-none pointer-events-none">
              BOOK
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
