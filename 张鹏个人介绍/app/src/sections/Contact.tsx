import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github,
  Send,
  MessageSquare
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'zhangpeng20252025@163.com',
    href: 'mailto:zhangpeng20252025@163.com',
    color: 'navy',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+86 6995 8288',
    href: 'tel:+8669958288',
    color: 'teal',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Hong Kong SAR, China',
    href: null,
    color: 'gold',
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/zhangpeng',
    color: 'bg-[#0077B5]',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/zhangpeng',
    color: 'bg-[#333]',
  },
];

export default function Contact() {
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
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto section-padding">
        {/* Section Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm font-medium border-teal-200 text-teal-600">
            Contact
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            I am always open to discussing AI product opportunities, digital transformation projects, 
            and industry collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Information */}
          <div className="reveal opacity-0 stagger-1">
            <h3 className="text-xl font-bold text-navy-500 mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <Card key={index} className="card-hover border border-slate-100">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${
                        item.color === 'navy' ? 'bg-navy-50' : 
                        item.color === 'teal' ? 'bg-teal-50' : 'bg-gold-50'
                      }`}>
                        <item.icon className={`h-5 w-5 ${
                          item.color === 'navy' ? 'text-navy-500' : 
                          item.color === 'teal' ? 'text-teal-500' : 'text-gold-500'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-500">{item.label}</p>
                        {item.href ? (
                          <a 
                            href={item.href}
                            className="text-base font-medium text-slate-700 hover:text-navy-600 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-base font-medium text-slate-700">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
                Connect on Social Media
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.color} text-white p-3 rounded-lg hover:opacity-90 transition-opacity shadow-md`}
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal opacity-0 stagger-2">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy-500 mb-6">Send a Message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                      placeholder="What's this about?"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Your message..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-navy-500 hover:bg-navy-600 text-white py-3"
                    onClick={() => alert('Thank you for your message! I will get back to you soon.')}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="reveal opacity-0 stagger-3 mt-16 text-center">
          <div className="max-w-3xl mx-auto">
            <MessageSquare className="h-10 w-10 text-teal-500 mx-auto mb-4" />
            <p className="text-lg text-slate-600 italic">
              "I am always open to discussing AI product opportunities, digital transformation projects, 
              and industry collaborations. Let's connect and explore how we can work together."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
