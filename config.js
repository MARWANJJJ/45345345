// ⚙️ إعدادات Disha_fit
// يتم جلب القيم من متغيرات البيئة في Vercel

export const CONFIG = {
    // 🌐 رابط الموقع - من متغير البيئة SITE_URL
    // في Vercel: أضف متغير بيئة باسم SITE_URL
    SITE_URL: process.env.SITE_URL || 'https://disha-fit.vercel.app',
    
    // 🔗 الـ API الرئيسي
    get API_URL() {
        if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            return 'http://localhost:3000/api';
        }
        return `${this.SITE_URL}/api`;
    },
    
    // ⏱️ فترة تحديث الفيديوهات - من متغير البيئة REFRESH_INTERVAL
    REFRESH_INTERVAL: parseInt(process.env.REFRESH_INTERVAL || '5000'),
    
    // 📱 اسم المشروع
    PROJECT_NAME: 'Disha_fit',
    
    // 🎨 الألوان الأساسية
    COLORS: {
        gold: '#d4af37',
        goldLight: '#f4cf5c',
        darkBg: '#0a0a0a',
        darkSecondary: '#1a1a1a',
        darkTertiary: '#2a2a2a'
    },
    
    // 📊 الرسائل
    MESSAGES: {
        videoAdded: '✅ تم إضافة الفيديو بنجاح!',
        videoDeleted: '✅ تم حذف الفيديو بنجاح!',
        errorConnection: '❌ خطأ في الاتصال بالخادم',
        errorInvalidUrl: '❌ رابط YouTube غير صالح',
        errorTitle: '❌ الرجاء إدخال عنوان الفيديو',
        errorUrl: '❌ الرجاء إدخال رابط الفيديو',
        noVideos: 'لا توجد فيديوهات متاحة'
    }
};

// للاستخدام في الملفات الأخرى:
// import { CONFIG } from './config.js';
// console.log(CONFIG.API_URL);
// console.log(CONFIG.REFRESH_INTERVAL);
