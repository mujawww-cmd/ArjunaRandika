# 🤖 Setup Robot 3D dengan Spline

## ✅ Sudah Terinstall:
- `@splinetool/react-spline` v4.0.0
- `@splinetool/runtime` v1.9.37
- Komponen `SplineScene.jsx` sudah dibuat

## 🎯 Cara Menampilkan Robot 3D:

### Opsi 1: Gunakan Scene yang Sudah Ada

Edit file: `src/config/splineScenes.js`

```javascript
export const DEFAULT_ROBOT_SCENE = ROBOT_SCENES.scene2  // Coba scene2, scene3, scene4, scene5
```

Coba satu per satu sampai ada yang muncul!

### Opsi 2: Buat Robot Sendiri di Spline (RECOMMENDED)

1. **Kunjungi https://spline.design/**
2. **Sign Up** dengan Google/Email (GRATIS)
3. **Create New Project**
4. **Pilih Template** atau **Import 3D Model**:
   - Browse templates → cari "robot"
   - Atau import file .glb/.gltf dari:
     - https://sketchfab.com (filter: downloadable, low-poly)
     - https://poly.pizza (gratis)

5. **Customize**:
   - Atur lighting (3-point lighting bagus)
   - Pilih material metallic untuk robot
   - Set background transparent
   - Adjust camera angle

6. **Export**:
   - Klik tombol "Export" (kanan atas)
   - Pilih "Code Export"
   - Pilih "React - @splinetool/react-spline"
   - Copy URL yang muncul (format: `https://prod.spline.design/XXXXX/scene.splinecode`)

7. **Gunakan di Project**:
   - Buka `src/config/splineScenes.js`
   - Ganti di bagian `custom`:
   ```javascript
   custom: 'https://prod.spline.design/XXXXX/scene.splinecode',  // ← Paste URL Anda
   ```
   - Set as default:
   ```javascript
   export const DEFAULT_ROBOT_SCENE = ROBOT_SCENES.custom
   ```

## 🎨 Rekomendasi Robot 3D:

### Free 3D Robot Models:
1. **Sketchfab** (https://sketchfab.com)
   - Search: "robot low poly free"
   - Filter: Downloadable, Free

2. **Poly Pizza** (https://poly.pizza)
   - Search: "robot"
   - Semua model gratis!

3. **TurboSquid Free** (https://www.turbosquid.com/Search/3D-Models/free/robot)
   - Filter by free

4. **Mixamo** (https://www.mixamo.com)
   - Free rigged characters (bisa robot)

## 🔧 Troubleshooting:

### Robot Tidak Muncul (Kotak Hitam):
1. Scene URL private atau salah
2. Coba URL scene lain di config
3. Buat scene sendiri di Spline (paling reliable!)

### Loading Terus:
1. Scene terlalu besar (banyak polygon)
2. Koneksi internet lambat
3. Gunakan model low-poly (< 10k polygons)

### Error di Console:
1. Buka browser console (F12)
2. Screenshot error dan kirim ke saya
3. Atau coba refresh (Ctrl + F5)

## 💡 Tips Performa:

1. **Gunakan Low-Poly Models** (< 10,000 polygons)
2. **Compress Textures** (max 1024x1024)
3. **Single Material** jika memungkinkan
4. **Bake Lighting** di Spline untuk performa lebih baik

## 🎬 Cara Membuat Robot Seperti 21st.dev:

1. **Model**: Humanoid robot, matte black/dark gray
2. **Material**: Metallic, glossy finish
3. **Lighting**: 
   - Key light (depan, putih)
   - Fill light (samping, biru soft)
   - Rim light (belakang, ungu/pink)
4. **Camera**: Slight angle dari depan-samping
5. **Animation**: Subtle idle animation (opsional)
6. **Background**: Transparent atau dark gradient

## 📦 Alternative: Jika Spline Gagal

Gunakan **Lottie Animation**:
1. Download dari https://lottiefiles.com (cari "robot 3d")
2. Simpan .json di folder `public/`
3. Saya bantu integrate dengan komponen

## 🚀 Resources:

- Spline Docs: https://docs.spline.design/
- Spline Community: https://spline.design/community
- Spline Tutorial: https://www.youtube.com/c/SplineDesign
