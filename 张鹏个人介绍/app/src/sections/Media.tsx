import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Newspaper, 
  Mic, 
  FileText,
  ExternalLink,
  Calendar,
  ArrowRight
} from 'lucide-react';

const mediaItems = [
  {
    type: 'Magazine Cover Story',
    title: '"Either Always Ready, Or Ready to Exit"',
    publication: 'Hopefluent People Magazine',
    year: '2017',
    description: 'Featured cover story discussing career philosophy, leadership insights, and the fast-paced nature of the internet industry.',
    icon: BookOpen,
    color: 'navy',
    link: null,
  },
  {
    type: 'Industry Publication',
    title: 'AI Hopefluent: Reconstructing Real Estate Marketing with Customers',
    publication: 'Guandian Real Estate Network',
    year: '2022',
    description: 'In-depth article on how AI technology is transforming real estate marketing and customer service.',
    icon: Newspaper,
    color: 'teal',
    link: 'https://www.guandian.cn/article/20220214/284105.html',
  },
  {
    type: 'Keynote Speaker',
    title: 'DeepSeek Enterprise Deployment and Application Scenarios',
    publication: 'Shenzhen Longgang Human Resources Association AI Summit',
    year: '2025',
    description: 'Invited speaker at the 2025 Longgang Human Resources Grand Lecture, sharing insights on AI deployment in enterprises.',
    icon: Mic,
    color: 'gold',
    link: null,
  },
];

const academicWork = [
  {
    title: 'Datacenter Net Profit Optimization with Deadline Dependent Pricing',
    venue: 'CISS Conference, Princeton University',
    year: '2012',
    description: 'Research paper on cloud computing optimization, published at the Conference on Information Sciences and Systems.',
  },
];

const colorClasses: Record<string, { bg: string; icon: string }> = {
  navy: {
    bg: 'bg-navy-50',
    icon: 'text-navy-500',
  },
  teal: {
    bg: 'bg-teal-50',
    icon: 'text-teal-500',
  },
  gold: {
    bg: 'bg-gold-50',
    icon: 'text-gold-500',
  },
};

export default function Media() {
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
      id="media"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-teal-200 text-teal-600">
            Media & Publications
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Thought Leadership
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Featured in industry publications, magazine interviews, and speaking engagements 
            sharing insights on AI, FinTech, and digital transformation.
          </p>
        </div>

        {/* Media Items Grid */}
        <div className="reveal opacity-0 stagger-1 grid md:grid-cols-3 gap-6 mb-12">
          {mediaItems.map((item, index) => {
            const colors = colorClasses[item.color];
            return (
              <Card key={index} className="card-hover border border-slate-100 h-full flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 ${colors.bg} rounded-lg`}>
                      <item.icon className={`h-5 w-5 ${colors.icon}`} />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                      {item.type}
                    </Badge>
                  </div>
                  
                  <h4 className="font-semibold text-navy-600 mb-2">{item.title}</h4>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                    <Calendar className="h-4 w-4" />
                    {item.year}
                  </div>
                  
                  <p className="text-sm font-medium text-teal-600 mb-3">{item.publication}</p>
                  
                  <p className="text-sm text-slate-600 flex-1">{item.description}</p>
                  
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-navy-600 hover:text-navy-700 transition-colors"
                    >
                      Read Article
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Academic Work */}
        <div className="reveal opacity-0 stagger-2">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-navy-50 rounded-lg">
                  <FileText className="h-6 w-6 text-navy-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-500">Academic Publications</h3>
                  <p className="text-sm text-slate-500">Research & Industry Contributions</p>
                </div>
              </div>

              <div className="space-y-4">
                {academicWork.map((work, index) => (
                  <div key={index} className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-semibold text-navy-600 mb-2">{work.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs bg-teal-50 text-teal-600">
                        {work.venue}
                      </Badge>
                      <span className="text-xs text-slate-500">{work.year}</span>
                    </div>
                    <p className="text-sm text-slate-600">{work.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-sm text-slate-600">
                    Interested in collaborating on research or industry publications?
                  </p>
                  <Button
                    variant="outline"
                    className="border-navy-500 text-navy-600 hover:bg-navy-50"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get In Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
