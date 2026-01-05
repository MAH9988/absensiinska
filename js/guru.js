const selectGuru = document.getElementById("selectGuru");
const btnMasuk = document.getElementById("btnMasuk");

// Ambil data guru dari admin
const dataGuru = JSON.parse(localStorage.getItem("dataGuru")) || [];

// Jika belum ada guru
if (dataGuru.length === 0) {
    alert("Belum ada data guru. Hubungi admin.");
}

// Isi dropdown
dataGuru.forEach(g => {
    const option = document.createElement("option");
    option.value = g.id;
    option.textContent = `${g.nama} (${g.mapel})`;
    selectGuru.appendChild(option);
});

// Lanjut ke tahap berikutnya
btnMasuk.addEventListener("click", () => {
    if (!selectGuru.value) {
        alert("Silakan pilih nama Anda");
        return;
    }

    // Simpan guru aktif
    localStorage.setItem("guruAktif", selectGuru.value);
    window.location.href = "absensi.html";
});
