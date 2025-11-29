// backend/hash_generator.js
import bcrypt from 'bcryptjs';

const passwordToHash = 'password123';
const saltRounds = 10; 

bcrypt.hash(passwordToHash, saltRounds, (err, hash) => {
  if (err) return console.error(err);
  console.log('✅ هذا هو الهاش الخاص بك (انسخه كاملاً):');
  console.log(hash);
});
