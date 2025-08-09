import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold hero-text mb-4">Saurabh Desai</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Software Developer passionate about creating innovative solutions and building 
              amazing web applications with modern technologies.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/SaurabhDesai20"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center hover-lift group"
              >
                <Github className="w-5 h-5 group-hover:text-primary transition-colors duration-300" />
              </a>
              <a
                href="https://linkedin.com/in/saurabh-desai-97925321b"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center hover-lift group"
              >
                <Linkedin className="w-5 h-5 group-hover:text-primary transition-colors duration-300" />
              </a>
              <a
                href="mailto:saurabhdesai2006@gmail.com"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center hover-lift group"
              >
                <Mail className="w-5 h-5 group-hover:text-primary transition-colors duration-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Skills', href: '#skills' },
                { name: 'Experience', href: '#experience' },
                { name: 'Projects', href: '#projects' },
                { name: 'Education', href: '#education' },
                { name: 'Contact', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(link.href.slice(1));
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>📧 saurabhdesai2006@gmail.com</p>
              <p>📱 +91 9082801644</p>
              <p>📍 Bandra, Mumbai, India</p>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">
                Available for internships and freelance projects
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm flex items-center">
              © {currentYear} Saurabh Santosh Desai. Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> and lots of ☕
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:mt-0">
              Built with React.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;