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
    <section id="hero" className="min-h-screen flex items-center justify-center bg-animated relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Content - Centered */}
          <div className="animate-fade-in-up">
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-foreground hero-text hero-glow">Saurabh Santosh Desai</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground mb-6">
              Software Developer
            </h2>

            <div className="flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5 text-primary mr-2" />
              <span className="text-muted-foreground">Bandra, Mumbai</span>
            </div>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Motivated and enthusiastic IT student passionate about building innovative software solutions. 
              Quick learner with excellent problem-solving abilities and a passion for technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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