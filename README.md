# Усадьба Шатилова — сборка .exe и .apk

Игра лежит в `www/index.html`. Готовых файлов здесь нет: их собирают автоматически.

## Способ 1. GitHub Actions (ничего не надо ставить)
1. Создай репозиторий на github.com и загрузи в него ВСЁ содержимое этой папки, включая скрытую папку `.github`.
2. Открой вкладку **Actions** → **build** → **Run workflow** (сборка также стартует после каждой загрузки).
3. Через 5–10 минут открой завершённый запуск и скачай из раздела **Artifacts**:
   - `Usadba-Shatilova-windows` — внутри `Usadba-Shatilova.exe` (портативный, ставить не нужно);
   - `Usadba-Shatilova-android` — внутри `app-debug.apk`.
4. APK на телефоне: разреши установку из неизвестных источников. Windows может показать предупреждение SmartScreen («Подробнее → Выполнить в любом случае») — файл не подписан.

## Способ 2. Локально
Нужны Node.js 20+; для APK ещё JDK 17 и Android SDK.
- Запуск в окне: `npm install` → `npm start`
- Windows .exe: `npm run dist:win` (файл появится в `dist/`)
- Android .apk: `npm run apk` (файл: `android/app/build/outputs/apk/debug/app-debug.apk`)

Управление на ПК: WASD, мышь, ЛКМ/E, M — меню, F11 — полный экран.
Прогресс хранится в самом приложении (localStorage).
