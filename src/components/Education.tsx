import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Vasantdada Patil Prathisthan College of Engineering',
      period: 'Aug 2021 – July 2025',
      score: 'CGPA: 6.94',
      icon: '🎓',
      color: 'from-blue-500 to-purple-500',
      status: 'Current'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Om Satyasai Jr. College, Bhandara',
      period: 'Aug 2021 – July 2025',
      score: '81.17%',
      icon: '📚',
      color: 'from-green-500 to-teal-500',
      status: 'Completed'
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: "St. Stanislaus High School, Bandra",
      period: 'June 2010 – July 2019',
      score: '68.60%',
      icon: '🏫',
      color: 'from-orange-500 to-red-500',
      status: 'Completed'
    }
  ];

  return (
    <section id="education" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="hero-text">Education</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Academic foundation and continuous learning journey in Information Technology
          </p>
        </div>

        <div className="space-y-8">
          {educationData.map((education, index) => (
            <div 
              key={index}
              className="skill-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                {/* Education Icon */}
                <div className={`w-20 h-20 bg-gradient-to-br ${education.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  {education.icon}
                </div>

                {/* Education Details */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-bold mb-2 sm:mb-0">{education.degree}</h3>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        education.status === 'Current' 
                          ? 'bg-primary/20 text-primary' 
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {education.status}
                      </span>
                      <div className="flex items-center text-primary font-semibold">
                        <Award className="w-4 h-4 mr-1" />
                        {education.score}
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="text-lg text-muted-foreground mb-2">{education.institution}</h4>
                  
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2" />
                    {education.period}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic Highlights */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Academic Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Information Technology',
                description: 'Specialized in modern IT practices and software development',
                icon: '💻',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Engineering Excellence',
                description: 'Strong foundation in engineering principles and problem-solving',
                icon: '⚙️',
                color: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Continuous Learning',
                description: 'Committed to staying updated with latest technologies',
                icon: '🚀',
                color: 'from-green-500 to-teal-500'
              }
            ].map((highlight, index) => (
              <div 
                key={index}
                className="text-center skill-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${highlight.color} rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {highlight.icon}
                </div>
                <h4 className="font-semibold mb-2">{highlight.title}</h4>
                <p className="text-sm text-muted-foreground">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;