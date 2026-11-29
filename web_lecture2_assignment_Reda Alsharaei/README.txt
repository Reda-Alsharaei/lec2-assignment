مشروع مساحة الويب
=================

محتويات المشروع:
- index.html: الصفحة الرئيسية وروابط التنقل.
- jquery.html: تطبيق jQuery.
- session.html: تطبيق sessionStorage.
- local.html: تطبيق localStorage.
- cookies.html: تطبيق Cookies.
- css/style.css: التنسيق الموحد لجميع الصفحات.
- js/main.js: قائمة التنقل.
- js/jquery-page.js: أكواد jQuery.
- js/session-page.js: أكواد sessionStorage.
- js/local-page.js: أكواد localStorage.
- js/cookies-page.js: أكواد Cookies.

طريقة التشغيل:
1. فكّي ضغط الملف.
2. افتحي مجلد web_lecture_assignment.
3. افتحي index.html باستخدام متصفح مثل Chrome أو Edge.
4. صفحة jQuery تستدعي مكتبة jQuery من الإنترنت عبر CDN؛ لذلك يلزم اتصال بالإنترنت لتعمل هذه الصفحة.

للتشغيل دون إنترنت:
نزّلي ملف jquery-3.7.1.min.js وضعيه داخل مجلد js، ثم استبدلي سطر CDN في jquery.html بالسطر التالي:
<script src="js/jquery-3.7.1.min.js"></script>

ملاحظة:
يفضّل تشغيل المشروع عبر إضافة Live Server في VS Code لتجربة الصفحات والتخزين المحلي بصورة مستقرة.
