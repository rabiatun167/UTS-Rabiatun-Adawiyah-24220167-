function gantiNama() {
            document.getElementById("nama").innerText = "Selamat Datang, Rabiatun Adawiyah";
        }

function gantiKelas() {
            document.getElementById("kelas").innerText = "Kelas SI 3H";
        }       
        
function reset() {
        document.getElementById("nama").innerText = "Selamat Datang!";
        document.getElementById("kelas").innerText = "";
        }

function Statistik() {
        resetFocus()
        document.querySelectorAll('.aside').forEach(el => {
                el.classList.add('focus');
        });
}

function Aktivitas() {
        resetFocus()
        document.querySelectorAll('.section1, .section2').forEach(el => {
                el.classList.add('focus');
        });
}

function Lampiran() {
        resetFocus()
        document.querySelectorAll('.footer').forEach(el => {
                el.classList.add('focus');
        });
}

function resetFocus() {
        document.querySelectorAll('.section1, .section2, .aside, .footer').forEach(el => {
                el.classList.remove('focus');
        });
}
