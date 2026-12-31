const $=id=>document.getElementById(id);
const HAL=[['index.html','Beranda'],...SENSOR.map(s=>[s.id+'.html',s.nama]),['karya.html','Karya Mahasiswa'],['tentang.html','Tentang']];
const ini=document.body.dataset.halaman;
$('menu').innerHTML=HAL.map(([u,t])=>`<a href="${u}"${u===ini+'.html'?' aria-current="page"':''}>${t}</a>`).join('');
if($('daftar'))$('daftar').innerHTML=SENSOR.map(s=>`<a class="card" href="${s.id}.html"><h3>${s.judul}</h3><p>${s.desk}</p><b>Pelajari &rarr;</b></a>`).join('');
if($('galeri'))$('galeri').innerHTML=KARYA.map(k=>`<div class="card"><h3>${k.judul}</h3><p>${k.nama}<br>${k.angkatan}</p></div>`).join('');
const aktif=SENSOR.find(s=>s.id===ini);
if(aktif){
 $('judul').textContent=aktif.judul;$('desk').textContent=aktif.desk;$('catatan').textContent=aktif.catatan;
 $('video').innerHTML=aktif.youtube?`<iframe src="https://www.youtube.com/embed/${aktif.youtube}" title="${aktif.judul}" allowfullscreen></iframe>`:'Tempat video animasi mahasiswa';
 $('video').className=aktif.youtube&&aktif.vertikal?'video vertikal':'video';
 const g=$('geser');g.min=aktif.min;g.max=aktif.max;g.value=aktif.awal;
 const ubah=()=>{const v=+g.value;$('label').textContent=aktif.label(v);
  $('hasil').innerHTML=aktif.hitung(v).map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');$('gambar').innerHTML=aktif.gambar(v)};
 g.oninput=ubah;ubah();
 $('form').innerHTML=aktif.soal.map(([q,o],n)=>`<p><b>${n+1}. ${q}</b></p>`+o.map((t,k)=>`<label class="opt"><input type="radio" name="s${n}" value="${k}"> ${t}</label>`).join('')).join('');
 $('cek').onclick=()=>{let benar=0;aktif.soal.forEach(([,,kunci],n)=>{document.querySelectorAll(`[name=s${n}]`).forEach(r=>{const l=r.parentElement;l.classList.remove('ok','no');if(r.checked){const ok=+r.value===kunci;l.classList.add(ok?'ok':'no');if(ok)benar++}})});
  $('skor').textContent=`Skor: ${benar} dari ${aktif.soal.length}`};
}
