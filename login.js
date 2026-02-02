function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  // akun simulasi
  if (user === "admin" && pass === "12345") {
    localStorage.setItem("login", "true");
    window.location.href = "absensi.html";
  } else {
    msg.style.color = "red";
    msg.innerText = "Username atau password salah!";
  }
}
