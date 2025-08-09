import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'CodSoft',
      position: 'Web Developer Intern',
      location: 'Remote',
      period: 'Jan 2025 – Feb 2025',
      description: 'Developed responsive websites and optimized performance for better user experience.',
      achievements: [
        'Developed responsive websites using modern web technologies',
        'Optimized application performance for better user experience',
        'Collaborated with team members on various web development projects',
        'Implemented best practices for responsive design and accessibility'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      company: 'Diabotics India',
      position: 'Java Development Intern',
      location: 'Mumbai, India',
      period: 'July 2024 – Aug 2024',
      description: 'Developed multiple Java applications including Survey System, Electricity Billing System, and Resume Builder.',
      achievements: [
        'Developed Survey System using Java Swing and JDBC',
        'Built comprehensive Electricity Billing System with automated features',
        'Created Resume Builder application with intuitive UI design',
        'Focused on database integration and CRUD operations',
        'Implemented user management and data tracking systems'
      ],
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work <span className="hero-text">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Professional internships and hands-on experience in software development
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10 shadow-lg shadow-primary/50"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="skill-card group" style={{ animationDelay: `${index * 0.2}s` }}>
                    {/* Company and Position */}
                    <div className="mb-4">
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${experience.color} rounded-full text-white text-sm font-medium mb-3`}>
                        <Building className="w-4 h-4 inline mr-2" />
                        {experience.company}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{experience.position}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {experience.period}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {experience.location}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {experience.description}
                    </p>

                    {/* Key Achievements */}
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {experience.achievements.map((achievement, achievementIndex) => (
                          <li 
                            key={achievementIndex}
                            className="flex items-start text-sm text-muted-foreground"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { number: '2+', label: 'Internships Completed', icon: '💼' },
            { number: '5+', label: 'Projects Delivered', icon: '🚀' },
            { number: '100%', label: 'Client Satisfaction', icon: '⭐' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="text-center skill-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold hero-text mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;