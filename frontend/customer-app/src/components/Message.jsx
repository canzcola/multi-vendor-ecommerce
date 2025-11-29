import React from 'react';
import { Alert } from 'react-bootstrap';

// ✅ الحل: استخدام Default Parameters مباشرة في دالة المكون
const Message = ({ variant = 'info', children }) => {
  return <Alert variant={variant}>{children}</Alert>;
};

// ❌ إزالة هذا الجزء إذا كان موجوداً:
// Message.defaultProps = {
//   variant: 'info',
// };

export default Message;
