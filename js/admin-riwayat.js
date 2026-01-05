const dataAbsensi = JSON.parse(localStorage.getItem("absensiGuru")) || [];
const tabel = document.getElementById("tabelAbsensiAdmin");
const filterGuru = document.getElementById("filterGuru");
const filterTanggal = document.getElementById("filterTanggal");

// ================= ISI DROPDOWN GURU =================
const guruUnik = [...new Set(dataAbsensi.map(a => a.nama))];
guruUnik.forEach(nama => {
    const opt = document.createElement("option");
    opt.value = nama;
    opt.textContent = nama;
    filterGuru.appendChild(opt);
});

// ================= TAMPIL DATA =================
function tampilkanData(data) {
    tabel.innerHTML = "";

    if (data.length === 0) {
        tabel.innerHTML =
            "<tr><td colspan='5'>Data tidak ditemukan</td></tr>";
        return;
    }

    data.forEach(item => {
        tabel.innerHTML += `
            <tr>
                <td>${item.guruId}</td>
                <td>${item.nama}</td>
                <td>${item.mapel}</td>
                <td>${item.status}</td>
                <td>${item.waktu}</td>
            </tr>
        `;
    });
}

// ================= LOAD AWAL =================
tampilkanData(dataAbsensi);

// ================= FILTER =================
document.getElementById("btnFilter").addEventListener("click", () => {
    let hasil = [...dataAbsensi];

    // Filter Guru
    if (filterGuru.value) {
        hasil = hasil.filter(a => a.nama === filterGuru.value);
    }

    // Filter Tanggal
    if (filterTanggal.value) {
        hasil = hasil.filter(a =>
            a.waktu.startsWith(
                new Date(filterTanggal.value).toLocaleDateString()
            )
        );
    }

    tampilkanData(hasil);
});

// ================= RESET =================
document.getElementById("btnReset").addEventListener("click", () => {
    filterGuru.value = "";
    filterTanggal.value = "";
    tampilkanData(dataAbsensi);
});

// ================= EXPORT EXCEL (HASIL FILTER) =================
document.getElementById("exportExcel").addEventListener("click", () => {
    let rows = tabel.querySelectorAll("tr");

    if (rows.length <= 1) {
        alert("Tidak ada data untuk diexport");
        return;
    }

    // GUNAKAN TITIK KOMA (;)
    let csv = "ID Guru;Nama;Mapel;Status;Waktu\n";

    rows.forEach((row, i) => {
        if (i === 0) return;

        let cols = row.querySelectorAll("td");
        let rowData = Array.from(cols)
            .map(td => `"${td.innerText}"`)
            .join(";");

        csv += rowData + "\n";
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "riwayat-absensi-guru.csv";
    link.click();
});

