import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Label } from "./ui/label";
import { 
  Settings, 
  Plus, 
  Edit, 
  ChevronUp, 
  ChevronDown, 
  Save,
  X,
  FileText,
  Briefcase,
  Trash2
} from "lucide-react";

interface AdminWidgetProps {
  onAddNews: (news: any) => void;
  onEditNews: (id: string, news: any) => void;
  onDeleteNews: (id: string) => void;
  onAddVacancy: (vacancy: any) => void;
  onEditVacancy: (id: string, vacancy: any) => void;
  onDeleteVacancy: (id: string) => void;
  existingNews: any[];
  existingVacancies: any[];
}

export function AdminWidget({ 
  onAddNews, 
  onEditNews, 
  onDeleteNews,
  onAddVacancy,
  onEditVacancy,
  onDeleteVacancy,
  existingNews, 
  existingVacancies 
}: AdminWidgetProps) {
  const [isMinimized, setIsMinimized] = useState(true);
  const [activeTab, setActiveTab] = useState("news");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Форма для новости
  const [newsForm, setNewsForm] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "",
    author: "",
    image: ""
  });

  // Форма для вакансии
  const [vacancyForm, setVacancyForm] = useState({
    title: "",
    department: "",
    positions: "",
    employment: "",
    contract: "",
    category: "",
    description: "",
    responsibilities: ""
  });

  const resetNewsForm = () => {
    setNewsForm({
      title: "",
      content: "",
      excerpt: "",
      category: "",
      author: "",
      image: ""
    });
  };

  const resetVacancyForm = () => {
    setVacancyForm({
      title: "",
      department: "",
      positions: "",
      employment: "",
      contract: "",
      category: "",
      description: "",
      responsibilities: ""
    });
  };

  const handleSaveNews = () => {
    if (editingItem) {
      onEditNews(editingItem.id, {
        ...newsForm,
        date: editingItem.date // Сохраняем оригинальную дату
      });
    } else {
      onAddNews({
        ...newsForm,
        date: new Date().toLocaleDateString('ru-RU'),
        id: Date.now().toString()
      });
    }
    resetNewsForm();
    setEditingItem(null);
    setIsDialogOpen(false);
  };

  const handleSaveVacancy = () => {
    if (editingItem) {
      onEditVacancy(editingItem.id, {
        ...vacancyForm,
        responsibilities: vacancyForm.responsibilities.split('\n').filter(r => r.trim()),
        status: "Открыт набор"
      });
    } else {
      onAddVacancy({
        ...vacancyForm,
        responsibilities: vacancyForm.responsibilities.split('\n').filter(r => r.trim()),
        status: "Открыт набор",
        id: Date.now().toString()
      });
    }
    resetVacancyForm();
    setEditingItem(null);
    setIsDialogOpen(false);
  };

  const handleEditNews = (item: any) => {
    setEditingItem(item);
    setNewsForm({
      title: item.title,
      content: item.content || item.excerpt,
      excerpt: item.excerpt,
      category: item.category,
      author: item.author,
      image: item.image
    });
    setActiveTab("news");
    setIsDialogOpen(true);
  };

  const handleEditVacancy = (item: any) => {
    setEditingItem(item);
    setVacancyForm({
      title: item.title,
      department: item.department,
      positions: item.positions,
      employment: item.employment,
      contract: item.contract,
      category: item.category,
      description: item.description,
      responsibilities: item.responsibilities?.join('\n') || ""
    });
    setActiveTab("vacancies");
    setIsDialogOpen(true);
  };

  return (
    <>
      {/* Плавающий виджет */}
      <div className="fixed bottom-6 right-6 z-50">
        <Card className={`transition-all duration-300 ${isMinimized ? 'w-16 h-16' : 'w-80 h-96'} shadow-lg border-2 border-primary/20`}>
          {isMinimized ? (
            <Button
              onClick={() => setIsMinimized(false)}
              className="w-full h-full rounded-lg bg-primary hover:bg-primary/90"
            >
              <Settings className="h-6 w-6" />
            </Button>
          ) : (
            <div className="p-4 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Админ-панель</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(true)}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="news" className="text-xs">
                    <FileText className="h-3 w-3 mr-1" />
                    Новости
                  </TabsTrigger>
                  <TabsTrigger value="vacancies" className="text-xs">
                    <Briefcase className="h-3 w-3 mr-1" />
                    Вакансии
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="news" className="mt-4 flex-1 overflow-hidden">
                  <div className="space-y-3 h-full">
                    <Dialog open={isDialogOpen && activeTab === "news"} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="w-full" onClick={() => {setEditingItem(null); resetNewsForm();}}>
                          <Plus className="h-3 w-3 mr-1" />
                          Добавить новость
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <div className="space-y-2 overflow-y-auto" style={{maxHeight: '200px'}}>
                      {existingNews.slice(0, 6).map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted rounded text-xs">
                          <span className="truncate flex-1">{item.title}</span>
                          <div className="flex gap-1 ml-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditNews(item)}
                              className="h-6 w-6 p-0"
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onDeleteNews(item.id || index.toString())}
                              className="h-6 w-6 p-0 text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="vacancies" className="mt-4 flex-1 overflow-hidden">
                  <div className="space-y-3 h-full">
                    <Dialog open={isDialogOpen && activeTab === "vacancies"} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="w-full" onClick={() => {setEditingItem(null); resetVacancyForm();}}>
                          <Plus className="h-3 w-3 mr-1" />
                          Добавить вакансию
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <div className="space-y-2 overflow-y-auto" style={{maxHeight: '200px'}}>
                      {existingVacancies.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted rounded text-xs">
                          <span className="truncate flex-1">{item.title}</span>
                          <div className="flex gap-1 ml-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditVacancy(item)}
                              className="h-6 w-6 p-0"
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onDeleteVacancy(item.id || index.toString())}
                              className="h-6 w-6 p-0 text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </Card>
      </div>

      {/* Диалог для добавления/редактирования новости */}
      <Dialog open={isDialogOpen && activeTab === "news"} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Редактировать новость" : "Добавить новость"}
            </DialogTitle>
            <DialogDescription>
              {editingItem ? "Измените данные новости и сохраните изменения" : "Заполните все поля для создания новой новости"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="news-title">Заголовок</Label>
              <Input
                id="news-title"
                value={newsForm.title}
                onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                placeholder="Заголовок новости"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="news-excerpt">Краткое описание</Label>
              <Textarea
                id="news-excerpt"
                value={newsForm.excerpt}
                onChange={(e) => setNewsForm({...newsForm, excerpt: e.target.value})}
                placeholder="Краткое описание для карточки"
                rows={2}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="news-content">Полный текст</Label>
              <Textarea
                id="news-content"
                value={newsForm.content}
                onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                placeholder="Полный текст новости"
                rows={6}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="news-category">Категория</Label>
                <Select value={newsForm.category} onValueChange={(value) => setNewsForm({...newsForm, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите категорию" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Достижения">Достижения</SelectItem>
                    <SelectItem value="Образование">Образование</SelectItem>
                    <SelectItem value="Конференции">Конференции</SelectItem>
                    <SelectItem value="Гранты">Гранты</SelectItem>
                    <SelectItem value="Публикации">Публикации</SelectItem>
                    <SelectItem value="Семинары">Семинары</SelectItem>
                    <SelectItem value="Выставки">Выставки</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="news-author">Автор</Label>
                <Input
                  id="news-author"
                  value={newsForm.author}
                  onChange={(e) => setNewsForm({...newsForm, author: e.target.value})}
                  placeholder="Автор новости"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="news-image">URL изображения</Label>
              <Input
                id="news-image"
                value={newsForm.image}
                onChange={(e) => setNewsForm({...newsForm, image: e.target.value})}
                placeholder="https://images.unsplash.com/..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Отмена
            </Button>
            <Button onClick={handleSaveNews}>
              <Save className="h-4 w-4 mr-2" />
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Диалог для добавления/редактирования вакансии */}
      <Dialog open={isDialogOpen && activeTab === "vacancies"} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Редактировать вакансию" : "Добавить вакансию"}
            </DialogTitle>
            <DialogDescription>
              {editingItem ? "Измените данные вакансии и сохраните изменения" : "Заполните все поля для создания новой вакансии"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="vacancy-title">Должность</Label>
              <Input
                id="vacancy-title"
                value={vacancyForm.title}
                onChange={(e) => setVacancyForm({...vacancyForm, title: e.target.value})}
                placeholder="Название должности"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vacancy-department">Подразделение</Label>
              <Input
                id="vacancy-department"
                value={vacancyForm.department}
                onChange={(e) => setVacancyForm({...vacancyForm, department: e.target.value})}
                placeholder="Лаборатория интеллектуальных систем и анализа данных"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="vacancy-positions">Количество позиций</Label>
                <Input
                  id="vacancy-positions"
                  value={vacancyForm.positions}
                  onChange={(e) => setVacancyForm({...vacancyForm, positions: e.target.value})}
                  placeholder="1 вакансия"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="vacancy-employment">Занятость</Label>
                <Input
                  id="vacancy-employment"
                  value={vacancyForm.employment}
                  onChange={(e) => setVacancyForm({...vacancyForm, employment: e.target.value})}
                  placeholder="Полная занятость"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vacancy-contract">Тип договора</Label>
              <Input
                id="vacancy-contract"
                value={vacancyForm.contract}
                onChange={(e) => setVacancyForm({...vacancyForm, contract: e.target.value})}
                placeholder="Срочный трудовой договор до 31.12.2026 г."
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vacancy-category">Категория</Label>
              <Select value={vacancyForm.category} onValueChange={(value) => setVacancyForm({...vacancyForm, category: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Научный сотрудник">Научный сотрудник</SelectItem>
                  <SelectItem value="Инженер-исследователь">Инженер-исследователь</SelectItem>
                  <SelectItem value="Стажер">Стажер</SelectItem>
                  <SelectItem value="Аспирант">Аспирант</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vacancy-description">Описание</Label>
              <Textarea
                id="vacancy-description"
                value={vacancyForm.description}
                onChange={(e) => setVacancyForm({...vacancyForm, description: e.target.value})}
                placeholder="Краткое описание вакансии"
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vacancy-responsibilities">Обязанности (каждая с новой строки)</Label>
              <Textarea
                id="vacancy-responsibilities"
                value={vacancyForm.responsibilities}
                onChange={(e) => setVacancyForm({...vacancyForm, responsibilities: e.target.value})}
                placeholder="Проведение научных исследований&#10;Анализ данных&#10;Подготовка отчетов"
                rows={6}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Отмена
            </Button>
            <Button onClick={handleSaveVacancy}>
              <Save className="h-4 w-4 mr-2" />
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}