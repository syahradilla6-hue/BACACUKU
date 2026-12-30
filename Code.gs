/** DIGIEVAL — Informatika Kelas VII SMP | Keamanan dan Etika Digital
 * Google Apps Script + Google Sheets. Revisi: 10 PG + 5 esai.
 */
const APP = {
  title: 'DIGIEVAL', subject: 'Informatika', grade: 'Kelas VII SMP',
  topic: 'Keamanan dan Etika Digital', responseSheet: 'Hasil Evaluasi V2',
  questionSheet: 'Bank Soal', settingsSheet: 'Pengaturan'
};

const QUESTION_BANK = [
  {id:1,topic:'Data Pribadi',q:'Manakah contoh data pribadi yang sebaiknya tidak dibagikan sembarangan di internet?',options:['Warna kesukaan','Alamat rumah lengkap','Jenis film favorit','Hobi membaca'],answer:1,explain:'Alamat rumah termasuk data pribadi yang dapat disalahgunakan jika tersebar.'},
  {id:2,topic:'Kata Sandi',q:'Apa ciri kata sandi yang lebih aman?',options:['Menggunakan tanggal lahir','Sama untuk semua akun','Gabungan huruf, angka, dan simbol yang sulit ditebak','Nama sendiri saja'],answer:2,explain:'Kata sandi yang kuat sebaiknya panjang, unik, dan sulit ditebak.'},
  {id:3,topic:'Keamanan Akun',q:'Mengapa kata sandi tidak boleh dibagikan kepada teman?',options:['Agar akun tetap aman dan hanya digunakan pemiliknya','Agar teman tidak bisa belajar','Supaya internet lebih cepat','Agar aplikasi tidak diperbarui'],answer:0,explain:'Kata sandi merupakan informasi rahasia untuk melindungi akun.'},
  {id:4,topic:'Tautan Mencurigakan',q:'Kamu menerima tautan hadiah dari nomor tidak dikenal. Apa tindakan paling tepat?',options:['Langsung membukanya','Meneruskan ke semua teman','Memasukkan kata sandi','Tidak membuka dan memeriksa kebenarannya'],answer:3,explain:'Tautan tidak dikenal dapat mengarah ke penipuan atau situs berbahaya.'},
  {id:5,topic:'Etika Digital',q:'Saat berdiskusi di grup kelas, sikap yang menunjukkan etika digital adalah ...',options:['Menghina pendapat teman','Menggunakan bahasa sopan dan menghargai pendapat','Mengirim pesan berulang kali','Menyebarkan percakapan pribadi'],answer:1,explain:'Etika digital mengharuskan kita berkomunikasi dengan sopan dan saling menghargai.'},
  {id:6,topic:'Jejak Digital',q:'Apa yang dimaksud dengan jejak digital?',options:['Bekas sepatu di lantai','Catatan aktivitas yang ditinggalkan saat menggunakan internet','Kabel penghubung komputer','Riwayat perjalanan ke sekolah'],answer:1,explain:'Unggahan, komentar, dan aktivitas online dapat meninggalkan jejak digital.'},
  {id:7,topic:'Privasi',q:'Sebelum mengunggah foto teman ke media sosial, sebaiknya kita ...',options:['Meminta izin terlebih dahulu','Mengunggah tanpa memberi tahu','Menambahkan informasi pribadinya','Menyebarkan ke banyak grup'],answer:0,explain:'Meminta izin merupakan bentuk menghargai privasi orang lain.'},
  {id:8,topic:'Perundungan Siber',q:'Mengirim komentar yang mengejek seseorang secara berulang di internet termasuk ...',options:['Kolaborasi digital','Perundungan siber','Literasi informasi','Kreativitas digital'],answer:1,explain:'Perundungan siber adalah tindakan menyakiti atau merendahkan orang lain melalui media digital.'},
  {id:9,topic:'Informasi Palsu',q:'Ketika menerima berita yang belum jelas kebenarannya, kita sebaiknya ...',options:['Langsung membagikannya','Menambahkan cerita sendiri','Memeriksa sumber dan membandingkan informasi','Mengubah judul agar menarik'],answer:2,explain:'Informasi perlu diperiksa melalui sumber tepercaya sebelum dibagikan.'},
  {id:10,topic:'Keamanan Perangkat',q:'Mengapa perangkat dan aplikasi perlu diperbarui secara berkala?',options:['Untuk memperbaiki keamanan dan kinerja','Agar baterai selalu penuh','Supaya semua file terhapus','Agar kata sandi diketahui orang lain'],answer:0,explain:'Pembaruan sering membawa perbaikan keamanan dan menutup celah yang ditemukan.'}
];

