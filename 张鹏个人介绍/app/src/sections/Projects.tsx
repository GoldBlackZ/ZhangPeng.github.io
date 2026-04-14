import { useEffect, useRef } from 'react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  AlertCircle, 
  Cpu, 
  TrendingUp, 
  CheckCircle,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'SRR Intelligent Case Processing System',
    duration: '2024 - Present',
    role: 'AI Product Operations Director',
    problem: 'Manual case processing was slow, error-prone, and costly for government housing authorities. Processing time averaged 55 minutes per case with a 42% error rate.',
    technologies: ['7-layer AI Agent', 'LLM', 'RAG', 'Python', 'PostgreSQL'],
    results: [
      'Reduced processing time by 85%',
      'Improved accuracy to 98%',
      'Saved 2M+ RMB annually'
    ],
    contribution: 'Led end-to-end product design, model development, and government deployment. Architected the 7-layer AI Agent system and managed stakeholder expectations.',
    color: 'navy',
    icon: Cpu,
  },
  {
    id: 2,
    title: 'Financial Credit Evaluation Prediction Model',
    duration: '2023 - 2024',
    role: 'Lead Product Manager',
    problem: 'Traditional credit scoring models failed to accurately assess risk for underserved populations, leading to high default rates and missed opportunities.',
    technologies: ['PyTorch', 'Hadoop', 'Big Data Analytics', 'Machine Learning'],
    results: [
      'Increased approval rate by 32%',
      'Reduced default rate by 27%',
      'Processed 50K+ data records'
    ],
    contribution: 'Designed model architecture, curated training data, and validated business outcomes. Collaborated with data scientists to optimize model performance.',
    color: 'teal',
    icon: TrendingUp,
  },
  {
    id: 3,
    title: 'Real Estate Intelligent Valuation & Recommendation',
    duration: '2022 - 2023',
    role: 'Product Director',
    problem: 'Manual property valuation was inconsistent and time-consuming, taking 3+ days per property with varying accuracy across different agents.',
    technologies: ['Python', 'Spark', 'Machine Learning', 'Recommendation Algorithms'],
    results: [
      'Valuation accuracy: 92%',
      'Reduced time: 3 days → 5 minutes',
      'User conversion +35%'
    ],
    contribution: 'Led cross-functional team, integrated with multiple data sources, and launched commercial product. Managed the full product lifecycle from ideation to market.',
    color: 'navy',
    icon: CheckCircle,
  },
  {
    id: 4,
    title: 'AI Hopefluent Platform',
    duration: '2021',
    role: 'Operations Director',
    problem: 'Fragmented real estate industry lacked integrated digital solutions, with agents using multiple disconnected tools for different tasks.',
    technologies: ['Full-stack Development', 'API Integration', 'Cloud Computing'],
    results: [
      'Integrated 4 industry verticals',
      'Served 100K+ agents',
      '550K+ families served'
    ],
    contribution: 'Oversaw platform strategy, partner integration, and go-to-market execution. Coordinated across 83 regional branches for unified deployment.',
    color: 'teal',
    icon: ExternalLink,
  },
  {
    id: 5,
    title: 'Yidianqian Consumer Finance Platform',
    duration: '2016',
    role: 'Product & Operations Director',
    problem: 'Lack of accessible consumer credit options for young professionals, with traditional banks having lengthy approval processes.',
    technologies: ['Mobile Development', 'Risk Control Systems', 'Payment Integration'],
    results: [
      '180M+ RMB in 6 months',
      'Won "Annual Best Project" award',
      '30K+ active users'
    ],
    contribution: 'Built product from scratch, established risk control framework, and achieved profitability within 6 months of launch.',
    color: 'gold',
    icon: TrendingUp,
  },
  {
    id: 6,
    title: 'Yizhongtong Business Management App',
    duration: '2018',
    role: 'Product Director',
    problem: 'Distributed sales teams lacked centralized management tools, leading to inefficiencies and poor coordination across regions.',
    technologies: ['Cross-platform Mobile', 'Cloud Computing', 'Real-time Sync'],
    results: [
      'Covered 23 cities',
      '40+ channels integrated',
      'Won "Internet Finance Innovation Award"'
    ],
    contribution: 'Led product design, user research, and nationwide rollout. Established standardized workflows across all regions.',
    color: 'navy',
    icon: CheckCircle,
  },
];

const colorClasses: Record<string, { bg: string; text: string; border: string; icon: string }> = {
  navy: {
    bg: 'bg-navy-50',
    text: 'text-navy-600',
    border: 'border-navy-200',
    icon: 'text-navy-500',
  },
  teal: {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    border: 'border-teal-200',
    icon: 'text-teal-500',
  },
  gold: {
    bg: 'bg-gold-50',
    text: 'text-gold-600',
    border: 'border-gold-200',
    icon: 'text-gold-500',
  },
};

export default function Projects() {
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
      id="projects"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-navy-200 text-navy-600">
            Featured Projects
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Project Portfolio
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            A selection of key projects demonstrating expertise in AI commercialization, 
            FinTech innovation, and digital transformation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const colors = colorClasses[project.color];
            return (
              <Card 
                key={project.id} 
                className="reveal opacity-0 card-hover border border-slate-100 overflow-hidden h-full flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Header with Color */}
                <div className={`${colors.bg} p-4 border-b ${colors.border}`}>
                  <div className="flex items-start justify-between">
                    <div className={`p-2 bg-white rounded-lg shadow-sm`}>
                      <project.icon className={`h-5 w-5 ${colors.icon}`} />
                    </div>
                    <Badge variant="secondary" className={`text-xs ${colors.bg} ${colors.text}`}>
                      {project.duration}
                    </Badge>
                  </div>
                  <CardTitle className={`mt-3 text-lg ${colors.text}`}>
                    {project.title}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-2 text-sm text-slate-600">
                    <User className="h-4 w-4" />
                    {project.role}
                  </div>
                </div>

                <CardContent className="p-5 flex-1 flex flex-col">
                  {/* Problem Statement */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="h-4 w-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Problem</span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-3">{project.problem}</p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu className="h-4 w-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs border-slate-200 text-slate-600">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-4 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Results</span>
                    </div>
                    <ul className="space-y-1">
                      {project.results.map((result, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle className="h-4 w-4 text-teal-500 flex-shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contribution */}
                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">My Contribution</span>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-3">{project.contribution}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* View More CTA */}
        <div className="reveal opacity-0 text-center mt-12">
          <p className="text-slate-500 mb-4">Interested in seeing more of my work?</p>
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
    </section>
  );
}
