مساعد رامي | النسخة الأولى

١. افتح preview.html بعد فك الضغط لمعاينة الأسئلة الجاهزة. راجع نصوص answers في بداية rami-chat.js قبل النشر. كل النصوص والروابط فيه عامة. لا تضع أسراراً فيه.
٢. في https://dash.cloudflare.com اختر Workers & Pages ثم Create application وأنشئ Worker بسيطاً من Hello World باسم rami-assistant أو أي اسم متاح. انشره عبر Deploy.
٣. افتح Worker ثم Bindings ثم Add binding واختر Workers AI. سمّ الربط AI بالحروف الكبيرة واحفظه. لا تحتاج إلى API Token في الموقع.
٤. من Edit Code استبدل محتوى المحرر بمحتوى worker.js كاملاً ثم Deploy. افتح عنوان workers.dev الخاص به. ظهور {"configured":true} يثبت وجود الربط فقط.
٥. انسخ rami-chat.js فقط إلى مجلد موقعك بجانب index.html. ضع السطر التالي قبل إغلاق body مع استبدال العنوان بالكامل بعنوان Worker الفعلي.
<script src="./rami-chat.js" data-worker="https://rami-assistant.YOUR-SUBDOMAIN.workers.dev"></script>
٦. من مجلد مشروعك في VS Code نفّذ
git add index.html rami-chat.js
git commit -m "Add portfolio assistant"
git push origin main

٧. جرّب من موقعك المنشور على https://ramisadaa.github.io/rami-portfolio/ سؤالاً مكتوباً عن تصميم المواقع، ثم سؤالاً خارج الموضوع. الأسئلة المكتوبة لا تعمل في المعاينة المحلية. عند تعطل الخدمة تبقى الأزرار متاحة.
أول إصدار تجريبي. حدود التشابه في worker.js تقديرية ويمكن تعديلها بعد تجربة أسئلة حقيقية. لتعديل إجابة فقط عدّل answers. لإضافة موضوع جديد استخدم المعرّف نفسه في topics وفي answers وأعد النشر في الجهتين.
يُرسل السؤال المكتوب وحده مع أسئلة التصنيف إلى نموذج BGE-M3. لا يوجد ربط بحسابات شخصية أو تخزين للمحادثات في الكود. لا تنسخ أي بيانات خاصة. تقييد Origin لا يمنع الاستدعاء من خارج المتصفح. راقب الاستهلاك واضبط حدود الطلبات قبل توسيع الاستخدام.
