const STORAGE_KEY = "daftar_tugas_data";

const formTugas = document.getElementById("form-tugas");
const inputTugas = document.getElementById("input-tugas");
const selectPrioritas = document.getElementById("select-prioritas");
const pesanError = document.getElementById("pesan-error");
const daftarTugas = document.getElementById("daftar-tugas");
const sisaTugas = document.getElementById("sisa-tugas");
const tombolFilter = document.querySelectorAll(".filter-btn");

let daftarItem = muatDariStorage();
let filterAktif = "semua";

function muatDariStorage() {
  const tersimpan = localStorage.getItem(STORAGE_KEY);
  if (!tersimpan) {
    return [
      { id: 1, judul: "kalkulus", prioritas: "sedang", selesai: false },
      { id: 2, judul: "algoritma", prioritas: "penting", selesai: false }
    ];
  }
  return JSON.parse(tersimpan);
}

function simpanKeStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarItem));
}

function validasiJudul(judul) {
  if (judul.trim() === "") {
    return "Judul tugas tidak boleh kosong.";
  }
  return "";
}

function updatePenghitung() {
  const jumlahAktif = daftarItem.filter((item) => !item.selesai).length;
  sisaTugas.textContent = `${jumlahAktif} tugas tersisa`;
}

function getItemTersaring() {
  if (filterAktif === "aktif") {
    return daftarItem.filter((item) => !item.selesai);
  }
  if (filterAktif === "selesai") {
    return daftarItem.filter((item) => item.selesai);
  }
  return daftarItem;
}

function editTugas(item) {
  const judulBaru = prompt("Ubah judul tugas:", item.judul);
  if (judulBaru === null) return;

  const error = validasiJudul(judulBaru);
  if (error) {
    pesanError.textContent = error;
    return;
  }

  pesanError.textContent = "";
  item.judul = judulBaru.trim();
  simpanKeStorage();
  renderDaftar();
}

function renderDaftar() {
  daftarTugas.innerHTML = "";
  const itemTampil = getItemTersaring();

  if (itemTampil.length === 0) {
    const kosong = document.createElement("li");
    kosong.textContent = "Belum ada tugas untuk ditampilkan.";
    kosong.style.color = "#64748b";
    daftarTugas.appendChild(kosong);
    updatePenghitung();
    return;
  }

  itemTampil.forEach((item) => {
    const li = document.createElement("li");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("tugas-info");

    const label = document.createElement("span");
    label.textContent = item.judul;
    label.classList.add("judul-tugas");
    if (item.selesai) {
      label.classList.add("selesai");
    }

    const badge = document.createElement("span");
    badge.textContent = item.prioritas;
    badge.classList.add("badge", `prioritas-${item.prioritas}`);

    infoDiv.appendChild(label);
    infoDiv.appendChild(badge);

    const aksiGroup = document.createElement("div");
    aksiGroup.classList.add("aksi-group");

    const tombolSelesai = document.createElement("button");
    tombolSelesai.type = "button";
    tombolSelesai.textContent = item.selesai ? "Batal" : "Selesai";
    tombolSelesai.classList.add("btn-kecil");
    tombolSelesai.addEventListener("click", () => {
      item.selesai = !item.selesai;
      simpanKeStorage();
      renderDaftar();
    });

    const tombolEdit = document.createElement("button");
    tombolEdit.type = "button";
    tombolEdit.textContent = "Edit";
    tombolEdit.classList.add("btn-kecil", "btn-edit");
    tombolEdit.addEventListener("click", () => editTugas(item));

    const tombolHapus = document.createElement("button");
    tombolHapus.type = "button";
    tombolHapus.textContent = "Hapus";
    tombolHapus.classList.add("btn-kecil", "btn-hapus");
    tombolHapus.addEventListener("click", () => {
      daftarItem = daftarItem.filter((tugas) => tugas.id !== item.id);
      simpanKeStorage();
      renderDaftar();
    });

    aksiGroup.appendChild(tombolSelesai);
    aksiGroup.appendChild(tombolEdit);
    aksiGroup.appendChild(tombolHapus);

    li.appendChild(infoDiv);
    li.appendChild(aksiGroup);
    daftarTugas.appendChild(li);
  });

  updatePenghitung();
}

tombolFilter.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterAktif = btn.dataset.filter;
    tombolFilter.forEach((b) => b.classList.remove("aktif"));
    btn.classList.add("aktif");
    renderDaftar();
  });
});

formTugas.addEventListener("submit", (event) => {
  event.preventDefault();
  const judul = inputTugas.value;
  const error = validasiJudul(judul);

  if (error) {
    pesanError.textContent = error;
    inputTugas.focus();
    return;
  }

  pesanError.textContent = "";
  daftarItem.push({
    id: Date.now(),
    judul: judul.trim(),
    prioritas: selectPrioritas.value,
    selesai: false
  });

  simpanKeStorage();
  inputTugas.value = "";
  selectPrioritas.value = "sedang";
  inputTugas.focus();
  renderDaftar();
});

renderDaftar();