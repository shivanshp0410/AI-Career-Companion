import { Compass, Github, Twitter, Linkedin } from "lucide-react";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Career Paths", id: "career-paths" },
  { label: "Skills Roadmap", id: "skills" },
  { label: "Interview Prep", id: "interview" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="bg-muted/40 border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <Compass size={20} />
              </div>
              <span className="font-bold text-lg">AI Career Companion</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Helping students navigate their first career decisions with clarity, confidence, and practical guidance.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://www.freecodecamp.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">freeCodeCamp</a></li>
              <li><a href="https://www.coursera.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Coursera</a></li>
              <li><a href="https://www.kaggle.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Kaggle</a></li>
              <li><a href="https://www.theodinproject.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">The Odin Project</a></li>
            </ul>

            <div className="flex items-center gap-3 mt-6">
              <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-xl bg-card border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" data-testid="link-social-github">
                <Github size={16} />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-xl bg-card border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" data-testid="link-social-twitter">
                <Twitter size={16} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-xl bg-card border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" data-testid="link-social-linkedin">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© 2026 AI Career Companion. All rights reserved.</span>
          <span>Built to help students build their futures.</span>
        </div>
      </div>
    </footer>
  );
}
