// proteksi halaman
if (localStorage.getItem("login") !== "true") {
  window.location.href = "login.html";
}

let absensi = JSON.parse(localStorage.getItem("absensi")) || [];

function tampil() {
  let tbody = document.getElementById("data");
  tbody.innerHTML = "";

  absensi.forEach((a, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${a.nama}</td>
        <td>${a.kelas}</td>
        <td>${a.status}</td>
        <td>${a.tanggal}</td>
        <td><button onclick="hapus(${i})">X</button></td>
      </tr>
    `;
  });
}

function tambah() {
  let nama = document.getElementById("nama").value;
  let kelas = document.getElementById("kelas").value;
  let status = document.getElementById("status").value;

  if (!nama || !kelas || !status) {
    alert("Lengkapi data!");
    return;
  }

  absensi.push({
    nama,
    kelas,
    status,
    tanggal: new Date().toLocaleDateString("id-ID")
  });

  localStorage.setItem("absensi", JSON.stringify(absensi));
  tampil();

  document.getElementById("nama").value = "";
  document.getElementById("kelas").value = "";
  document.getElementById("status").value = "";
}

function hapus(i) {
  absensi.splice(i, 1);
  localStorage.setItem("absensi", JSON.stringify(absensi));
  tampil();
}

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}

tampil();
