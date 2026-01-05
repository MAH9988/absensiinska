// ========== CEK GURU AKTIF ==========
const guruId = localStorage.getItem("guruAktif");
const dataGuru = JSON.parse(localStorage.getItem("dataGuru")) || [];

if (!guruId) {
    window.location.href = "pilih-guru.html";
}

const guru = dataGuru.find(g => g.id === guruId);
document.getElementById("infoGuru").innerText =
    `Nama: ${guru.nama} | Mapel: ${guru.mapel}`;

// ========== DATA ABSENSI ==========
let dataAbsensi = JSON.parse(localStorage.getItem("absensiGuru")) || [];

// ========== DATA BIOMETRIK ==========
let biometricData = JSON.parse(localStorage.getItem("biometricGuru")) || {};
let sudahVerifikasi = false;

// ========== TOMBOL BIOMETRIK ==========
document.getElementById("btnBiometric").addEventListener("click", async () => {

    if (!window.PublicKeyCredential) {
        alert("Browser tidak mendukung Face ID / Fingerprint");
        return;
    }

    try {
        // Jika BELUM daftar biometrik
        if (!biometricData[guruId]) {
            await navigator.credentials.create({
                publicKey: {
                    challenge: new Uint8Array(32),
                    rp: { name: "Absensi Guru Sekolah" },
                    user: {
                        id: new TextEncoder().encode(guruId),
                        name: guru.nama,
                        displayName: guru.nama
                    },
                    pubKeyCredParams: [{ type: "public-key", alg: -7 }],
                    authenticatorSelection: {
                        userVerification: "required"
                    },
                    timeout: 60000
                }
            });

            biometricData[guruId] = true;
            localStorage.setItem("biometricGuru", JSON.stringify(biometricData));

            alert("Face ID / Fingerprint berhasil didaftarkan");
        }

        // Verifikasi biometrik
        await navigator.credentials.get({
            publicKey: {
                challenge: new Uint8Array(32),
                userVerification: "required",
                timeout: 60000
            }
        });

        sudahVerifikasi = true;
        alert("Verifikasi biometrik berhasil");

    } catch (err) {
        alert("Verifikasi biometrik gagal atau dibatalkan");
    }
});

// ========== FUNGSI ABSENSI ==========
document.getElementById("btnHadir").addEventListener("click", () => {
    if (!sudahVerifikasi) {
        alert("Silakan verifikasi Face ID terlebih dahulu");
        return;
    }
    simpanAbsensi("Hadir");
});

document.getElementById("btnPulang").addEventListener("click", () => {
    if (!sudahVerifikasi) {
        alert("Silakan verifikasi Face ID terlebih dahulu");
        return;
    }
    simpanAbsensi("Pulang");
});

function simpanAbsensi(status) {
    const now = new Date();

    const record = {
        guruId: guru.id,
        nama: guru.nama,
        mapel: guru.mapel,
        status: status,
        waktu: now.toLocaleString()
    };

    dataAbsensi.push(record);
    localStorage.setItem("absensiGuru", JSON.stringify(dataAbsensi));

    alert(`Absensi ${status} berhasil disimpan`);
}
