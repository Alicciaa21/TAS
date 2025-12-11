// Data dummy user (buat contoh)
const users = [
    { username: "risma", email: "risma@example.com", password: "12345" },
    { username: "admin", email: "admin@example.com", password: "admin123" }
];

// fungsi untuk cek login
function cekLogin(username, email, password) {
    if (!username || !email || !password) {
        return { success: false, message: "Semua field harus diisi!" };
    }

    const found = users.find(
        u => u.username === username && u.email === email && u.password === password
    );

    if (found) {
        return { success: true, message: "Login berhasil!" };
    } else {
        return { success: false, message: "Username / email / password salah!" };
    }
}

// ambil form dari HTML
const form = document.getElementById("loginForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
    // supaya TIDAK otomatis pindah halaman
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const result = cekLogin(username, email, password);

    msg.textContent = result.message;
    msg.style.fontWeight = "bold";
    msg.style.marginTop = "10px";
    msg.style.color = result.success ? "green" : "red";

    // kalau sukses baru pindah halaman
    if (result.success) {
        // ganti "index.html" dengan halaman tujuanmu
        window.location.href = "index.html";
    }
});
