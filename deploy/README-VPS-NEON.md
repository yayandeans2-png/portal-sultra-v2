# Panduan Deploy Portal Pendataan Sultra V2 di VPS IDCloudHost + Database Neon Baru

Panduan ini untuk menjalankan **Portal V2** secara berdampingan di VPS **`portal-sultra-vm`** (`157.20.97.27`) tanpa mengganggu web lama (`portal-sultra` di port `3000` / domain utama).

- **Folder VPS:** `/var/www/portal-sultra-v2`
- **PM2 Process:** `portal-sultra-v2`
- **Port Lokal:** `3001`
- **Domain Baru:** `v2portal-pendataan-pendidikan-dikbud-sultra.my.id`

---

## 1. Atur DNS Domain Baru di IDCloudHost
Buka menu **Domain → `v2portal-pendataan-pendidikan-dikbud-sultra.my.id` → DNS**, lalu pastikan ada record:
- **Tipe:** `A`
- **Nama:** `@`
- **Nilai:** `157.20.97.27`
- **TTL:** `1 jam`
- **Proxy:** Mati (`DNS saja`)

*(Jangan ubah/hapus DNS domain lama.)*

---

## 2. Login SSH & Clone Repo Baru ke Folder Terpisah
```bash
ssh neon@157.20.97.27

sudo mkdir -p /var/www/portal-sultra-v2
sudo chown -R $USER:$USER /var/www/portal-sultra-v2
cd /var/www/portal-sultra-v2

# Clone dari repo GitHub baru Anda:
git clone <URL_REPO_GITHUB_BARU_ANDA> .
```

*(Node.js, PM2, Nginx, dan Certbot sudah terpasang dari setup web lama, jadi tidak perlu menjalankan `vps-setup.sh` lagi.)*

---

## 3. Pasang Koneksi Database Neon Baru (`.env`)
Buat file `.env` di `/var/www/portal-sultra-v2/.env` dengan **connection string Neon baru** dan **PORT=3001**:
```bash
cat <<'EOF' > /var/www/portal-sultra-v2/.env
NODE_ENV=production
HOST=127.0.0.1
PORT=3001
NEON_DATABASE_URL="postgresql://USER:PASSWORD@ep-xxxx-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
EOF

chmod 600 /var/www/portal-sultra-v2/.env
```

---

## 4. Install Dependensi, Build, dan Jalankan dengan PM2
```bash
cd /var/www/portal-sultra-v2
npm install --legacy-peer-deps
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
```

Cek status kedua aplikasi & kesehatan API V2:
```bash
pm2 status
curl http://127.0.0.1:3001/api/health
```
Pastikan `portal-sultra` (port 3000) dan `portal-sultra-v2` (port 3001) sama-sama `online`, serta API mengembalikan `{"ok":true,"dbConfigured":true}`.

---

## 5. Aktifkan Nginx Reverse Proxy & HTTPS SSL Gratis
Jangan menyentuh file `/etc/nginx/sites-available/portal-sultra` milik web lama. Salin config baru ke file terpisah:
```bash
sudo cp /var/www/portal-sultra-v2/deploy/nginx.conf /etc/nginx/sites-available/portal-sultra-v2
sudo ln -sf /etc/nginx/sites-available/portal-sultra-v2 /etc/nginx/sites-enabled/portal-sultra-v2
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d v2portal-pendataan-pendidikan-dikbud-sultra.my.id
```

> **Penting untuk Login Google Admin:** Buka **Firebase Console → Authentication → Settings → Authorized domains**, lalu tambahkan `v2portal-pendataan-pendidikan-dikbud-sultra.my.id`.

---

## 6. Auto-Deploy Otomatis via GitHub Actions (Opsional)
Template workflow tersimpan di `deploy/github-actions-deploy-vps.yml` (dipindahkan dari `.github/workflows/` agar push dari AI Studio tidak diblokir izin OAuth GitHub).
Untuk mengaktifkan auto-deploy di repo GitHub baru:
1. Di web GitHub, klik **Add file → Create new file**, beri nama `.github/workflows/deploy-vps.yml`, lalu salin isi dari `deploy/github-actions-deploy-vps.yml`.
2. Di **Settings → Secrets and variables → Actions → New repository secret**, tambahkan:
   - `VPS_HOST` = `157.20.97.27`
   - `VPS_USER` = `neon`
   - `VPS_SSH_KEY` = isi private key SSH VPS *(atau `VPS_PASSWORD`)*

Setiap push ke branch `main` di repo baru otomatis hanya memperbarui `/var/www/portal-sultra-v2` dan me-restart `portal-sultra-v2` tanpa menyentuh web lama.
