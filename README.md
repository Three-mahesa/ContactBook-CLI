# 📒 ContactBook CLI

> Aplikasi manajemen kontak berbasis Command Line Interface (CLI) yang dibangun dengan Node.js. Simpan, tampilkan, dan hapus kontak langsung dari terminal dengan cepat dan mudah.

---

## ✨ Fitur

- ➕ **Tambah kontak** — simpan nama, nomor HP, dan email (opsional)
- 📋 **Tampilkan semua kontak** — lihat daftar seluruh kontak sekaligus
- 🔍 **Detail kontak** — tampilkan info lengkap satu kontak berdasarkan nama
- 🗑️ **Hapus kontak** — hapus kontak berdasarkan nama
- ✅ **Validasi otomatis** — format nomor HP Indonesia dan email dicek sebelum disimpan
- 🚫 **Cegah duplikat** — data yang sama tidak akan tersimpan dua kali
- 🎨 **Output berwarna** — tampilan terminal yang rapi dan mudah dibaca menggunakan Chalk

---

## 🛠️ Teknologi

| Package | Kegunaan |
|---|---|
| [Node.js](https://nodejs.org/) | Runtime JavaScript |
| [Yargs](https://yargs.js.org/) | Parsing perintah CLI |
| [Chalk](https://github.com/chalk/chalk) | Pewarnaan output terminal |
| [Validator](https://github.com/validatorjs/validator.js) | Validasi email & nomor HP |

---

## 📁 Struktur Proyek

```
ContactBook-CLI/
├── Contact_App.js      # Entry point & definisi perintah CLI
├── logic.js            # Logika bisnis (CRUD kontak)
├── Data/
│   └── contacts.json   # Penyimpanan data kontak (JSON)
├── package.json
└── README.md
```

---

## 🚀 Cara Instalasi

**1. Clone repository ini**
```bash
git clone https://github.com/username/ContactBook-CLI.git
cd ContactBook-CLI
```

**2. Install dependencies**
```bash
npm install
```

---

## 💻 Penggunaan

### ➕ Tambah Kontak Baru
```bash
node Contact_App.js add --nama="Agus" --noHp="081234567890"

# Dengan email (opsional)
node Contact_App.js add --nama="Budi" --noHp="082345678901" --gmail="budi@gmail.com"
```

### 📋 Tampilkan Semua Kontak
```bash
node Contact_App.js list
```

### 🔍 Lihat Detail Kontak
```bash
node Contact_App.js detail --nama="Agus"
```

### 🗑️ Hapus Kontak
```bash
node Contact_App.js delete --nama="Agus"
```

---

## 📸 Contoh Output

```
 ✔ Berhasil!  Data berhasil disimpan
─────────────────────────────
  Nama  : Agus
  Nomer : 081234567890
  Gmail : agus@gmail.com
─────────────────────────────
```

```
List Data
─────────────────────────────
1.Agus | 081234567890
2.Budi | 082345678901
─────────────────────────────
```

---

## ⚠️ Validasi

Aplikasi ini akan menolak input jika:
- Nomor HP bukan format Indonesia yang valid (contoh: `08xx`, `62xx`)
- Format email tidak valid
- Kontak dengan nama dan nomor yang sama sudah tersimpan

---

## 📄 Lisensi

ISC © [Mahesa](https://github.com/username)
