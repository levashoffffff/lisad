import { useState } from 'react'
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { News } from "./components/News";
import { Programs } from "./components/Programs";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { NewsPage } from "./components/NewsPage";
import { AdminWidget } from "./components/AdminWidget";
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'news'>('home');

  // Состояние для новостей
  const [news, setNews] = useState([
    {
      id: "1",
      title: "Победа в конкурсе инновационных проектов",
      excerpt: "Команда ЛИСАД заняла первое место в региональном конкурсе инновационных проектов с разработкой в области машинного обучения",
      content: "Команда ЛИСАД заняла первое место в региональном конкурсе инновационных проектов с разработкой в области машинного обучения. Проект направлен на создание интеллектуальной системы навигации для беспилотных летательных аппаратов, способной работать в условиях отсутствия GPS-сигнала. Разработанные алгоритмы показали высокую эффективность при тестировании в реальных условиях.",
      date: "15 января 2025",
      author: "Совет молодых ученых",
      category: "Достижения",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    },
    {
      id: "2",
      title: "Открытие нового курса по искусственному интеллекту",
      excerpt: "Стартует образовательная программа 'Основы ИИ для молодых исследователей' в рамках деятельности совета молодых ученых",
      content: "Стартует образовательная программа 'Основы ИИ для молодых исследователей' в рамках деятельности совета молодых ученых. Курс включает в себя теоретические основы машинного обучения, практические занятия по работе с нейронными сетями и проектную деятельность. Программа рассчитана на 6 месяцев и включает стажировку в ведущих лабораториях института.",
      date: "10 января 2025",
      author: "Отдел образования",
      category: "Образование",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
    },
    {
      id: "3",
      title: "Международная конференция по нейросетям",
      excerpt: "Члены ЛИСАД примут участие в международной конференции Neural Networks 2025 в Берлине с докладом о новых алгоритмах",
      content: "Члены ЛИСАД примут участие в международной конференции Neural Networks 2025 в Берлине с докладом о новых алгоритмах компьютерного зрения для навигации БПЛА. Конференция соберет ведущих специалистов в области искусственного интеллекта из более чем 50 стран. Наша команда представит результаты трехлетних исследований в области автономной навигации.",
      date: "8 января 2025",
      author: "Научный отдел",
      category: "Конференции",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
    },
    {
      id: "4",
      title: "Грант на исследование в области компьютерного зрения",
      excerpt: "Получен грант РНФ на разработку новых методов анализа медицинских изображений с использованием deep learning",
      content: "Получен грант РНФ на разработку новых методов анализа медицинских изображений с использованием deep learning. Проект направлен на создание системы автоматической диагностики заболеваний по рентгеновским снимкам. Планируется разработать алгоритмы, превышающие по точности существующие решения на 15-20%.",
      date: "3 января 2025",
      author: "Грантовый отдел",
      category: "Гранты",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
    },
    {
      id: "5",
      title: "Новые публикации в журналах высокого рейтинга",
      excerpt: "Молодые ученые ИПИИ опубликовали 3 статьи в журналах Q1 по тематике обработки естественного языка",
      content: "Молодые ученые ИПИИ опубликовали 3 статьи в журналах Q1 по тематике обработки естественного языка и компьютерного зрения. Работы посвящены разработке новых архитектур нейронных сетей для решения задач классификации и сегментации изображений. Все статьи получили высокие рейтинги от рецензентов и уже имеют первые цитирования.",
      date: "28 декабря 2024",
      author: "Редакционная коллегия",
      category: "Публикации",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80"
    },
    {
      id: "6",
      title: "Семинар по этике в искусственном интеллекте",
      excerpt: "Состоялся внутренний семинар на тему 'Этические аспекты применения ИИ в научных исследованиях'",
      content: "Состоялся внутренний семинар на тему 'Этические аспекты применения ИИ в научных исследованиях'. В мероприятии приняли участие более 30 сотрудников института. Обсуждались вопросы ответственного использования данных, защиты приватности и обеспечения справедливости алгоритмов машинного обучения.",
      date: "20 декабря 2024",
      author: "Совет молодых ученых",
      category: "Семинары",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
    }
  ]);

  // Состояние для вакансий
  const [vacancies, setVacancies] = useState([
    {
      id: "1",
      title: "Младший научный сотрудник",
      department: "Лаборатория интеллектуальных систем и анализа данных",
      positions: "2 вакансии",
      employment: "Полная занятость",
      contract: "Срочный трудовой договор до 31.12.2026 г.",
      category: "Научный сотрудник",
      status: "Открыт набор",
      description: "Проведение научных исследований в области компьютерного зрения и нейросетевых технологий, анализ современных тенденций, методов и алгоритмов, оптимизация существующих алгоритмов для повышения их эффективности и точности.",
      responsibilities: [
        "Разработка, обучение и тестирование нейросетевых моделей для решения задач компьютерного зрения (классификация, сегментация, обнаружение объектов)",
        "Сбор, аннотирование и предобработка данных для обучения моделей",
        "Разработка методов аугментации данных для улучшения качества обучения",
        "Проведение экспериментов для оценки производительности разработанных моделей",
        "Подготовка научных публикаций, отчетов и презентаций о результатах исследований",
        "Создание программных инструментов и библиотек для реализации алгоритмов компьютерного зрения"
      ]
    },
    {
      id: "2",
      title: "Инженер-исследователь I категории",
      department: "Лаборатория интеллектуальных систем и анализа данных",
      positions: "1 вакансия",
      employment: "Полная занятость",
      contract: "Срочный трудовой договор до 31.12.2026 г.",
      category: "Инженер-исследователь",
      status: "Открыт набор",
      description: "Проведение научных исследований в области компьютерного зрения и нейросетевых технологий, анализ современных тенденций, методов и алгоритмов, оптимизация существующих алгоритмов для повышения их эффективности и точности.",
      responsibilities: [
        "Сбор, аннотирование и предобработка данных для обучения моделей",
        "Разработка методов аугментации данных для улучшения качества обучения",
        "Подготовка научных публикаций, отчетов и презентаций о результатах исследований",
        "Ведение документации по проектам и моделям",
        "Участие в обсуждениях, семинарах и конференциях для обмена опытом и знаниями",
        "Создание программных инструментов и библиотек для реализации алгоритмов компьютерного зрения"
      ]
    },
    {
      id: "3",
      title: "Инженер-исследователь",
      department: "Лаборатория интеллектуальных систем и анализа данных",
      positions: "1 вакансия + 0,5 ставки",
      employment: "Полная занятость / 0,5 ставки",
      contract: "Срочный трудовой договор до 31.12.2026 г.",
      category: "Инженер-исследователь",
      status: "Открыт набор",
      description: "Проведение научных исследований в области компьютерного зрения и нейросетевых технологий, анализ современных тенденций, методов и алгоритмов в области компьютерного зрения и нейросетевых технологий.",
      responsibilities: [
        "Сбор, аннотирование и предобработка данных для обучения моделей",
        "Разработка методов аугментации данных для улучшения качества обучения",
        "Подготовка научных публикаций, отчетов и презентаций о результатах исследований",
        "Ведение документации по проектам и моделям",
        "Участие в обсуждениях, семинарах и конференциях для обмена опытом и знаниями"
      ]
    }
  ]);

  const showNewsPage = () => {
    setCurrentPage('news');
    window.scrollTo(0, 0);
  };

  const showHomePage = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const scrollToContacts = () => {
    if (currentPage === 'news') {
      setCurrentPage('home');
      setTimeout(() => {
        const footer = document.querySelector('footer');
        if (footer) {
          footer.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const footer = document.querySelector('footer');
      if (footer) {
        footer.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Функции для управления новостями
  const handleAddNews = (newNews: any) => {
    setNews(prev => [newNews, ...prev]);
  };

  const handleEditNews = (id: string, updatedNews: any) => {
    setNews(prev => prev.map(item => 
      (item.id === id) ? { ...item, ...updatedNews } : item
    ));
  };

  const handleDeleteNews = (id: string) => {
    setNews(prev => prev.filter(item => item.id !== id));
  };

  // Функции для управления вакансиями
  const handleAddVacancy = (newVacancy: any) => {
    setVacancies(prev => [newVacancy, ...prev]);
  };

  const handleEditVacancy = (id: string, updatedVacancy: any) => {
    setVacancies(prev => prev.map(item => 
      (item.id === id) ? { ...item, ...updatedVacancy } : item
    ));
  };

  const handleDeleteVacancy = (id: string) => {
    setVacancies(prev => prev.filter(item => item.id !== id));
  };

  if (currentPage === 'news') {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onNewsClick={showNewsPage} 
          onContactsClick={scrollToContacts}
        />
        <main>
          <NewsPage onBack={showHomePage} news={news} />
        </main>
        <Footer />
        <AdminWidget
          onAddNews={handleAddNews}
          onEditNews={handleEditNews}
          onDeleteNews={handleDeleteNews}
          onAddVacancy={handleAddVacancy}
          onEditVacancy={handleEditVacancy}
          onDeleteVacancy={handleDeleteVacancy}
          existingNews={news}
          existingVacancies={vacancies}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onNewsClick={showNewsPage} 
        onContactsClick={scrollToContacts}
      />
      <main>
        <Hero />
        <News onViewAllNews={showNewsPage} news={news} />
        <Programs vacancies={vacancies} />
        <Features />
      </main>
      <Footer />
      <AdminWidget
        onAddNews={handleAddNews}
        onEditNews={handleEditNews}
        onDeleteNews={handleDeleteNews}
        onAddVacancy={handleAddVacancy}
        onEditVacancy={handleEditVacancy}
        onDeleteVacancy={handleDeleteVacancy}
        existingNews={news}
        existingVacancies={vacancies}
      />
    </div>
  );
}