const ESSAY_BANK = [
  {id:1,topic:'Data Pribadi',q:'Jelaskan tiga contoh data pribadi yang perlu dijaga saat menggunakan internet dan alasan mengapa data tersebut tidak boleh dibagikan sembarangan.'},
  {id:2,topic:'Keamanan Akun',q:'Kamu menerima pesan dari seseorang yang meminta kata sandi atau kode OTP akunmu. Jelaskan tindakan yang harus kamu lakukan dan alasannya.'},
  {id:3,topic:'Etika Digital',q:'Seorang teman mengunggah foto teman sekelas tanpa izin dan menambahkan komentar yang mengejek. Jelaskan dua tindakan yang sebaiknya dilakukan agar masalah tersebut ditangani dengan etis.'},
  {id:4,topic:'Informasi Digital',q:'Kamu menerima berita yang mengejutkan di grup kelas, tetapi sumbernya tidak jelas. Uraikan langkah-langkah untuk memeriksa kebenaran berita sebelum membagikannya.'},
  {id:5,topic:'Jejak Digital',q:'Mengapa jejak digital perlu diperhatikan? Berikan dua contoh perilaku positif untuk menjaga jejak digital saat belajar dan berkomunikasi di internet.'}
];

function doGet(){return HtmlService.createTemplateFromFile('Index').evaluate().setTitle('DIGIEVAL | Keamanan dan Etika Digital').addMetaTag('viewport','width=device-width, initial-scale=1');}
function include(filename){return HtmlService.createHtmlOutputFromFile(filename).getContent();}

