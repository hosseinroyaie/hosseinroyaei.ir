بسته افزودن وبلاگ و پنل مدیریت به hosseinroyaei.ir

محتویات:
- index.html: نسخه فعلی صفحه اصلی با یک پیوند جدید «مقالات حقوقی»؛ متن‌ها و طراحی موجود حفظ شده‌اند.
- admin/index.html و admin/config.yml: پنل Sveltia CMS و پیکربندی آن.
- content/posts/: محل ذخیره فایل‌های مقاله.
- images/uploads/: محل ذخیره تصاویر بارگذاری‌شده.
- scripts/build.js: تولید صفحات HTML مستقل برای مقالات و sitemap.
- package.json: وابستگی‌های لازم برای ساخت سایت.

نکته مهم:
این بسته هنوز روی سایت منتشر نشده است. ابتدا باید فایل‌ها به مخزن GitHub بارگذاری شوند و تنظیمات Build پروژه Cloudflare Pages تغییر کند.

تنظیم Cloudflare Pages:
Build command: npm run build
Build output directory: dist
Root directory: خالی (ریشه مخزن)

ورود پنل:
https://hosseinroyaei.ir/admin/

روش ورود:
در این نسخه، Sveltia CMS از روش GitHub Personal Access Token استفاده می‌کند.
در صفحه ورود پنل گزینه Sign in with Token را انتخاب کنید و از مسیر رسمی GitHub یک Fine-grained personal access token بسازید:
- Repository access: Only select repositories
- Repository: hosseinroyaie/hosseinroyaei.ir
- Permissions: Contents = Read and write
- Metadata = Read-only (معمولاً به‌صورت خودکار الزامی است)
توکن را فقط در صفحه ورود پنل وارد کنید و برای هیچ‌کس ارسال نکنید.

پیش‌نویس و انتشار:
Editorial Workflow فعال است. پیش‌نویس‌ها در گردش کار CMS مدیریت می‌شوند؛ پس از انتشار/ادغام در شاخه main، Cloudflare Pages به‌طور خودکار سایت را می‌سازد و منتشر می‌کند.

توجه:
- هیچ مقاله نمونه یا متن حقوقی ساختگی منتشر نشده است.
- برای هر مقاله عنوان، slug انگلیسی، تاریخ، توضیحات سئو، دسته‌بندی، کلیدواژه، تصویر و متن تعیین می‌شود.
- برای انتشار نهایی، وضعیت Build در Cloudflare باید سبز شود.
