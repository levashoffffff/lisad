import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface NewsProps {
  onViewAllNews?: () => void;
  news?: any[];
}

export function News({ onViewAllNews, news: externalNews }: NewsProps) {
  const defaultNews = [
    {
      title: "Победа в конкурсе инновационных проектов",
      excerpt: "Команда ЛИСАД заняла первое место в региональном конкурсе инновационных проектов с разработкой в области машинного обучения",
      date: "15 января 2025",
      author: "Совет молодых ученых",
      category: "Достижения",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    },
    {
      title: "Открытие нового курса по искусственному интеллекту",
      excerpt: "Стартует образовательная программа 'Основы ИИ для молодых исследователей' в рамках деятельности совета молодых ученых",
      date: "10 января 2025",
      author: "Отдел образования",
      category: "Образование",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
    },
    {
      title: "Международная конференция по нейросетям",
      excerpt: "Члены ЛИСАД примут участие в международной конференции Neural Networks 2025 в Берлине с докладом о новых алгоритмах",
      date: "8 января 2025",
      author: "Научный отдел",
      category: "Конференции",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
    },
    {
      title: "Грант на исследование в области компьютерного зрения",
      excerpt: "Получен грант РНФ на разработку новых методов анализа медицинских изображений с использованием deep learning",
      date: "3 января 2025",
      author: "Грантовый отдел",
      category: "Гранты",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
    },
    {
      title: "Новые публикации в журналах высокого рейтинга",
      excerpt: "Молодые ученые ИПИИ опубликовали 3 статьи в журналах Q1 по тематике обработки естественного языка",
      date: "28 декабря 2024",
      author: "Редакционная коллегия",
      category: "Публикации",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80"
    },
    {
      title: "Семинар по этике в искусственном интеллекте",
      excerpt: "Состоялся внутренний семинар на тему 'Этические аспекты применения ИИ в научных исследованиях'",
      date: "20 декабря 2024",
      author: "Совет молодых ученых",
      category: "Семинары",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
    }
  ];

  const news = externalNews || defaultNews;

  return (
    <section className="py-16 bg-gradient-to-b from-[#f8fafc] via-[#f8fafc] to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Новости и события
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Следите за последними новостями и достижениями совета молодых ученых ФГБНУ ИПИИ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(externalNews || defaultNews).slice(0, 6).map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{item.category}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{item.date}</span>
                  </div>
                </div>
                
                <h3 className="font-semibold line-clamp-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-3">{item.excerpt}</p>
                
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{item.author}</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    Читать
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            variant="outline" 
            size="lg"
            onClick={onViewAllNews}
          >
            Все новости
          </Button>
        </div>
      </div>
    </section>
  );
}