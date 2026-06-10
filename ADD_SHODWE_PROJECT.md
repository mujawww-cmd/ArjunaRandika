# 📝 Cara Menambahkan Project Shodwe ke Portfolio

## 🎯 Project Details

**Project Name:** Shodwe  
**Website:** https://shodwe.free.nf  
**Description:** E-commerce website untuk tumbler premium dengan sistem personalisasi dan checkout

## 📋 Langkah-langkah:

### 1. Login ke Dashboard

1. Buka browser dan kunjungi: `http://localhost:5173/login`
2. Login dengan kredensial admin Anda
3. Setelah login, Anda akan diarahkan ke Dashboard

### 2. Navigasi ke Projects

1. Di dashboard, klik menu **"Projects"** di sidebar
2. Klik tombol **"+ Add New Project"** (tombol biru dengan icon Plus)

### 3. Isi Form Project

Isi form dengan data berikut:

#### **Project Title:**
```
Shodwe - Tumbler Premium Store
```

#### **Description:**
```
E-commerce website untuk tumbler premium dengan fitur personalisasi nama custom. 
Website menawarkan pengalaman belanja yang elegant dengan rating 4.9/5 dari 10k+ pelanggan puas. 
Didesain dengan fokus pada UX/UI modern dan sistem checkout yang user-friendly.
```

#### **Tech Stack (comma separated):**
```
HTML, CSS, JavaScript, Bootstrap, PHP, MySQL
```

#### **Features (comma separated):**
```
Custom Name Engraving, Product Catalog, Shopping Cart, Customer Reviews, Rating System, Responsive Design, Checkout System
```

#### **Link:**
```
https://shodwe.free.nf
```

#### **Github:**
```
https://github.com/yourusername/shodwe
```
*(Kosongkan jika tidak ada repo Github)*

### 4. Upload Gambar

1. Klik tombol **"Choose File"** atau area upload
2. Upload screenshot website Shodwe (gambar yang Anda berikan)
3. Preview akan muncul setelah file dipilih

### 5. Save Project

1. Klik tombol **"Save Project"**
2. Tunggu proses upload selesai
3. Project Shodwe akan muncul di list projects

## 🖼️ Persiapan Gambar

Sebelum upload, pastikan:
- ✅ Screenshot website dalam format `.jpg`, `.png`, atau `.webp`
- ✅ Resolusi minimal: 1200x600px (ratio 2:1)
- ✅ Ukuran file maksimal: 2MB
- ✅ Gambar clear dan menampilkan hero section website

## 💡 Tips

1. **Screenshot Yang Bagus:**
   - Capture hero section dengan tumbler hitam
   - Pastikan text "Tetap Terhidrasi dengan Gaya" terlihat
   - Include button "Toko" dan rating

2. **Description:**
   - Jelaskan unique selling points
   - Sebutkan fitur utama
   - Highlight customer satisfaction

3. **Tech Stack:**
   - Sebutkan frontend dan backend tech
   - Include framework/library yang digunakan

## ✅ Hasil Akhir

Setelah ditambahkan, project Shodwe akan:
- ✅ Muncul di halaman Portfolio (`/#Portofolio`)
- ✅ Memiliki detail page dengan slug: `/project/shodwe-tumbler-premium-store`
- ✅ Bisa diklik untuk melihat detail lengkap
- ✅ Menampilkan semua tech stack sebagai badge
- ✅ Link ke website langsung dari card

## 🚀 Alternative: Direct Supabase

Jika Anda ingin menambahkan langsung via Supabase:

1. Login ke Supabase Dashboard
2. Buka table `projects`
3. Klik **Insert** → **Insert row**
4. Isi data:
   ```sql
   Title: "Shodwe - Tumbler Premium Store"
   Description: "E-commerce website untuk tumbler premium..."
   TechStack: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"]
   Features: ["Custom Name Engraving", "Product Catalog", ...]
   Link: "https://shodwe.free.nf"
   Github: ""
   Img: "URL_GAMBAR_DARI_STORAGE"
   ```
5. Upload gambar ke Supabase Storage terlebih dahulu untuk mendapatkan URL

## 📸 Screenshot Suggestion

Untuk hasil terbaik, screenshot:
1. **Hero Section** (yang Anda berikan) - tampilan pertama dengan tumbler
2. **Product Grid** - katalog produk
3. **Custom Form** - form personalisasi nama

## 🎨 Display di Portfolio

Project akan ditampilkan dengan:
- 📷 Featured image (screenshot yang di-upload)
- 🏷️ Title yang clickable
- 📝 Short description (2 lines)
- 🏗️ Tech stack badges
- 🔗 Link buttons (Website + Github)
- ⭐ Hover effects dengan glow

---

**Need Help?** 
Jika ada kendala, cek console browser (F12) untuk error messages atau hubungi developer.
