// admin-panel/src/screens/AnalyticsScreen.jsx

import React from 'react';
import { 
  useGetDashboardStatsQuery, 
  useGetSalesDataQuery 
} from '../slices/adminAnalyticsApiSlice';

const AnalyticsScreen = () => {
  // 1. جلب الإحصائيات العامة (عدد المستخدمين، عدد المنتجات، إلخ)
  const { 
    data: stats, 
    isLoading: loadingStats, 
    error: errorStats 
  } = useGetDashboardStatsQuery();

  // 2. جلب بيانات المبيعات (للرسم البياني)
  const { 
    data: salesData, 
    isLoading: loadingSales, 
    error: errorSales 
  } = useGetSalesDataQuery();
  
  // دالة مساعدة لتمثيل حالة التحميل
  const renderLoading = () => (
    <div className="text-center my-5">
      <i className="fas fa-spinner fa-spin fa-2x"></i>
      <p>...جار تحميل البيانات</p>
    </div>
  );

  return (
    <div>
      <h1>لوحة التحكم والتحليلات</h1>

      {/* 🛑 قسم الإحصائيات العامة */}
      <div className="row mb-5">
        <h2>إحصائيات النظام</h2>
        {loadingStats ? renderLoading() : errorStats ? (
            <div className="alert alert-warning">لا يمكن جلب الإحصائيات.</div>
        ) : (
            <div className="card-group">
                <div className="card text-white bg-primary">
                    <div className="card-body">
                        <h4 className="card-title">إجمالي المبيعات</h4>
                        <p className="card-text">${stats.totalSales.toFixed(2)}</p>
                    </div>
                </div>
                <div className="card text-white bg-success">
                    <div className="card-body">
                        <h4 className="card-title">عدد المستخدمين</h4>
                        <p className="card-text">{stats.totalUsers}</p>
                    </div>
                </div>
                <div className="card text-white bg-info">
                    <div className="card-body">
                        <h4 className="card-title">عدد المنتجات</h4>
                        <p className="card-text">{stats.totalProducts}</p>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* 📈 قسم المبيعات (الرسم البياني) */}
      <div className="row">
        <h2>أداء المبيعات (شهرياً)</h2>
        {loadingSales ? renderLoading() : errorSales ? (
            <div className="alert alert-warning">لا يمكن جلب بيانات المبيعات.</div>
        ) : (
            <div className="p-4 border bg-light">
                {/* هنا يتم عادةً دمج مكتبة رسوم بيانية مثل Chart.js أو Recharts */}
                <p>تم تحميل {salesData.length} نقاط بيانات لعرض الرسم البياني.</p>
                {/*  */}
            </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsScreen;
