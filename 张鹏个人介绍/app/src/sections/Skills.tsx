import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Code2, 
  Database, 
  BarChart3, 
  Briefcase, 
  Shield, 
  Award,
  CheckCircle
} from 'lucide-react';

const technicalSkills = [
  { name: 'Python & PyTorch', level: 95, category: 'AI/ML' },
  { name: 'Machine Learning & LLMs', level: 90, category: 'AI/ML' },
  { name: 'RAG & AI Agents', level: 88, category: 'AI/ML' },
  { name: 'Hadoop & Spark', level: 85, category: 'Big Data' },
  { name: 'SQL & Data Modeling', level: 92, category: 'Big Data' },
  { name: 'Power BI & Tableau', level: 88, category: 'Visualization' },
];

const businessSkills = [
  { name: 'Product Operations', level: 95 },
  { name: 'Digital Strategy', level: 92 },
  { name: 'Agile Development', level: 90 },
  { name: 'Stakeholder Management', level: 93 },
  { name: 'FinTech Risk Control', level: 88 },
  { name: 'Credit Scoring', level: 85 },
  { name: 'Real Estate Digitalization', level: 90 },
  { name: 'Growth Hacking', level: 87 },
];

const certifications = [
  { name: 'Project Management Professional (PMP)', issuer: 'PMI', year: '2017' },
  { name: 'Chartered Financial Analyst (CFA) Level I', issuer: 'CFA Institute', year: '2018' },
  { name: 'Tencent Advertising Certified Marketer', issuer: 'Tencent', year: '2022' },
  { name: 'ByteDance Live Operations Marketer', issuer: 'ByteDance', year: '2024' },
  { name: 'FinTech Professional Qualification', issuer: 'Industry Association', year: '2019' },
];

const tools = [
  'Axure RP', 'Jira', 'Confluence', 'Git', 'Jupyter Notebook', 
  'Google Colab', 'VS Code', 'MySQL', 'PostgreSQL'
];

export default function Skills() {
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
      id="skills"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-teal-200 text-teal-600">
            Skills & Certifications
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            A comprehensive skill set spanning AI/ML, big data analytics, product management, and FinTech operations.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="reveal opacity-0 stagger-1">
            <Card className="h-full border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-navy-500 to-navy-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">Technical Skills</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                {technicalSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-xs text-slate-500">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2 bg-slate-100"
                    />
                  </div>
                ))}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="h-4 w-4 text-teal-500" />
                    <span className="text-sm font-medium text-slate-700">Tools</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tools.slice(0, 6).map((tool, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Business & Product Skills */}
          <div className="reveal opacity-0 stagger-2">
            <Card className="h-full border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">Business & Product</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                {businessSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-xs text-slate-500">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2 bg-slate-100"
                    />
                  </div>
                ))}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="h-4 w-4 text-navy-500" />
                    <span className="text-sm font-medium text-slate-700">FinTech Expertise</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Risk Control', 'Compliance', 'Credit Scoring', 'Regulatory'].map((item, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <div className="reveal opacity-0 stagger-3">
            <Card className="h-full border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Award className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">Certifications</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">{cert.name}</p>
                        <p className="text-xs text-slate-500">{cert.issuer} • {cert.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <BarChart3 className="h-4 w-4 text-navy-500" />
                    <span className="text-sm font-medium text-slate-700">Languages</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">English</span>
                      <Badge className="text-xs bg-navy-50 text-navy-600">Fluent</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Cantonese</span>
                      <Badge className="text-xs bg-teal-50 text-teal-600">Basic</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Mandarin</span>
                      <Badge className="text-xs bg-navy-50 text-navy-600">Native</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
