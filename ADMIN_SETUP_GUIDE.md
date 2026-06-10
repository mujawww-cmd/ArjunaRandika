# 👤 Admin Account Setup Guide

## 🚀 Quick Start - Create Admin Account

### Step 1: Buka Halaman Create Admin
```
http://localhost:5173/create-admin
```

### Step 2: Isi Form
1. **Email**: Masukkan email untuk admin (contoh: `admin@portfolio.com`)
2. **Password**: 
   - Buat password sendiri (minimal 8 karakter), atau
   - Klik "Generate Strong Password" untuk password otomatis yang kuat
3. **Confirm Password**: Ulangi password yang sama

### Step 3: Create Account
1. Klik tombol **"Create Admin Account"**
2. Tunggu proses (biasanya 2-3 detik)
3. Jika berhasil, akan muncul:
   - ✅ Success message
   - 📋 Box dengan email dan password
   - 📋 Tombol "Copy" untuk copy credentials
   - 🔗 Tombol "Go to Login"

### Step 4: Save Credentials!
**PENTING:** Copy dan simpan email & password di tempat yang aman!
- Klik tombol "Copy" untuk copy semua credentials
- Simpan di password manager atau notepad
- **Jangan lupa password!**

### Step 5: Login
1. Klik "Go to Login" atau buka: `http://localhost:5173/login`
2. Masukkan email dan password yang baru dibuat
3. Klik "Sign In"
4. Anda akan diarahkan ke Dashboard!

---

## 🎯 Features Halaman Create Admin

### ✨ Auto-Generate Password
- Klik "Generate Strong Password"
- Otomatis generate password 16 karakter
- Include huruf besar, kecil, angka, dan simbol
- Auto-fill ke form password & confirm

### 👁️ Show/Hide Password
- Toggle visibility password dengan icon mata
- Lihat password saat mengetik
- Pastikan password benar sebelum submit

### 📋 Copy Credentials
- Setelah account dibuat, klik tombol "Copy"
- Copy format:
  ```
  Admin Account Credentials:
  
  Email: admin@portfolio.com
  Password: YourPassword123!
  
  Login URL: http://localhost:5173/login
  ```

### ✅ Validation
- Email must be valid format
- Password minimal 8 karakter
- Password dan Confirm Password harus match
- Auto-check dan tampilkan error jika ada masalah

---

## 🛡️ Security Features

1. **Password Hashing**: Password di-hash oleh Supabase (tidak tersimpan plain text)
2. **Role Assignment**: Auto-assign role "admin" ke profiles table
3. **Protected Routes**: Dashboard hanya bisa diakses oleh admin
4. **Session Management**: Auto-logout setelah periode tertentu

---

## 📊 Apa yang Bisa Dilakukan Admin?

Setelah login ke Dashboard, admin bisa:

### 1. **Manage Projects** 📁
- ✅ Create new projects
- ✅ Edit existing projects
- ✅ Delete projects
- ✅ Upload project images
- ✅ Set tech stack & features

### 2. **Manage Certificates** 🎓
- ✅ Add certificates
- ✅ Edit certificate details
- ✅ Delete certificates
- ✅ Upload certificate images

### 3. **View Analytics** 📈
- ✅ Total projects count
- ✅ Total certificates count
- ✅ Dashboard overview

---

## 🔧 Troubleshooting

### Problem: "Error creating admin"
**Solutions:**
1. Check internet connection
2. Check Supabase connection (`.env` file)
3. Make sure Supabase Auth is enabled
4. Check Supabase table "profiles" exists

### Problem: "Email already registered"
**Solutions:**
1. Use different email
2. Or login with existing account
3. Or reset password via Supabase dashboard

### Problem: "Cannot login after creating account"
**Solutions:**
1. Check if you need to verify email (check Supabase Auth settings)
2. Wait 1-2 minutes and try again
3. Make sure you're using correct email & password
4. Check browser console (F12) for errors

### Problem: "Access denied" after login
**Solutions:**
1. Check if profile role is set to "admin"
2. Go to Supabase Dashboard
3. Open "profiles" table
4. Find your user row
5. Set `role` column to `'admin'`

---

## 🗄️ Database Structure

### Supabase Tables:

#### 1. **auth.users** (Supabase Auth)
- Automatically created by Supabase
- Stores email, password hash, metadata

#### 2. **profiles**
Required structure:
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 3. **projects**
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  Title TEXT,
  Description TEXT,
  TechStack TEXT[] or JSONB,
  Features TEXT[] or JSONB,
  Link TEXT,
  Github TEXT,
  Img TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 4. **certificates**
```sql
CREATE TABLE certificates (
  id SERIAL PRIMARY KEY,
  Name TEXT,
  Issuer TEXT,
  Date TEXT,
  Img TEXT,
  Link TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔐 Default Admin Credentials

**Untuk keamanan, JANGAN gunakan credentials default di production!**

Jika butuh testing:
- Email: `admin@test.com`
- Password: `admin123456`

**PENTING:** Ganti dengan credentials kuat setelah testing!

---

## 📝 Best Practices

1. **Strong Password**:
   - Minimal 12 karakter
   - Kombinasi huruf besar, kecil, angka, simbol
   - Tidak mudah ditebak
   - Gunakan password manager

2. **Email**:
   - Gunakan email aktif
   - Jangan gunakan email yang sama untuk testing dan production
   - Enable 2FA jika memungkinkan

3. **Backup**:
   - Simpan credentials di tempat aman
   - Jangan share dengan orang lain
   - Ganti password secara berkala

4. **Logout**:
   - Selalu logout setelah selesai
   - Jangan save password di browser public
   - Clear browser data setelah menggunakan komputer public

---

## 🆘 Need Help?

Jika ada masalah:

1. **Check Browser Console**: Press F12 → Console tab
2. **Check Supabase Logs**: Supabase Dashboard → Logs
3. **Verify Environment**: Check `.env` file has correct Supabase keys
4. **Test Connection**: Try login with test account first

---

## ✅ Next Steps After Creating Admin

1. ✅ Login to Dashboard
2. ✅ Add Shodwe project (`/add-shodwe` or via Dashboard)
3. ✅ Upload custom images
4. ✅ Add other projects
5. ✅ Customize portfolio content
6. ✅ Test everything works
7. ✅ Deploy to production!

---

**Created with ❤️ for easy portfolio management**
