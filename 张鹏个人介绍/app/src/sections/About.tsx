import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, TrendingUp, Users, CheckCircle } from 'lucide-react';

const education = [
  {
    school: 'Lingnan University',
    location: 'Hong Kong',
    degree: 'MSc in AI Business Analysis (AIBA)',
    period: '2024 - 2025 (Expected June)',
    gpa: 'GPA: 3.67/4.0',
    icon: GraduationCap,
  },
  {
    school: 'George Washington University',
    location: 'USA',
    degree: 'MS in Electrical Engineering',
    period: '2010 - 2012',
    gpa: '',
    icon: GraduationCap,
  },
  {
    school: 'North China Electric Power University',
    location: 'Beijing, China (211 Project)',
    degree: 'BS in Materials Science & Engineering',
    period: '2005 - 2009',
    gpa: '',
    icon: GraduationCap,
  },
];

const advantages = [
  {
    title: 'End-to-End AI Commercialization',
    description: 'From business needs analysis to model deployment and scaling, delivering measurable ROI.',
    icon: TrendingUp,
  },
  {
    title: 'Deep FinTech Expertise',
    description: 'Comprehensive knowledge spanning consumer finance, risk control, and regulatory compliance.',
    icon: Award,
  },
  {
    title: '0-to-1 Product Building',
    description: 'Proven track record in building and scaling digital products from concept to market.',
    icon: CheckCircle,
  },
  {
    title: 'Cross-Functional Leadership',
    description: 'Strong stakeholder management skills across technical, business, and executive teams.',
    icon: Users,
  },
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-navy-200 text-navy-600">
            About Me
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Professional Background
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
        </div>

        {/* Biography */}
        <div className="reveal opacity-0 stagger-1 max-w-4xl mx-auto mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-white">
            <CardContent className="p-6 sm:p-8 lg:p-10">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                ZHANG Peng is a results-driven <strong className="text-navy-600">AI Product Operations Director</strong> and{' '}
                <strong className="text-navy-600">Digital Strategy Expert</strong> with over a decade of experience leading 
                digital transformation initiatives in FinTech and real estate industries. As a rare four-dimensional talent 
                combining business acumen, product operations, AI technology, and data analytics, he excels at translating 
                complex business requirements into scalable AI solutions that drive measurable revenue growth.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed mt-4">
                Currently pursuing his Master's degree in <strong className="text-navy-600">AI Business Analysis at Lingnan University</strong> in Hong Kong, 
                he brings a unique blend of academic rigor and hands-on industry experience to every project. Throughout his career, 
                he has served more than <strong className="text-navy-600">50 leading enterprises</strong>, managed 10+ successful product launches, 
                and contributed to over <strong className="text-navy-600">10 billion RMB in transaction volume</strong>.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed mt-4">
                He holds <strong className="text-navy-600">30+ patents and software copyrights</strong> and is a certified PMP and CFA Level I candidate. 
                Fluent in English with basic Cantonese proficiency, he is well-positioned to lead cross-border AI initiatives 
                in the Greater Bay Area.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Education Timeline */}
        <div className="reveal opacity-0 stagger-2 mb-16">
          <h3 className="text-2xl font-bold text-navy-500 mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <Card key={index} className="card-hover border border-slate-100">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-navy-50 rounded-lg">
                      <edu.icon className="h-6 w-6 text-navy-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-navy-600">{edu.school}</h4>
                      <p className="text-sm text-slate-500">{edu.location}</p>
                      <p className="text-sm font-medium text-slate-700 mt-2">{edu.degree}</p>
                      <p className="text-sm text-slate-500">{edu.period}</p>
                      {edu.gpa && (
                        <Badge variant="secondary" className="mt-2 bg-teal-50 text-teal-600">
                          {edu.gpa}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Core Advantages */}
        <div className="reveal opacity-0 stagger-3">
          <h3 className="text-2xl font-bold text-navy-500 mb-8 text-center">Core Competitive Advantages</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((advantage, index) => (
              <Card key={index} className="card-hover border border-slate-100 h-full">
                <CardContent className="p-6">
                  <div className="p-3 bg-teal-50 rounded-lg w-fit mb-4">
                    <advantage.icon className="h-6 w-6 text-teal-500" />
                  </div>
                  <h4 className="font-semibold text-navy-600 mb-2">{advantage.title}</h4>
                  <p className="text-sm text-slate-600">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
