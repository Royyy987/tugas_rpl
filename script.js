let dataMahasiswa = [];

const form = document.getElementById('mahasiswaForm');
const tableBody = document.getElementById('tabelBody');
const noDataMessage = document.getElementById('noDataMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nama = document.getElementById('nama').value;
    const nim = document.getElementById('nim').value;
    const semester = document.getElementById('semester').value;
    const prodi = document.getElementById('prodi').value;
    const email = document.getElementById('email').value;

    const dataBaru = {
        nama: nama,
        nim: nim,
        semester: semester,
        prodi: prodi,
        email: email
    };

    dataMahasiswa.push(dataBaru);
    
    updateTabel();

    form.reset();

    tampilkanDataDiConsole();
});

function updateTabel() {
    tableBody.innerHTML = ''; 

    if (dataMahasiswa.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="3" id="noDataMessage">Belum ada data</td></tr>';
    } else {
        dataMahasiswa.forEach((item, index) => {
            const row = tableBody.insertRow();
            const cellNo = row.insertCell(0);
            const cellNama = row.insertCell(1);
            const cellInfo = row.insertCell(2);

            cellNo.textContent = index + 1;
            cellNama.textContent = item.nama;
            
            cellInfo.innerHTML = `${item.prodi}<br>Semester ${item.semester}`;
        });
    }
}

function tampilkanDataDiConsole() {
    console.clear();
    console.log("===== Tabel Mahasiswa (Console) =====");

    const dataUntukConsole = dataMahasiswa.map((item, index) => {
        return {
            No: index + 1,
            Nama: item.nama,
            Info: `${item.prodi}, Semester ${item.semester}`
        };
    });

    console.table(dataUntukConsole);

    console.log("Data lengkap di array (dataMahasiswa):", dataMahasiswa);
}