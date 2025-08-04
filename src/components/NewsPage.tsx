import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface NewsPageProps {
  onBack: () => void;
  news?: any[];
}

export function NewsPage({ onBack, news: externalNews }: NewsPageProps) {
  const defaultNews = [
    {
      title: "Победа в конкурсе инновационных проектов",
      content: "Команда ЛИСАД заняла первое место в региональном конкурсе инновационных проектов с разработкой в области машинного обучения. Проект направлен на создание интеллектуальной системы навигации для беспилотных летательных аппаратов, способной работать в условиях отсутствия GPS-сигнала. Разработанные алгоритмы показали высокую эффективность при тестировании в реальных условиях.",
      date: "15 января 2025",
      author: "Совет молодых ученых",
      category: "Достижения",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80"
    },
    {
      title: "Открытие нового курса по искусственному интеллекту",
      content: "Стартует образовательная программа 'Основы ИИ для молодых исследователей' в рамках деятельности совета молодых ученых. Курс включает в себя теоретические основы машинного обучения, практические занятия по работе с нейронными сетями и проектную деятельность. Программа рассчитана на 6 месяцев и включает стажировку в ведущих лабораториях института.",
      date: "10 января 2025",
      author: "Отдел образования",
      category: "Образование",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80"
    },
    {
      title: "Международная конференция по нейросетям",
      content: "Члены ЛИСАД примут участие в международной конференции Neural Networks 2025 в Берлине с докладом о новых алгоритмах компьютерного зрения для навигации БПЛА. Конференция соберет ведущих специалистов в области искусственного интеллекта из более чем 50 стран. Наша команда представит результаты трехлетних исследований в области автономной навигации.",
      date: "8 января 2025",
      author: "Научный отдел",
      category: "Конференции",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
    },
    {
      title: "Грант на исследование в области компьютерного зрения",
      content: "Получен грант РНФ на разработку новых методов анализа медицинских изображений с использованием deep learning. Проект направлен на создание системы автоматической диагностики заболеваний по рентгеновским снимкам. Планируется разработать алгоритмы, превышающие по точности существующие решения на 15-20%.",
      date: "3 января 2025",
      author: "Грантовый отдел",
      category: "Гранты",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80"
    },
    {
      title: "Новые публикации в журналах высокого рейтинга",
      content: "Молодые ученые ИПИИ опубликовали 3 статьи в журналах Q1 по тематике обработки естественного языка и компьютерного зрения. Работы посвящены разработке новых архитектур нейронных сетей для решения задач классификации и сегментации изображений. Все статьи получили высокие рейтинги от рецензентов и уже имеют первые цитирования.",
      date: "28 декабря 2024",
      author: "Редакционная коллегия",
      category: "Публикации",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
    },
    {
      title: "Семинар по этике в искусственном интеллекте",
      content: "Состоялся внутренний семинар на тему 'Этические аспекты применения ИИ в научных исследованиях'. В мероприятии приняли участие более 30 сотрудников института. Обсуждались вопросы ответственного использования данных, защиты приватности и обеспечения справедливости алгоритмов машинного обучения.",
      date: "20 декабря 2024",
      author: "Совет молодых ученых",
      category: "Семинары",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80"
    },
    {
      title: "Защита диссертаций молодых ученых",
      content: "В декабре 2024 года трое аспирантов института успешно защитили кандидатские диссертации. Работы посвящены разработке алгоритмов компьютерного зрения, обработке естественного языка и созданию интеллектуальных систем управления. Все диссертации получили высокие оценки от диссертационного совета.",
      date: "15 декабря 2024",
      author: "Аспирантура",
      category: "Образование",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
    },
    {
      title: "Участие в выставке высоких технологий",
      content: "Институт представил свои разработки на международной выставке высоких технологий в Москве. Демонстрировались системы автономной навигации БПЛА, алгоритмы компьютерного зрения и решения в области обработки естественного языка. Наш стенд посетили представители более 20 компаний, заинтересованных в сотрудничестве.",
      date: "10 декабря 2024",
      author: "Отдел развития",
      category: "Выставки",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-[#f8fafc] to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Заголовок страницы */}
        <div className="mb-12">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-6 -ml-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Назад на главную
          </Button>
          
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              Все новости
            </h1>
            <p className="text-xl text-muted-foreground">
              Последние события и достижения совета молодых ученых ФГБНУ ИПИИ
            </p>
          </div>
        </div>

        {/* Список новостей */}
        <div className="space-y-8">
          {(externalNews || defaultNews).map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <div className="aspect-video md:aspect-square bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="md:w-2/3 p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary">{item.category}</Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4">{item.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">{item.content}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{item.author}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Пагинация */}
        <div className="flex justify-center mt-16">
          <div className="flex gap-2">
            <Button variant="outline" disabled>
              Предыдущая
            </Button>
            <Button variant="outline" className="bg-primary text-primary-foreground">
              1
            </Button>
            <Button variant="outline">
              2
            </Button>
            <Button variant="outline">
              3
            </Button>
            <Button variant="outline">
              Следующая
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}