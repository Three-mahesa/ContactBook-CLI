//Require
const fs = require("fs");
const chalk = require("chalk");
const validator = require("validator");


//Pengecekan
const dirPath = "./Data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}
const dataPath = "./Data/contacts.json";
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]", "utf-8");
}

//membaca serta mengubah menjadi array
const loadContact = () => {
  const readJsonContact = fs.readFileSync("Data/contacts.json", "utf-8");
  const contactArray = JSON.parse(readJsonContact);
  return contactArray;
};

//logika untuk mengisi data
const isiContact = (nama, nomer, gmail) => {
  const Contact = { nama, gmail, nomer };

  const contactArray = loadContact();
  // const readJsonContact = fs.readFileSync("Data/contacts.json", "utf-8");
  // const contactArray = JSON.parse(readJsonContact);

  // Cek duplikat
  const duplikat = contactArray.find(
    (x) => x.nama === nama && x.nomer === nomer,
  );
  if (duplikat) {
    console.log(
      chalk.bgRed.white.bold(" ✖ Gagal: ") +
        chalk.red(" Data sudah ada, isi dengan data lain"),
    );
    return false;
  }

  // Validasi gmail
  if (gmail) {
    if (!validator.isEmail(gmail)) {
      console.log(
        chalk.bgRed.white.bold(" ✖ Gagal: ") + chalk.red(" Format Gmail salah"),
      );
      return false;
    }
  }

  // Validasi nomer
  if (!validator.isMobilePhone(nomer, "id-ID")) {
    console.log(
      chalk.bgRed.white.bold(" ✖ Gagal: ") +
        chalk.red(" Format Nomer HP salah"),
    );
    return false;
  }

  contactArray.push(Contact);
  fs.writeFileSync("Data/contacts.json", JSON.stringify(contactArray, null, 2));

  // Success message
  console.log("");
  console.log(
    chalk.bgGreen.white.bold(" ✔ Berhasil! ") +
      chalk.green(" Data berhasil disimpan"),
  );
  console.log(chalk.bold("─────────────────────────────"));
  console.log(chalk.cyan("  Nama  : ") + chalk.white(nama));
  console.log(chalk.cyan("  Nomer : ") + chalk.white(nomer));
  if (gmail) {
    console.log(chalk.cyan("  Gmail : ") + chalk.white(gmail));
  }
  console.log(chalk.bold("─────────────────────────────"));
  console.log("");
};

const listContact = () => {
  const mencari = loadContact();
  console.log(chalk.green("List Data"));
  console.log(chalk.bold("─────────────────────────────"));
  mencari.forEach((isi, i) => {
    console.log(`${i + 1}.${isi.nama} | ${isi.nomer}`);
  });
  console.log(chalk.bold("─────────────────────────────"));
};

const detailContact = (nama) => {
  const mencari = loadContact();

  const hasil = mencari.find(
    (isi) => isi.nama.toLowerCase() === nama.toLowerCase(),
  );

  if (!hasil) {
    console.log(
      chalk.bgRed.white.bold(" ✖ Gagal: ") +
        chalk.red(` ${nama} tidak di temukan`),
    );
    return false;
  }
  console.log("");
  console.log(chalk.green("Detail Data"));
  console.log(chalk.bold("─────────────────────────────"));
  console.log(chalk.cyan("  Nama: ") + chalk.white(hasil.nama));
  console.log(chalk.cyan("  Nomer Hp: ") + chalk.white(hasil.nomer));
  if (hasil.gmail) {
    console.log(chalk.cyan("  Gmail: ") + chalk.white(hasil.gmail));
  }
  console.log(chalk.bold("─────────────────────────────"));
};

const deleteContact = (nama) => {
  const mencari = loadContact();
  const DataBaru = mencari.filter((eleminasi) => {
    return eleminasi.nama.toLowerCase() !== nama.toLowerCase();
  });

  if (mencari.length === DataBaru.length) {
    console.log(
      chalk.bgRed.white.bold(" ✖ Gagal: ") +
        chalk.red(` ${nama} Tidak ditemukan`),
    );
    return false;
  }
  fs.writeFileSync("Data/contacts.json", JSON.stringify(DataBaru, null, 2));

  // Success message
  console.log("");
  console.log(
    chalk.bgGreen.white.bold(" ✔ Berhasil! ") +
      chalk.green(` Data ${nama} berhasil dihapus`),
  );
};

module.exports = { isiContact, listContact, detailContact, deleteContact };
