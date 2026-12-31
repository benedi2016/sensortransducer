// File ini yang paling sering diedit: video, materi, kuis, karya mahasiswa.
// ====== BAGIAN YANG DIEDIT: isi youtube dengan ID video (teks setelah "v=") ======
const f=(n,d=2)=>n.toLocaleString('id-ID',{maximumFractionDigits:d});
const SENSOR=[
{id:'suhu',nama:'Suhu (NTC)',judul:'Termistor NTC',youtube:'',
 desk:'Resistansi NTC turun ketika suhu naik. Dengan rangkaian pembagi tegangan, perubahan resistansi diubah menjadi perubahan tegangan.',
 min:0,max:100,awal:25,label:v=>'Suhu: '+v+' °C',
 hitung:v=>{const r=10000*Math.exp(3950*(1/(v+273.15)-1/298.15));return [['Resistansi NTC',f(r/1000)+' kΩ'],['Tegangan keluaran',f(5*10000/(10000+r))+' V']]},
 gambar:v=>`<rect x="185" y="10" width="30" height="80" rx="15" fill="#fff" stroke="#14213d"/><rect x="192" y="${82-v*.66}" width="16" height="${v*.66+4}" fill="#e63946"/><circle cx="200" cy="90" r="17" fill="#e63946"/>`,
 catatan:'Model ideal: R25 = 10 kΩ, B = 3950, Vcc = 5 V, NTC di sisi atas, resistor 10 kΩ di sisi bawah.',
 soal:[['Jika suhu naik, resistansi NTC akan…',['Turun','Naik','Tetap'],0],['NTC adalah singkatan dari…',['Negative Temperature Coefficient','Normal Thermal Circuit','New Temperature Control'],0],['Rangkaian untuk mengubah resistansi menjadi tegangan adalah…',['Penyearah','Pembagi tegangan','Osilator'],1]]},
{id:'cahaya',nama:'Cahaya (LDR)',judul:'Light Dependent Resistor',youtube:'',
 desk:'Resistansi LDR mengecil ketika cahaya yang mengenainya semakin terang.',
 min:1,max:1000,awal:100,label:v=>'Intensitas cahaya: '+v+' lux',
 hitung:v=>{const r=10000*Math.pow(v/10,-.7);return [['Resistansi LDR',f(r/1000)+' kΩ'],['Tegangan keluaran',f(5*10000/(10000+r))+' V']]},
 gambar:v=>`<circle cx="90" cy="55" r="28" fill="#ffb703" opacity="${.15+.85*v/1000}"/><path d="M130 55H265" stroke="#ffb703" stroke-width="6" stroke-dasharray="14 8" opacity="${.15+.85*v/1000}"/><circle cx="305" cy="55" r="32" fill="#fff" stroke="#14213d" stroke-width="3"/><path d="M287 45h36l-36 10h36l-36 10h36" fill="none" stroke="#e63946" stroke-width="3"/>`,
 catatan:'Model pendekatan: 10 kΩ pada 10 lux, gamma 0,7. Nilai asli tergantung tipe LDR. LDR di sisi atas, resistor 10 kΩ di sisi bawah.',
 soal:[['Saat ruangan makin terang, resistansi LDR…',['Membesar','Mengecil','Tetap'],1],['LDR peka terhadap…',['Cahaya','Kelembapan','Tekanan'],0],['Contoh penerapan LDR adalah…',['Lampu jalan otomatis','Timbangan digital','Sensor parkir ultrasonik'],0]]},
{id:'jarak',nama:'Jarak (Ultrasonik)',judul:'Sensor Ultrasonik HC-SR04',youtube:'8suinm2te8s',vertikal:true,
 desk:'Sensor mengirim gelombang ultrasonik, lalu mengukur waktu pantulnya. Jarak = (kecepatan bunyi × waktu) / 2.',
 min:2,max:400,awal:100,label:v=>'Jarak benda: '+v+' cm',
 hitung:v=>{const c=331.3+.606*25;return [['Waktu pantul (pulang-pergi)',f(2*v/100/c*1e6,0)+' µs'],['Kecepatan bunyi (25 °C)',f(c,1)+' m/s']]},
 gambar:v=>{const x=70+v*.75;return `<rect x="15" y="30" width="35" height="50" rx="6" fill="#14213d"/><path d="M55 55H${x}" stroke="#1457d9" stroke-width="4" stroke-dasharray="8 8"><animate attributeName="stroke-dashoffset" from="32" to="0" dur="1s" repeatCount="indefinite"/></path><rect x="${x}" y="20" width="14" height="70" fill="#e63946"/>`},
 catatan:'Rentang ukur umum HC-SR04 sekitar 2–400 cm.',
 soal:[['Besaran yang diukur langsung oleh HC-SR04 adalah…',['Waktu pantul','Intensitas cahaya','Suhu benda'],0],['Mengapa hasil waktu × kecepatan dibagi 2?',['Ada dua sensor','Gelombang menempuh jarak pergi dan pulang','Tegangannya 5 V'],1],['Gelombang yang dipakai adalah…',['Inframerah','Bunyi ultrasonik','Radio FM'],1]]}
];
const KARYA=[
 {judul:'Animasi Termistor NTC',nama:'[Nama Mahasiswa]',angkatan:'[Angkatan]'},
 {judul:'Animasi LDR',nama:'[Nama Mahasiswa]',angkatan:'[Angkatan]'},
 {judul:'Animasi Sensor Ultrasonik',nama:'[Nama Mahasiswa]',angkatan:'[Angkatan]'}
];
