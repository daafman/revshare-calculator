# **Инструкция по созданию Telegram Mini App**

**Цель:** быстро восстановить RevShare Calculator на новом Telegram-аккаунте без повторной разработки сайта.

Готовый сайт: [https://daafman.github.io/revshare-calculator/](https://daafman.github.io/revshare-calculator/?utm_source=chatgpt.com)

## **1. Создание бота**

Открой [@BotFather](https://t.me/BotFather?utm_source=chatgpt.com) и отправь команду `/newbot`.

Укажи:

| Параметр     | Значение                                         |
| ------------ | ------------------------------------------------ |
| Bot Name     | RevShare Calculator                              |
| Bot Username | RevShareCalculatorBot                            |
| Website      | `https://daafman.github.io/revshare-calculator/` |

Если username занят, выбери новый, например `TGRevShareCalculatorBot`.

Сохрани полученный API Token в безопасном месте. Для подключения уже готового статического сайта токен в исходном коде не нужен.

## **2. Оформление бота**

### **Название —&#x20;**`/setname`

RevShare Calculator

### **Полное описание (Description) —&#x20;**`/setdescription`

Отображается при первом открытии чата с ботом.

RevShare Calculator — калькулятор потенциального дохода по модели RevShare.

Укажи количество подписчиков, предполагаемую конверсию, среднюю расчётную сумму на клиента и процент RevShare.

Получи моментальный расчёт потенциального дохода.

📊 Удобный интерфейс\
⚡ Мгновенный расчёт\
📱 Без установки дополнительных приложений

Результаты расчёта носят информационный характер и не гарантируют доход.

### **Краткое описание (About Text) —&#x20;**`/setabouttext`

Отображается в профиле бота. Ограничение — 120 символов.

📊 RevShare Calculator — рассчитай потенциальный доход своего Telegram-канала за несколько секунд.

### **Аватарка —&#x20;**`/setuserpic`

Загрузи ранее созданную фирменную иконку с роботом на синем фоне.

### **Кнопка запуска —&#x20;**`/setmenubutton`

- **Button Text:** Калькулятор
- **URL:** [https://daafman.github.io/revshare-calculator/](https://daafman.github.io/revshare-calculator/?utm_source=chatgpt.com)

Описания подготовлены в расширенном варианте, а не как дословная копия прежних. Остальные этапы инструкции остаются без изменений.

## **3. Подключение Main Mini App**

В BotFather перейди:

`/mybots` → выбрать бота → `Bot Settings` → `Configure Mini App` → `Enable Mini App`.

Укажи URL:

[https://daafman.github.io/revshare-calculator/](https://daafman.github.io/revshare-calculator/?utm_source=chatgpt.com)

После подключения в профиле бота появится кнопка запуска приложения.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://core.telegram.org\&sz=32)

Telegram+1



## **4. Настройка кнопки меню**

Отправь BotFather команду `/setmenubutton`.

Выбери созданного бота и укажи:

| Параметр    | Значение                                         |
| ----------- | ------------------------------------------------ |
| URL         | `https://daafman.github.io/revshare-calculator/` |
| Button Text | Калькулятор                                      |

Теперь приложение можно запускать непосредственно из чата с ботом.

## **5. Настройка команд**

Отправь `/setcommands` и выбери бота.

```
start - Запустить калькулятор
help - Помощь
```

**Важно:** BotFather только регистрирует команды. Для автоматических ответов на `/start` и `/help` потребуется отдельный обработчик Bot API. GitHub Pages самостоятельно обрабатывать команды не может.
