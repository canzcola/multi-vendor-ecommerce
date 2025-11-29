// دالة مساعدة لمعالجة الأخطاء في وظائف Express غير المتزامنة (async)
// بدلاً من استخدام try/catch في كل وحدة تحكم، يمكننا لف الدالة بهذا الـ utility
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
