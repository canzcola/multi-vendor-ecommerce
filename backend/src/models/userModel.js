// backend/models/userModel.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            required: true,
            default: 'user', // يمكن أن يكون 'user', 'vendor', 'admin'
        },
        // 🔑 حقل جديد لتخزين سجل التصفح
        browsingHistory: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product', // ربط مع نموذج المنتج
            },
        ],
    },
    {
        timestamps: true,
    }
);

// تشفير كلمة المرور قبل الحفظ
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// مقارنة كلمة المرور
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;
