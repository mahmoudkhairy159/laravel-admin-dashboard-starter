# Laravel Admin Dashboard Starter

![Laravel 12](https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white)
![PHP 8.2](https://img.shields.io/badge/PHP-8.2-5865A8?logo=php&logoColor=white)
![Blade](https://img.shields.io/badge/Views-Blade-166534)

Manage administrator accounts and multilingual site settings from a Laravel Blade dashboard. A versioned JSON endpoint exposes settings such as the site title, contact details, logo URLs and supported languages to other applications.

## Choose an entry point

| Need | Start here |
| --- | --- |
| Sign in as a staff member | [Admin login](http://127.0.0.1:8000/admin/login) |
| Edit translated text and branding | [Settings form](resources/views/admin/settings/index.blade.php) |
| Read settings from an external client | [Public settings API](http://127.0.0.1:8000/api/v1/app-settings) |

## Run locally

Use PHP 8.2–8.4 with PDO MySQL and ZIP, Composer 2, Node.js 24 with npm and an empty MySQL database. Vite builds the settings editor alongside the [existing theme assets](public/assets/admin).

```sh
git clone https://github.com/mahmoudkhairy159/laravel-admin-dashboard-starter.git
cd laravel-admin-dashboard-starter
php -r "if (!file_exists('.env')) { copy('.env.example', '.env'); }"
```

Set `APP_URL=http://127.0.0.1:8000` and the `DB_*` values in `.env`. Review the [user seeder](database/seeders/UserSeeder.php) and choose local sign-in details before seeding.

> [!WARNING]
> Use a fresh development database. The [Laratrust seeder](database/seeders/LaratrustSeeder.php) clears existing role and permission assignments.

```sh
composer install
npm ci
npm run build
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

## Try a settings change

1. [Sign in](http://127.0.0.1:8000/admin/login) with the email and password for the seeded administrator.
2. Open [Settings](http://127.0.0.1:8000/admin/settings), change the site title for the current language and save.
3. Query the public endpoint and compare the title with the dashboard value. Check `supported_languages` and `app_direction` when integrating a multilingual client.

```sh
curl -H "Accept: application/json" http://127.0.0.1:8000/api/v1/app-settings
```

Keep secrets out of the settings exposed by the [JSON resource](app/Http/Resources/Api/V1/AppSetting/AppSettingResource.php). This endpoint is accessible without an administrator session.

## Where to make changes

| Feature | Entry points |
| --- | --- |
| Access control | [Admin routes](routes/admin.php) require an authenticated user with the admin role for protected pages. |
| Administrator accounts | [Account controller](app/Http/Controllers/Admin/AdminController.php) handles profile changes and account management under `/admin/admin-management`. |
| Settings editor | The [Blade form](resources/views/admin/settings/index.blade.php) submits changes to the [settings controller](app/Http/Controllers/Admin/SettingController.php). |
| Public API | [Versioned routes](routes/api.php) point to the [app settings controller](app/Http/Controllers/Api/V1/AppSettingsController.php), which reads cached settings. |

## Verify access before customizing roles

Run these checks against an isolated development database. The [test configuration](phpunit.xml) leaves the SQLite overrides commented out, so set the test connection explicitly in `.env.testing`.

```sh
php artisan route:list --path=admin
php artisan test --filter=DashboardAccessTest
```

[DashboardAccessTest](tests/Feature/DashboardAccessTest.php) expects the login page to return HTTP 200. A guest visiting the dashboard or settings in a browser should be redirected to login. The same requests with `Accept: application/json` should return HTTP 401.

If the dashboard loads without styles, build the assets again and check the Vite manifest. If images fail after a fresh clone, verify the public storage link and confirm that the referenced file exists in local storage.