// Aman dijalankan ulang: tidak menghapus data siswa maupun PIN guru yang sudah diatur.
function setupProject(){
  const ss=SpreadsheetApp.getActiveSpreadsheet(); if(!ss) throw new Error('Buka Apps Script dari Google Sheets database DIGIEVAL.');
  let response=ss.getSheetByName(APP.responseSheet); if(!response) response=ss.insertSheet(APP.responseSheet);
  const headers=['Waktu','NIS','Nama Siswa','Kelas','PG Benar (dari 10)','Nilai PG (maks. 50)','Jawaban PG (JSON)','Esai 1','Esai 2','Esai 3','Esai 4','Esai 5','Nilai Esai 1','Nilai Esai 2','Nilai Esai 3','Nilai Esai 4','Nilai Esai 5','Nilai Esai (maks. 50)','Nilai Akhir','Status Esai'];
  if(response.getLastRow()===0) response.appendRow(headers); else response.getRange(1,1,1,headers.length).setValues([headers]);
  let qs=ss.getSheetByName(APP.questionSheet)||ss.insertSheet(APP.questionSheet); qs.clearContents(); qs.appendRow(['No','Topik','Pertanyaan','A','B','C','D','Kunci','Pembahasan']);
  QUESTION_BANK.forEach(q=>qs.appendRow([q.id,q.topic,q.q,...q.options,['A','B','C','D'][q.answer],q.explain]));
  let es=ss.getSheetByName('Bank Esai')||ss.insertSheet('Bank Esai'); es.clearContents(); es.appendRow(['No','Topik','Pertanyaan','Skor Maksimal']); ESSAY_BANK.forEach(q=>es.appendRow([q.id,q.topic,q.q,10]));
  let settings=ss.getSheetByName(APP.settingsSheet)||ss.insertSheet(APP.settingsSheet);
  if(settings.getLastRow()===0){settings.appendRow(['Pengaturan','Nilai']);settings.appendRow(['Nama Website',APP.title]);settings.appendRow(['Mata Pelajaran',APP.subject]);settings.appendRow(['Kelas',APP.grade]);settings.appendRow(['Materi',APP.topic]);settings.appendRow(['PIN Guru','GANTI_PIN_GURU']);}
  return 'Setup selesai. Data lama dan PIN guru pada sheet Pengaturan dipertahankan. Gunakan sheet Hasil Evaluasi V2.';
}
function getQuestions(){return QUESTION_BANK.map(q=>({id:q.id,topic:q.topic,question:q.q,options:q.options}));}
function getEssayQuestions(){return ESSAY_BANK.map(q=>({id:q.id,topic:q.topic,question:q.q}));}
function submitAssessment(payload){
  if(!payload||!payload.name||!payload.nis||!payload.answers||!payload.essays) throw new Error('Identitas dan seluruh jawaban harus dilengkapi.');
  const a=payload.answers,e=payload.essays;
  if(QUESTION_BANK.some(q=>a[q.id]===undefined)||ESSAY_BANK.some(q=>!String(e[q.id]||'').trim())) throw new Error('Pastikan 10 pilihan ganda dan 5 esai sudah dijawab.');
  let correct=0; QUESTION_BANK.forEach(q=>{if(Number(a[q.id])===q.answer)correct++;});
  const pgScore=Math.round(correct/10*50);
  const ss=SpreadsheetApp.getActiveSpreadsheet(); const sh=ss.getSheetByName(APP.responseSheet); if(!sh)throw new Error('Sheet Hasil Evaluasi V2 belum tersedia. Jalankan setupProject.');
  const row=[new Date(),String(payload.nis).trim(),String(payload.name).trim(),String(payload.className||'VII'),correct,pgScore,JSON.stringify(a),...ESSAY_BANK.map(q=>String(e[q.id]).trim()),'','','','','',0,'','Belum dinilai'];
  sh.appendRow(row);
  return {correct,total:10,pgScore,essayCount:5,status:'Menunggu penilaian guru'};
}
function verifyTeacherPin(pin){const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(APP.settingsSheet);if(!sh)throw new Error('Pengaturan belum dibuat.');const stored=String(sh.getRange(6,2).getValue());return {ok:!!pin&&String(pin)===stored&&stored!=='GANTI_PIN_GURU'};}
function getDashboard(pin){
  if(!verifyTeacherPin(pin).ok)throw new Error('PIN guru tidak sesuai.');
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(APP.responseSheet);const vals=sh.getDataRange().getValues();
  const rows=vals.slice(1).map((r,i)=>({row:i+2,r})).filter(x=>x.r[1]);
  const graded=rows.filter(x=>String(x.r[19])==='Sudah dinilai');const scores=graded.map(x=>Number(x.r[18])||0);const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;const sorted=[...scores].sort((a,b)=>a-b);
  const median=sorted.length?(sorted.length%2?sorted[(sorted.length-1)/2]:Math.round((sorted[sorted.length/2-1]+sorted[sorted.length/2])/2)):0;
  return {total:rows.length,average:avg,median,highest:scores.length?Math.max(...scores):0,lowest:scores.length?Math.min(...scores):0,
    distribution:[{label:'0–59',count:scores.filter(s=>s<60).length},{label:'60–74',count:scores.filter(s=>s>=60&&s<75).length},{label:'75–89',count:scores.filter(s=>s>=75&&s<90).length},{label:'90–100',count:scores.filter(s=>s>=90).length}],
    students:rows.reverse().map(x=>({row:x.row,date:Utilities.formatDate(new Date(x.r[0]),Session.getScriptTimeZone(),'dd/MM/yyyy HH:mm'),nis:String(x.r[1]),name:String(x.r[2]),className:String(x.r[3]),correct:Number(x.r[4]),pgScore:Number(x.r[5]),essayScore:x.r[17]===''?null:Number(x.r[17]),finalScore:x.r[18]===''?null:Number(x.r[18]),status:String(x.r[19])}))};
}
function getEssayForGrading(pin,rowNumber){if(!verifyTeacherPin(pin).ok)throw new Error('PIN guru tidak sesuai.');const r=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(APP.responseSheet).getRange(Number(rowNumber),1,1,20).getValues()[0];return {row:Number(rowNumber),nis:String(r[1]),name:String(r[2]),className:String(r[3]),answers:ESSAY_BANK.map(q=>({id:q.id,question:q.q,answer:String(r[7+q.id-1]||'')})),scores:r.slice(12,17).map(v=>v===''?0:Number(v))};}
function gradeEssay(pin,rowNumber,scores){
  if(!verifyTeacherPin(pin).ok)throw new Error('PIN guru tidak sesuai.');if(!Array.isArray(scores)||scores.length!==5)throw new Error('Lima skor esai harus diisi.');
  const clean=scores.map(Number);if(clean.some(n=>!Number.isInteger(n)||n<0||n>10))throw new Error('Setiap skor esai harus bilangan bulat 0 sampai 10.');
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(APP.responseSheet);const row=Number(rowNumber);const pg=Number(sh.getRange(row,6).getValue())||0;const essayTotal=clean.reduce((a,b)=>a+b,0);const finalScore=pg+essayTotal;
  sh.getRange(row,13,1,5).setValues([clean]);sh.getRange(row,18,1,3).setValues([[essayTotal,finalScore,'Sudah dinilai']]);return {essayScore:essayTotal,finalScore};
}
