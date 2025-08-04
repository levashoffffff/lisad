import { Button } from "./ui/button";
import { Menu } from "lucide-react";

interface HeaderProps {
  onNewsClick?: () => void;
  onContactsClick?: () => void;
}

export function Header({ onNewsClick, onContactsClick }: HeaderProps) {
  const handleContactsClick = () => {
    if (onContactsClick) {
      onContactsClick();
    } else {
      // Scroll to footer
      const footer = document.querySelector('footer');
      if (footer) {
        footer.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">И</span>
          </div>
          <span className="text-xl font-semibold">ФГБНУ "ИПИИ"</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={onNewsClick}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Новости
          </button>
          <button 
            onClick={handleContactsClick}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Контакты
          </button>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="hidden md:flex">
            Войти
          </Button>
          <Button>
            Присоединиться
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}