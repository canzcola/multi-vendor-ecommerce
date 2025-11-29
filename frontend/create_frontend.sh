#!/bin/bash

# تحديد صلاحيات الوصول للملفات والمجلدات الجديدة
FILE_PERMS=664  # rw-rw-r-- (للملفات: قراءة/كتابة للمالك والمجموعة، قراءة للعامة)
DIR_PERMS=775   # rwxrwxr-x (للمجلدات: قراءة/كتابة/تنفيذ للمالك والمجموعة، قراءة/تنفيذ للعامة)

echo "🛠️ إنشاء هيكل مجلدات الواجهة الأمامية..."

# 1. إنشاء المجلدات الرئيسية والمجلدات الداخلية (src, components, pages, utils)
for app in admin-panel customer-app vendor-dashboard; do
    echo "   - إنشاء هيكل: $app"
    mkdir -p $app/src/{components,pages,utils}
    chmod $DIR_PERMS $app $app/src $app/src/{components,pages,utils}
done

echo "---"
echo "📄 إنشاء الملفات الأساسية وتعيين الصلاحيات..."

# 2. إنشاء الملفات المشتركة ودالة الحماية (في تطبيق العميل كموقع افتراضي)
AUTH_UTIL_PATH="customer-app/src/utils/authUtils.js"
ROLE_PROTECT_PATH="customer-app/src/components/RoleProtected.js"

touch $AUTH_UTIL_PATH $ROLE_PROTECT_PATH
chmod $FILE_PERMS $AUTH_UTIL_PATH $ROLE_PROTECT_PATH
echo "   - تم إنشاء دالة getUserInfo في: $AUTH_UTIL_PATH"
echo "   - تم إنشاء مكون الحماية في: $ROLE_PROTECT_PATH"

# 3. إنشاء ملفات App.js وصفحات تسجيل الدخول ولوحات التحكم
for app in admin-panel customer-app vendor-dashboard; do
    APP_PATH="$app/src/App.js"
    LOGIN_PATH="$app/src/pages/LoginScreen.js"
    DASHBOARD_PATH="$app/src/pages/${app//-/*}Dashboard.js"

    # إنشاء App.js
    touch $APP_PATH
    chmod $FILE_PERMS $APP_PATH
    echo "   - تم إنشاء App.js لـ: $app"

    # إنشاء صفحة تسجيل الدخول (في كل تطبيق بشكل مستقل)
    touch $LOGIN_PATH
    chmod $FILE_PERMS $LOGIN_PATH
    echo "   - تم إنشاء LoginScreen لـ: $app"

    # إنشاء صفحة لوحة التحكم
    touch $DASHBOARD_PATH
    chmod $FILE_PERMS $DASHBOARD_PATH
    echo "   - تم إنشاء Dashboard لـ: $app"

    # إنشاء صفحة غير مصرح بها (UnauthorizedPage) في تطبيق العميل
    if [ "$app" = "customer-app" ]; then
        touch customer-app/src/pages/UnauthorizedPage.js
        chmod $FILE_PERMS customer-app/src/pages/UnauthorizedPage.js
        echo "   - تم إنشاء UnauthorizedPage"
    fi
done

echo "---"
echo "✅ اكتملت عملية إنشاء الهيكل وتعيين الصلاحيات."
