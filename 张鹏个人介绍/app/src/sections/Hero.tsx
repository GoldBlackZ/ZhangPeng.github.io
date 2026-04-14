import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, Download, Briefcase } from 'lucide-react';

const skillTags = [
  'AI Commercialization',
  'FinTech Risk Control',
  'Big Data Analytics',
  'Product Management',
  'Digital Transformation',
  'AI Agents',
  'RAG Systems',
  'Cross-Functional Leadership',
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToResume = () => {
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50"
    >
      {/* Subtle tech background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-navy-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#0A2463 1px, transparent 1px), linear-gradient(90deg, #0A2463 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto section-padding py-20 lg:py-32">
        <div className="text-center space-y-8">
          {/* Name */}
          <div className="reveal opacity-0">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight">
              <span className="text-navy-500">ZHANG</span>{' '}
              <span className="text-teal-500">Peng</span>
            </h1>
          </div>

          {/* Primary Headline */}
          <div className="reveal opacity-0 stagger-1">
            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-navy-600">
              AI Product Operations Director | Digital Strategy Leader
            </p>
          </div>

          {/* Secondary Headline */}
          <div className="reveal opacity-0 stagger-2">
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Bridging AI Technology and Business Value | 10+ Years in FinTech & PropTech
            </p>
          </div>

          {/* Skill Tags */}
          <div className="reveal opacity-0 stagger-3">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
              {skillTags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium bg-navy-50 text-navy-600 border border-navy-100 hover:bg-navy-100 transition-colors"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="reveal opacity-0 stagger-4 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-navy-500 hover:bg-navy-600 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Briefcase className="mr-2 h-5 w-5" />
              View My Projects
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToResume}
              className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="reveal opacity-0 stagger-5 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 pt-12 max-w-4xl mx-auto">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '50+', label: 'Enterprise Clients' },
              { value: '30+', label: 'Patents & Copyrights' },
              { value: '10B+', label: 'RMB Transaction Volume' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-500">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-navy-400" />
      </div>
    </section>
  );
}
