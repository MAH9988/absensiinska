// ========== LOGIN ADMIN ==========
const adminForm = document.getElementById("adminLoginForm");

if (adminForm) {
    adminForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const user = document.getElementById("adminUser").value;
        const pass = document.getElementById("adminPass").value;

        // MULTI ADMIN (BISA DITAMBAH)
        const admins = [
            { user: "admin", pass: "1234" },
            { user: "kepsek", pass: "1234" }
        ];

        const valid = admins.find(a => a.user === user && a.pass === pass);

        if (valid) {
            localStorage.setItem("adminLogin", "true");
            window.location.href = "admin-dashboard.html";
        } else {
            alert("Login admin salah!");
        }
    });
}

// ========== DASHBOARD ADMIN ==========
const tabelGuru = document.getElementById("tabelGuru");
const btnTambah = document.getElementById("tambahGuru");

let dataGuru = JSON.parse(localStorage.getItem("dataGuru")) || [];

// TAMPILKAN DATA
function renderGuru() {
    if (!tabelGuru) return;
    tabelGuru.innerHTML = "";
    dataGuru.forEach(g => {
        tabelGuru.innerHTML += `
            <tr>
                <td>${g.id}</td>
                <td>${g.nama}</td>
                <td>${g.mapel}</td>
            </tr>
        `;
    });
}

// TAMBAH GURU
if (btnTambah) {
    btnTambah.addEventListener("click", function () {
        const id = document.getElementById("guruId").value;
        const nama = document.getElementById("guruNama").value;
        const mapel = document.getElementById("guruMapel").value;

        if (!id || !nama) {
            alert("ID dan Nama wajib diisi");
            return;
        }

        dataGuru.push({ id, nama, mapel });
        localStorage.setItem("dataGuru", JSON.stringify(dataGuru));

        renderGuru();

        document.getElementById("guruId").value = "";
        document.getElementById("guruNama").value = "";
        document.getElementById("guruMapel").value = "";
    });
}

renderGuru();
