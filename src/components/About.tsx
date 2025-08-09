import { Code2, Lightbulb, Target, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Proficient in both frontend and backend technologies'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Strong analytical skills with innovative solutions'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering high-quality results'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach to software development'
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative software solutions and continuously learning new technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image and basic info */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <div className="w-64 h-64 mx-auto lg:mx-0 bg-gradient-to-br from-primary to-accent rounded-3xl p-1">
                <div className="w-full h-full bg-muted rounded-3xl flex items-center justify-center text-6xl">
                  👨‍💻
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent rounded-2xl flex items-center justify-center text-2xl animate-float">
                ⚡
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-4">Saurabh Santosh Desai</h3>
            <p className="text-primary font-semibold mb-4">IT Student & Software Developer</p>
            <p className="text-muted-foreground leading-relaxed">
              Currently pursuing Bachelor of Engineering in Information Technology with a passion for 
              full-stack development. Experienced in building web applications using modern technologies 
              and frameworks.
            </p>
          </div>

          {/* Right side - Skills and description */}
          <div>
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4">Professional Summary</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Motivated and enthusiastic IT student with a strong foundation in programming. 
                Quick learner with excellent problem-solving abilities and a passion for technology 
                and software development. Eager to apply technical skills in a practical setting 
                and contribute to innovative projects.
              </p>
            </div>

            {/* Key highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="skill-card group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <highlight.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <h5 className="font-semibold mb-2">{highlight.title}</h5>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;