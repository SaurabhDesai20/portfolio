import { Download, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    // Create a temporary link to download a sample resume
    // In a real application, this would link to an actual PDF file
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Saurabh_Desai_Resume.pdf';
    // For demo purposes, we'll just show an alert
    alert('Resume download would start here. Please provide the actual PDF file.');
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-animated relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <MapPin className="w-5 h-5 text-primary mr-2" />
                <span className="text-muted-foreground">Bandra, Mumbai</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="block text-foreground">Saurabh</span>
                <span className="block hero-text hero-glow">Santosh Desai</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6">
                Software Developer
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
                Motivated and enthusiastic IT student passionate about building innovative software solutions. 
                Quick learner with excellent problem-solving abilities and a passion for technology.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={downloadResume}
                  className="btn-hero group"
                >
                  <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Download Resume
                </Button>
                <Button 
                  onClick={scrollToContact}
                  variant="outline"
                  className="btn-outline"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Me
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - 3D Animation Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Spline 3D placeholder - In a real implementation, you'd embed the actual Spline scene */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 glass rounded-3xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-50"></div>
                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center animate-float">
                    <span className="text-4xl">💻</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Interactive 3D Scene</p>
                  <p className="text-xs text-muted-foreground mt-1">Spline Animation Placeholder</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;