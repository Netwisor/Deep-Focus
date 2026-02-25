# Reddit-like App (Firebase + React)

Starter scaffold for a Reddit-like site using React (Vite) for the frontend and Firebase for auth, Firestore and Cloud Functions.

Quick start

1. Run the standalone demo without installing anything:

Open [index.html](index.html) in your browser — the UI runs locally and stores demo posts in your browser `localStorage`.

2. To connect to Firebase (optional):

- Replace the placeholder values in the Firebase config at the top of [index.html](index.html).
- Ensure your Firestore rules allow the tested operations (or test with emulators).

3. (If you want the full React + Vite setup)

```bash
cd frontend
npm install
npm run dev
```

4. (Optional) Initialize Firebase functions & hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init
```

5. Deploy functions/hosting when ready:

```bash
cd functions
npm install
firebase deploy --only functions,hosting
```

What's included now

- `index.html` — Single-file standalone demo (no installs required). Supports local demo mode and optional Firebase connection.
- `frontend/` — Original Vite + React scaffold (optional development workflow).
- `functions/` — Firebase Cloud Functions stub.

Next steps

- Replace Firebase config in `index.html` to test with Firestore.
- I can add OAuth (Google/GitHub) and voting/comment schema next. Pick one to continue.
 
Подключение Firebase (пошагово)

1) Создайте проект в Firebase Console: https://console.firebase.google.com/

2) Добавьте веб-приложение (Register app → Web)
	 - Скопируйте объект конфигурации (apiKey, authDomain, projectId и т.д.).

3) Вставьте конфигурацию в верхнюю часть `index.html` (замените `YOUR_API_KEY` и другие поля).
	 - Если вы используете реактовый фронтенд (`frontend/src/firebase.js`) — вставьте туда ту же конфигурацию.

4) Включите Firestore и Authentication в консоли
	 - Firestore: создайте базу данных в режиме тестирования или настройте правила.
	 - Authentication → Sign-in method: включите `Google` и/или `Email/Password`.
	 - В `Authentication → Settings` добавьте домен вашего сайта (например `your-username.github.io`) в список Authorized domains (обязательно для OAuth на GitHub Pages).

5) Проверьте правила Firestore (для теста можно временно поставить открытые правила, но для продакшена настройте ограничения):

 Пример простых временных правил (не используйте в продакшене без проверки):

```
rules_version = '2';
service cloud.firestore {
	match /databases/{database}/documents {
		match /{document=**} {
			allow read, write: if true;
		}
	}
}
```

6) Откройте сайт на GitHub Pages (после деплоя). Если вы включили Google Sign-in, убедитесь, что домен опубликован и добавлен в Authorized domains.

После этих шагов кнопка "Sign in with Google" в `index.html` будет работать, а новые посты будут сохраняться в Firestore вместо localStorage.

Если хотите, могу автоматически: вставить вашу конфигурацию (вы пришлёте её сюда), или обновить `frontend/src/firebase.js` и добавить пример правил и настройки OAuth для GitHub Pages.
 
Hosting on GitHub Pages

 - This repo contains a single-file static demo at `index.html` that can be hosted directly with GitHub Pages.
 - I added a GitHub Actions workflow at `.github/workflows/deploy.yml` that will deploy the repository root to GitHub Pages automatically when you push to `main`.
 - `.nojekyll` is included so files are served as-is.

How to enable (quick):

1. Push your repo to GitHub and ensure your default branch is `main`.
2. Actions will run on push and publish the site. In your repository settings → Pages, the site should show as served from the `gh-pages` environment after the first workflow run.
3. If you prefer manual setup, go to repository Settings → Pages and select the deployment source, or enable GitHub Pages from the UI.

If you want, I can:
 - Add a `CNAME` file for a custom domain.
 - Configure the workflow to run on other branches or only on tags.
 - Add a small status badge to this README showing the Pages URL.
