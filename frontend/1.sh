# 1. إنشاء المجلدات الرئيسية للتطبيقات
mkdir admin-panel customer-app vendor-dashboard

# 2. إنشاء الهياكل الداخلية لكل تطبيق
for app in admin-panel customer-app vendor-dashboard; do
    mkdir -p $app/src/{components,pages,utils}
done
