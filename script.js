let dataMahasiswa = [];

const form = document.getElementById('mahasiswaForm');
const tableBody = document.getElementById('mahasiswaTableBody');
const emptyMessageBody = document.getElementById('emptyMessageBody');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const dataBaru = extractFormData(form);
    
    // Error Handling Basic: Cegah input yang isinya hanya spasi
    if (!isValidData(dataBaru)) {
        alert("Mohon isi data dengan benar, tidak boleh hanya spasi.");
        return; 
    }

    simpanData(dataBaru);
    renderTabel();
    form.reset();
    tampilkanDiConsole();
});

// SRP: Fungsi khusus mengekstrak data
function extractFormData(formElement) {
    return {
        nama: formElement.nama.value.trim(),
        nim: formElement.nim.value.trim(),
        semester: formElement.semester.value,
        prodi: formElement.prodi.value,
        email: formElement.email.value.trim()
    };
}

// SRP: Fungsi khusus validasi
function isValidData(data) {
    return data.nama !== "" && data.nim !== "" && data.email !== "";
}

// SRP: Fungsi khusus array push
function simpanData(data) {
    dataMahasiswa.push(data);
}

// SRP: Fungsi khusus render UI
function renderTabel() {
    tableBody.innerHTML = ''; 

    if (dataMahasiswa.length === 0) {
        emptyMessageBody.style.display = 'table-row-group';
    } else {
        emptyMessageBody.style.display = 'none';

        dataMahasiswa.forEach((item, index) => {
            const row = tableBody.insertRow();
            row.insertCell(0).textContent = index + 1;
            row.insertCell(1).textContent = item.nama;
            row.insertCell(2).innerHTML = `${item.prodi}<br>Semester ${item.semester}`;
        });
    }
}

function tampilkanDiConsole() {
    console.clear();
    console.log("===== Tabel Mahasiswa (Console) =====");
    
    const dataUntukConsole = dataMahasiswa.map((item, index) => ({
        No: index + 1,
        Nama: item.nama,
        Info: `${item.prodi}, Semester ${item.semester}`
    }));

    console.table(dataUntukConsole);
}