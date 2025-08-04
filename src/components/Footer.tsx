import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-background to-[#f8fafc] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Левая сторона - контактная информация */}
          <div className="space-y-8">
            {/* Логотип и описание */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm font-bold">И</span>
                </div>
                <span className="text-xl font-semibold">ФГБНУ "ИПИИ"</span>
              </div>
            </div>

            {/* Контактная информация */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold">КОНТАКТНАЯ ИНФОРМАЦИЯ</h4>
              
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-sm mb-1">Полное наименование:</p>
                  <p className="text-muted-foreground text-sm">
                    Федеральное государственное бюджетное научное учреждение<br />
                    «Институт проблем искусственного интеллекта»
                  </p>
                </div>

                <div>
                  <p className="font-medium text-sm mb-1">Сокращенное наименование:</p>
                  <p className="text-muted-foreground text-sm">ФГБНУ "ИПИИ"</p>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">
                    283048, г. Донецк, ул. Артема, дом 118 б
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground text-sm">+7 (856) 311-34-24</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a href="mailto:gu_ipii@mail.ru" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                      gu_ipii@mail.ru
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a href="mailto:as16intellect@mail.ru" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                      as16intellect@mail.ru (аспирантура)
                    </a>
                  </div>
                </div>

                {/* Социальные сети */}
                <div className="space-y-2">
                  <p className="font-medium text-sm">Социальные сети:</p>
                  <div className="space-y-1">
                    <a 
                      href="https://vk.com/guiaidn" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      ВКонтакте
                    </a>
                    <a 
                      href="https://ok.ru/group/70000005592948" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Одноклассники
                    </a>
                    <a 
                      href="https://t.me/guiaidn" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Telegram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Правая сторона - карта */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Местоположение</h4>
            <div className="bg-muted rounded-lg overflow-hidden shadow-sm">
              <iframe
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A283048%2C%20%D0%B3.%20%D0%94%D0%BE%D0%BD%D0%B5%D1%86%D0%BA%2C%20%D1%83%D0%BB.%20%D0%90%D1%80%D1%82%D0%B5%D0%BC%D0%B0%2C%20%D0%B4%D0%BE%D0%BC%20118%20%D0%B1&amp;source=constructor"
                width="100%"
                height="400"
                className="border-0"
                title="Карта расположения ФГБНУ ИПИИ"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              283048, г. Донецк, ул. Артема, дом 118 б
            </p>
          </div>
        </div>

        {/* Подписка на новости */}
        <div className="border-t pt-8 mb-8">
          <div className="max-w-md mx-auto md:max-w-none">
            <div className="space-y-2 md:space-y-0 md:flex md:items-center md:space-x-4">
              <span className="font-semibold">Подпишитесь на новости:</span>
              <div className="flex space-x-2">
                <Input placeholder="Ваш email" className="w-64" />
                <Button>Подписаться</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Копирайт */}
        <div className="border-t pt-8 text-center text-muted-foreground">
          <p>
            © 2025 ФГБНУ "ИПИИ". Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}