import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, MapPin, Users, Briefcase, FileText } from "lucide-react";

interface ProgramsProps {
  vacancies?: any[];
}

export function Programs({ vacancies: externalVacancies }: ProgramsProps) {
  const defaultVacancies = [
    {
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
  ];

  return (
    <section id="vacancies" className="py-16 bg-gradient-to-b from-background via-background to-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Актуальные вакансии
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Присоединяйтесь к нашей команде исследователей в области компьютерного зрения и искусственного интеллекта
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {(externalVacancies || defaultVacancies).map((vacancy, index) => (
            <Card key={index} className="p-6 space-y-6 hover:shadow-lg transition-shadow h-fit">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{vacancy.category}</Badge>
                  <Badge variant={vacancy.status === "Открыт набор" ? "default" : "outline"}>
                    {vacancy.status}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold">{vacancy.title}</h3>
                <p className="text-muted-foreground text-sm">{vacancy.department}</p>
                <p className="text-muted-foreground">{vacancy.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>{vacancy.positions}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{vacancy.employment}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>{vacancy.contract}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-sm">Основные обязанности:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {vacancy.responsibilities.slice(0, 3).map((resp, respIndex) => (
                    <li key={respIndex} className="flex items-start gap-2">
                      <span className="text-primary mt-1.5 text-xs">•</span>
                      <span className="line-clamp-2">{resp}</span>
                    </li>
                  ))}
                  {vacancy.responsibilities.length > 3 && (
                    <li className="text-xs text-muted-foreground/80">
                      +{vacancy.responsibilities.length - 3} дополнительных обязанностей
                    </li>
                  )}
                </ul>
              </div>

              <div className="pt-4">
                <Button className="w-full">
                  Подать заявку
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="outline" size="lg">
            Посмотреть все вакансии
          </Button>
        </div>
      </div>
    </section>
  );
}