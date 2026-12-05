const formTugas = document.getElementById("form-tugas");
const inputTugas = document.getElementById("input-tugas");
const pesanError = document.getElementById("pesan-error");
const daftarTugas = document.getElementById("daftar-tugas");

let daftarItem = [];

function validasiJudul(judul) {
  if (judul.trim() === "") {
    return "Judul tugas tidak boleh kosong.";
  }
  return "";
}

function renderDaftar() {
  daftarTugas.innerHTML = "";

  daftarItem.forEach((item) => {
    const li = document.createElement("li");

    const label = document.createElement("span");
    label.textContent = item.judul;
    if (item.selesai) {
      label.classList.add("selesai");
    }

    const tombolSelesai = document.createElement("button");
    tombolSelesai.type = "button";
    tombolSelesai.textContent = item.selesai ? "Batal" : "Selesai";
    tombolSelesai.addEventListener("click", () => {
      item.selesai = !item.selesai;
      renderDaftar();
    });

    li.appendChild(label);
    li.appendChild(tombolSelesai);
    daftarTugas.appendChild(li);
  });
}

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
    selesai: false,
  });

  inputTugas.value = "";
  inputTugas.focus();
  renderDaftar();
});