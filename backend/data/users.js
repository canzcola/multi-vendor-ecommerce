// backend/data/users.js
import bcrypt from 'bcryptjs';

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    // 🔑 كلمة المرور سيتم تشفيرها في Seeder.js، لكنها هنا كنص:
    password: '123456', 
    role: 'admin',
    isVendorApproved: true,
  },
  {
    name: 'Jane Doe (Customer)',
    email: 'jane@example.com',
    password: '123456',
    role: 'customer',
  },
  {
    name: 'Vendor Sam',
    email: 'vendor@example.com',
    password: '123456',
    role: 'vendor',
    isVendorApproved: true, // يجب أن تكون true للتاجر التجريبي
  },
];

export default users;
