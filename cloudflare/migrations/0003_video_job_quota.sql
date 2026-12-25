-- صاحب حصة وظيفة الفيديو غير المتزامنة لردّها عند الفشل المتأخر:
-- الضيف بعنوانه، وتاريخ الخصم حتى لا يُرد من حد يوم آخر.
-- الكود يضيف العمودين أيضًا عند الحاجة إن لم تُشغَّل الهجرة.
ALTER TABLE video_jobs ADD COLUMN guest_ip TEXT;
ALTER TABLE video_jobs ADD COLUMN quota_date TEXT;
