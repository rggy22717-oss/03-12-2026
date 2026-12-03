# DevOps Lab — проверка работоспособности CI/CD

Учебный проект по теме **3.1.61 «Проверять работоспособность процесса CI/CD»** (РО 3.1, поурочный план № 63).

## Что реализовано
- Учебный адаптивный сайт с разделами Pipeline, Сценарии и Контроль результата.
- Этапы Build → Test → Deploy с зависимостью публикации от обоих обязательных jobs.
- Автоматические тесты на встроенном Node.js test runner.
- Сборка статического сайта в каталог `dist/`.
- GitHub Actions workflow для push, pull request и ручного запуска.
- Публикация в GitHub Pages с последующим smoke test.
- Отрицательный сценарий в отдельной ветке `failure-demo`: тестовый job намеренно завершается ошибкой, а deploy блокируется.
- Подробный [план проверки](docs/TEST-PLAN.md).

## Локальный запуск
Требуется Node.js 20 или новее.

```bash
npm ci
npm test
npm run build
npm start
```

Откройте http://localhost:4173.

Проверка уже опубликованного сайта:
```bash
SMOKE_URL="https://<owner>.github.io/<repository>/" npm run smoke
```
Укажите фактический URL из результата GitHub Pages deployment.

## Как проверить отрицательный сценарий
```bash
git switch -c failure-demo
git push -u origin failure-demo
```
Ожидается: Build успешно, Test failure на шаге Controlled failure demonstration, Deploy не выполняется.

## Настройка GitHub Pages
В репозитории откройте **Settings → Pages** и выберите **GitHub Actions** в качестве Build and deployment source, если этот источник ещё не выбран. Затем откройте **Actions → Verify CI/CD pipeline** и запустите workflow вручную на ветке `main` либо отправьте новый commit. Для публикации нужны разрешения Pages и ID token, которые задаются в deploy job.

## Проверяемые доказательства
Сохраните ссылку на workflow run, run ID, ветку, commit SHA, статусы jobs/steps, логи, имя артефакта, deployment URL и результат smoke test. Зелёный workflow сам по себе не подтверждает доступность приложения — опубликованный URL проверяется отдельно.

## Структура
- `index.html`, `styles.css`, `app.js` — интерфейс.
- `scripts/build.js` — сборка.
- `scripts/smoke.js` — проверка опубликованного URL.
- `scripts/serve.js` — локальный сервер.
- `tests/project.test.js` — автоматические проверки.
- `.github/workflows/ci-cd.yml` — pipeline.
- `docs/TEST-PLAN.md` — сценарии и доказательства.
