import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  Award, 
  Star, 
  Medal,
  Calendar
} from 'lucide-react';

const awards = [
  {
    title: 'Annual Best Project Award',
    year: '2017',
    organization: 'Hopefluent Group',
    description: 'Yidianqian Consumer Finance Platform - 180M+ RMB transaction volume in first 6 months',
    icon: Trophy,
    color: 'gold',
  },
  {
    title: 'Internet Finance Innovation Award',
    year: '2018',
    organization: 'Hopefluent Group',
    description: 'Yizhongtong Business Management App - Covered 23 cities and 40+ channels',
    icon: Award,
    color: 'navy',
  },
  {
    title: 'Guangzhou Youth Federation Committee Member',
    year: '2017',
    organization: 'Guangzhou Municipal Government',
    description: 'Appointed as committee member of the 12th Guangzhou Youth Federation',
    icon: Star,
    color: 'teal',
  },
  {
    title: 'Tianhe District Youth Federation Committee Member',
    year: '2016',
    organization: 'Tianhe District Government',
    description: 'Appointed as committee member of the 4th Tianhe District Youth Federation',
    icon: Medal,
    color: 'navy',
  },
];

const patents = [
  'Financial Risk Alert Software V1.0',
  'Financial Market Reporting System V1.0',
  'Financial Institution Supervision Platform V1.0',
  'Financial Consumer Installment System V1.0',
  'Financial Credit Analysis System V1.0',
  'Financial Industry Marketing Management System V1.0',
  'Financial Asset Management System V1.0',
  'Real Estate Valuation System',
  'Yizhongtong Business Management System',
  'HFcredit Risk Control System',
  'AI Hopefluent Platform',
  'SRR Intelligent Case Processing System',
];

const colorClasses: Record<string, { bg: string; icon: string; border: string }> = {
  gold: {
    bg: 'bg-gold-50',
    icon: 'text-gold-500',
    border: 'border-gold-200',
  },
  navy: {
    bg: 'bg-navy-50',
    icon: 'text-navy-500',
    border: 'border-navy-200',
  },
  teal: {
    bg: 'bg-teal-50',
    icon: 'text-teal-500',
    border: 'border-teal-200',
  },
};

export default function Awards() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="awards"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-gold-200 text-gold-600">
            Awards & Recognition
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Honors & Achievements
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
        </div>

        {/* Awards Grid */}
        <div className="reveal opacity-0 stagger-1 grid md:grid-cols-2 gap-6 mb-16">
          {awards.map((award, index) => {
            const colors = colorClasses[award.color];
            return (
              <Card key={index} className="card-hover border border-slate-100 overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 ${colors.bg} rounded-lg`}>
                      <award.icon className={`h-6 w-6 ${colors.icon}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-navy-600">{award.title}</h4>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                        <Calendar className="h-4 w-4" />
                        {award.year}
                      </div>
                      <p className="text-sm font-medium text-teal-600 mb-2">{award.organization}</p>
                      <p className="text-sm text-slate-600">{award.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Patents & Copyrights */}
        <div className="reveal opacity-0 stagger-2">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-navy-50 rounded-lg">
                  <Award className="h-6 w-6 text-navy-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-500">Intellectual Property</h3>
                  <p className="text-sm text-slate-500">30+ Patents & Software Copyrights</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {patents.map((patent, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg"
                  >
                    <span className="text-teal-500 mt-0.5">•</span>
                    <span className="text-sm text-slate-700">{patent}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex flex-wrap gap-4 justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-navy-500">30+</div>
                    <div className="text-sm text-slate-500">Total Patents & Copyrights</div>
                  </div>
                  <div className="w-px bg-slate-200" />
                  <div className="text-center">
                    <div className="text-3xl font-bold text-teal-500">12</div>
                    <div className="text-sm text-slate-500">FinTech Systems</div>
                  </div>
                  <div className="w-px bg-slate-200" />
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold-500">9</div>
                    <div className="text-sm text-slate-500">AI Patents (2024-2025)</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
