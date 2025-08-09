import { ExternalLink, Github, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'Electricity Billing System',
      description: 'Comprehensive billing system with automated meter reading data and bill generation. Features user management, consumption tracking, and detailed billing reports.',
      image: '⚡',
      technologies: ['Java Swing', 'AWT', 'JDBC', 'SQL'],
      features: [
        'Automated meter reading and bill generation',
        'User management system',
        'Consumption tracking and analytics',
        'Comprehensive billing reports',
        'Database integration with CRUD operations'
      ],
      github: '#',
      demo: '#',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Job Portal Website',
      description: 'Modern job portal with job search, applications, and listings. Built with Next.js and Firebase for real-time data management and user authentication.',
      image: '💼',
      technologies: ['Next.js', 'Tailwind CSS', 'Firebase'],
      features: [
        'Job search and filtering system',
        'User authentication and profiles',
        'Real-time job applications',
        'Responsive UI design',
        'Firebase real-time database integration'
      ],
      github: '#',
      demo: '#',
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Task Manager',
      description: 'Full-stack task management application with authentication. Features task creation, editing, deletion, and secure user management.',
      image: '📋',
      technologies: ['React.js', 'Express.js', 'MongoDB'],
      features: [
        'Task CRUD operations',
        'User authentication system',
        'Secure login/signup functionality',
        'Real-time task updates',
        'Responsive design for all devices'
      ],
      github: '#',
      demo: '#',
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="hero-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Showcase of my technical skills through real-world applications and innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="skill-card group h-full flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image/Icon */}
              <div className="relative mb-6">
                <div className={`w-full h-48 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300`}>
                  {project.image}
                </div>
                <div className="absolute top-4 right-4">
                  <Zap className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Project Info */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-primary">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-muted rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mb-6 flex-1">
                  <h4 className="text-sm font-semibold mb-2 text-primary">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="flex items-start text-xs text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 group-hover:border-primary group-hover:text-primary transition-colors duration-300"
                    onClick={() => alert('GitHub link would open here')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:scale-105 transition-transform duration-200"
                    onClick={() => alert('Demo link would open here')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Want to see more?</h3>
            <p className="text-muted-foreground mb-6">
              Check out my GitHub profile for more projects and contributions to the open-source community.
            </p>
            <Button 
              className="btn-hero"
              onClick={() => window.open('https://github.com/SaurabhDesai20', '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              Visit GitHub Profile
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;