import type { Text } from './en';

/**
 * Santa calls himself "Santa", the way grown-ups speak to children, and calls the child "kamu". Notes for parents do without a pronoun.
 * The helpers are "kurcaci", the sleigh is "kereta salju" or "kereta Santa", the nice list is "daftar anak baik".
 */
export const id: Text = {
  // ---- used on several screens
  santa: 'Santa',
  santaClaus: 'Santa Claus',
  northPole: 'Kutub Utara',
  merryChristmas: 'Selamat Natal',
  friend: 'Nak', // replaces {name}, so {name} only ever stands where somebody is addressed
  back: 'Kembali',
  close: 'Tutup',
  ad: 'Iklan',
  tryAgain: 'Silakan coba lagi.',
  duration: (d, h, m) => (d ? `${d} hari ${h} jam` : h ? `${h} jam ${m} menit` : `${m} menit`),

  // ---- the language screen and the first three screens
  language: { title: 'Pilih bahasa', note: 'Bisa diganti nanti di Pengaturan', go: 'Lanjutkan' },
  welcome: {
    skip: 'Lewati', next: 'Lanjut', start: 'Buka kantor pos',
    step: (n, of) => `${n} dari ${of}`,
    pages: [
      { title: 'Santa menelepon si kecil', text: 'Ia menyebut namanya dan mengobrol tentang hal yang dipilih, lewat suara atau video, sekarang atau nanti. Semua ucapannya sudah ditulis sebelumnya' },
      { title: 'Foto kita di kartu Natal', text: 'Pasang wajah di bingkai, tambahkan stiker dan pesan, lalu kirim atau simpan' },
      { title: 'Ikuti kereta Santa di malam Natal', text: '53 perhentian di peta. Sambil menunggu, ada surat, kuis, dan dongeng sebelum tidur' },
    ],
  },

  // ---- the five tabs
  tabs: { home: 'Kantor pos', make: 'Buat', santa: 'Santa', play: 'Bermain', saved: 'Tersimpan' },

  home: {
    settings: 'Pengaturan',
    december: 'Desember',
    days: () => 'hari',
    until: 'menuju Natal',
    and: (h, m) => `dan ${h} jam ${m} menit`,
    countdown: (d, h) => `Natal tinggal ${d} hari ${h} jam lagi`,
    card: 'Buat kartu foto',
    cardNote: 'Pasang wajah di bingkai, lalu tambahkan stiker dan pesan',
    write: 'Surat untuk Santa',
    dear: 'Halo Santa,',
    call: 'Telepon dari Santa',
    sleigh: 'Ikuti kereta Santa',
    atHome: 'Kereta Santa masih di rumah',
    onTheWay: (stop) => `Menuju ${stop}`,
    takeOff: (time) => `Berangkat ${time} lagi`,
    landing: (time) => `Mendarat ${time} lagi`,
    wish: 'Ucapan hari ini',
    onCard: 'Taruh di kartu',
    share: 'Bagikan ucapan ini',
  },

  make: {
    title: 'Buat',
    kinds: {
      frame: { label: 'Bingkai', note: 'Foto masuk ke dalam bingkai' },
      face: { label: 'Wajah', note: 'Pasang wajah di kue jahe, boneka salju, atau rusa kutub' },
      border: { label: 'Tepian', note: 'Hiasan di sekeliling foto utuh' },
      card: { label: 'Kartu', note: 'Tulis pesan, tidak perlu foto' },
      letter: { label: 'Surat', note: 'Kertas untuk menulis ke Santa, atau untuk balasannya' },
    },
    design: (kind, n) => `${kind}, desain ${n}`,
  },

  play: {
    title: 'Bermain',
    quiz: 'Kuis Natal', quizNote: 'Delapan pertanyaan, setiap kali berbeda',
    ttt: 'Tic-tac-toe', tttNote: 'Lawan Santa. Di tingkat sulit ia tidak pernah kalah',
    stories: 'Dongeng sebelum tidur', storiesNote: 'Empat cerita pendek. Santa bisa membacakannya',
    wishes: 'Ucapan', wishesNote: 'Untuk dikirim atau ditaruh di kartu',
    wallpapers: 'Wallpaper', wallpapersNote: 'Ada dua puluh empat pilihan',
  },

  santaTab: {
    hasPhone: 'Santa punya telepon', hasPhoneNote: 'Ia menyebut nama si kecil dan mengobrol tentang hal yang dipilih',
    willRing: 'Santa akan menelepon', willRingNote: (time) => `Pukul ${time}. Biarkan aplikasi tetap terbuka, dan Santa akan menelepon tepat waktu.`,
    cancel: 'Batalkan telepon', voice: 'Telepon', video: 'Video call',
    chat: 'Ngobrol dengan Santa', chatNote: 'Tanya soal rusa, kurcaci, atau cerobong asap',
    sleigh: 'Ikuti kereta Santa', sleighNote: 'Lima puluh tiga perhentian di malam Natal',
    list: 'Daftar anak baik', listNote: 'Centang perbuatan baikmu hari ini, lalu cari namamu',
  },

  saved: {
    title: 'Tersimpan', empty: 'Belum ada apa-apa di sini', emptyNote: 'Kartu, foto, dan surat yang disimpan akan menunggu di sini',
    item: (n, of, date) => `${n} dari ${of}, disimpan ${date}`,
  },

  // ---- planning a call
  call: {
    title: 'Telepon dari Santa',
    who: 'Siapa yang akan ditelepon Santa?', name: 'Nama anak', firstName: 'Nama panggilan', whoNote: 'Santa akan menyebut nama ini. Namanya tetap di perangkat ini',
    about: 'Santa bicara soal apa?',
    how: 'Suara atau video?', voice: 'Suara', video: 'Video', videoNote: 'Santa muncul sebagai kartun, dan si kecil melihat dirinya sendiri di pojok layar. Tidak ada yang direkam',
    when: 'Kapan?', now: 'Sekarang', in30s: '30 detik lagi', in5m: '5 menit lagi', in30m: 'Setengah jam lagi', in2h: '2 jam lagi',
    laterNote: 'Tepat waktu selama aplikasi terbuka. Kalau aplikasi ditutup, yang muncul adalah notifikasi, dan itu bisa terlambat beberapa menit',
    noVoice: 'Perangkat ini tidak punya suara untuk bahasa ini, jadi kata-kata Santa muncul sebagai teks',
    ring: 'Telepon sekarang', plan: 'Jadwalkan',
    keepOpen: 'Biarkan aplikasi terbuka', keepOpenNote: 'Notifikasi mati, jadi Santa hanya bisa menelepon saat aplikasi tampil di layar.',
    channel: 'Telepon Santa',
    calling: 'Santa menelepon', tap: 'Ketuk untuk menjawab',
  },
  // ---- the call itself
  phone: {
    from: 'Telepon dari', videoFrom: 'Video call dari', // santaClaus stands on the next line
    decline: 'Tolak', answer: 'Jawab', hangUp: 'Tutup', ended: 'Telepon selesai', bye: 'Selamat Natal!',
    yourTurn: 'Giliranmu. Ketuk kalau sudah menjawab',
  },
  /** Read aloud by a computer voice. A question mark makes the app wait for an answer. */
  topics: {
    hello: { label: 'Sekadar menyapa', lines: [
      'Ho ho ho! Halo {name}, ini Santa, menelepon dari Kutub Utara.',
      'Di sini saljunya tebal sekali. Sampai ada es menggantung di hidung para rusa. Apa kabarmu hari ini?',
      'Senang mendengar ceritamu. Nah, apa yang paling kamu tunggu-tunggu di Natal tahun ini?',
      'Wah, asyik sekali. Sudah Santa tulis di buku besar Santa.',
      'Sekarang Santa harus kembali ke bengkel mainan. Saling menyayangi, ya. Selamat Natal, {name}!',
    ] },
    kind: { label: 'Pujian untuk anak baik', lines: [
      'Ho ho ho! Itu kamu, {name}? Ini Santa, lengkap dengan kacamata baca.',
      'Tadi pagi ada surat mendarat di meja Santa. Katanya, akhir-akhir ini kamu baik sekali. Memangnya kamu berbuat apa?',
      'Nah, cerita seperti itu yang paling suka Santa baca.',
      'Asal kamu tahu, cuma kebaikan yang bisa membuat kereta salju melaju lebih kencang. Para rusa bisa merasakannya.',
      'Terima kasih, {name}. Teruskan, ya, dan semoga Natalmu meriah sekali!',
    ] },
    tidy: { label: 'Ayo rapikan kamar', lines: [
      'Ho ho ho! Halo {name}, ini Santa. Santa punya masalah kecil dan butuh bantuanmu.',
      'Santa datang malam-malam, di tengah gelap, dan sepatu bot Santa besar sekali. Ada mainan di lantai kamarmu?',
      'Hmm. Tahun lalu Santa menginjak balok mainan. Santa berteriak aduh keras sekali, sampai Rudolph jatuh terguling.',
      'Maukah kamu merapikannya sebelum tidur, supaya Santa bisa berjalan dengan aman?',
      'Terima kasih, {name}. Kaki Santa juga berterima kasih. Selamat Natal!',
    ] },
    bedtime: { label: 'Waktunya tidur', lines: [
      'Halo {name}, ini Santa. Santa bicara pelan-pelan, karena para kurcaci sudah tidur.',
      'Sekarang sudah malam. Kamu sudah sikat gigi?',
      'Bagus. Sekarang cari posisi yang paling nyaman, lalu tarik selimutmu sampai ke dagu.',
      'Kereta salju baru bisa mendarat kalau semua orang di rumah sudah tidur nyenyak.',
      'Selamat tidur, {name}. Mimpi indah, ya. Selamat Natal.',
    ] },
    brave: { label: 'Kamu pasti berani', lines: [
      'Ho ho ho! Halo {name}, ini Santa. Santa dengar sebentar lagi ada hal besar yang harus kamu hadapi.',
      'Mau dengar rahasia Santa? Setiap malam Natal, Santa juga sedikit gugup.',
      'Tahu apa yang Santa lakukan? Santa tarik napas pelan-pelan, lalu buang napas pelan-pelan. Ayo coba sama-sama.',
      'Nah, begitu. Berani itu artinya tetap maju walaupun jantung masih deg-degan.',
      'Kamu pasti bisa, {name}. Semua di Kutub Utara mendukungmu!',
    ] },
  },

  chat: {
    hello: 'Ho ho ho, {name}! Santa punya teh hangat dan waktu lima menit. Kamu mau tanya apa?',
    writing: 'Santa sedang menulis', write: 'Tulis ke Santa', question: 'Pertanyaanmu', send: 'Kirim',
    fallback: 'Kacamata Santa berembun, jadi tulisanmu tadi kurang terbaca. Coba tanya soal rusa, kurcaci, atau cerobong asap.',
    /** See the note in en.ts. Left out on purpose: "pukul " on its own (o'clock), "rusa" without a space (rusak), "kasih " (terima kasih), "sendiri " (by yourself). */
    answers: [
      { words: ['sedih', 'bersedih', 'kesedihan', 'menangis', 'nangis', 'tangis', 'takut', 'ketakutan', 'penakut', 'ngeri', 'seram ', 'serem ', 'kesepian', 'sepi ', 'sendirian', 'aku sendiri ', 'saya sendiri ', 'sakit', 'kesakitan', 'disakiti', 'disakitin', 'menyakiti', 'nyakitin', 'terluka', 'luka ', 'dipukul', 'memukul', 'mukul', 'pukul aku', 'pukul saya', 'pukulin', 'ditampar', 'nampar', 'ditendang', 'nendang', 'dicubit', 'dijewer', 'didorong', 'dimarah', 'marahin', 'marah sama aku', 'marah sama saya', 'marah terus', 'dibentak', 'dibully', 'dibuli', 'bully', 'dirundung', 'diejek', 'ngejek', 'diledek', 'dijahati', 'dijahatin', 'jahat sama', 'jahat ke', 'jahat padaku', 'kangen', 'rindu', 'merindukan', 'kehilangan', 'meninggal', 'cemas', 'khawatir', 'kuatir', 'gelisah', 'kecewa', 'galau', 'dijauhi', 'dijauhin', 'nggak punya teman', 'enggak punya teman', 'gak punya teman', 'ga punya teman', 'tidak punya teman', 'tak punya teman', 'nggak ada teman', 'gak ada teman', 'tidak ada teman', 'ada yang sayang', 'ada yang mau main', 'ada yang mau berteman', 'ada yang suka sama aku', 'bertengkar', 'berantem', 'ribut terus', 'tolong aku', 'tolong saya', 'tolongin', 'perang '], reply: 'Santa ikut sedih mendengarnya, {name}. Hari ini juga, ceritakan ke orang dewasa yang kamu percaya, ya. Mereka pasti ingin tahu, dan bisa memelukmu erat-erat.' },
      { words: ['beneran ada', 'santa beneran', 'kamu beneran', 'ini beneran', 'benar benar ada', 'bener bener ada', 'benar ada', 'sungguhan', 'sungguh ada', 'santa nyata', 'kamu nyata', 'santa asli', 'kamu asli', 'asli atau', 'percaya', 'bohongan', 'bohong', 'pura pura', 'santa itu ada', 'apa santa ada', 'apakah santa ada', 'apakah kamu ada', 'memang ada', 'emang ada'], reply: 'Kamu sedang mengobrol dengan Santa, {name}, dan kebaikan itu selalu nyata. Itulah yang paling penting buat Santa.' },
      { words: ['rudolph', 'rudolf', 'hidung merah', 'hidungnya merah'], reply: 'Rudolph selalu paling depan. Hidungnya bersinar paling terang saat berkabut, atau kalau ada yang menyisakan wortel untuknya.' },
      { ask: 'Rusa Santa makan apa?', words: ['rusa ', 'rusanya', 'rusamu', 'reindeer', 'dasher', 'dancer', 'prancer', 'vixen', 'comet', 'cupid', 'donner', 'blitzen'], reply: 'Lumut, rumput kering, dan banyak sekali wortel. Rudolph memilih yang paling renyah, sisanya buat Vixen.' },
      { ask: 'Kok Santa muat di cerobong asap?', words: ['cerobong', 'perapian', 'masuk rumah', 'masuk ke rumah', 'masuk ke dalam', 'masuknya', 'lewat mana', 'kunci'], reply: 'Santa tarik napas, membayangkan badan setipis kertas, lalu goyang sedikit. Kalau tidak ada cerobong, Santa punya kunci ajaib. Kunci itu bisa membuka satu pintu, setahun sekali.' },
      { ask: 'Apa aku ada di daftar anak baik?', words: ['daftar', 'anak baik', 'anak yang baik', 'nakal', 'bandel', 'aku baik', 'saya baik', 'sudah baik', 'udah baik', 'berbuat baik'], reply: 'Daftarnya dibuka sampai malam Natal, {name}. Satu kebaikan hari ini selalu dihitung. Kamu bisa mencari namamu di daftar anak baik.' },
      { ask: 'Apa kerja para kurcaci sepanjang tahun?', words: ['kurcaci', 'elf', 'elves', 'peri ', 'bengkel', 'pembantu santa', 'asisten santa'], reply: 'Dari Januari sampai November mereka membuat mainan. Bulan Desember mereka membungkus kado. Tanggal 26 Desember mereka tidur sebelas jam, dan tidak ada yang boleh bersenandung.' },
      { ask: 'Kue apa yang paling Santa suka?', words: ['kue', 'biskuit', 'cookie', 'nastar', 'susu ', 'makan', 'lapar', 'laper', 'cokelat', 'coklat', 'permen', 'minum', 'camilan', 'cemilan'], reply: 'Kue apa pun buatanmu. Kalau kamu bertanya demi seorang teman, jawabannya nastar. Dan satu wortel untuk tim Santa, ya.' },
      { ask: 'Umur Santa berapa?', words: ['umur', 'berapa tahun', 'usia', 'ulang tahun', 'ultah', 'lahir'], reply: 'Setelah beberapa ratus, Santa berhenti menghitung. Nyonya Claus membuat satu kue, lalu menancapkan lilin sebanyak yang muat.' },
      { ask: 'Siapa itu Nyonya Claus?', words: ['nyonya', 'istri', 'mrs ', 'bu claus', 'bu santa', 'ibu santa', 'menikah', 'nikah'], reply: 'Istri Santa. Dia yang merencanakan rute, memeriksa cuaca, dan memperbaiki kereta salju. Santa cuma memegang tali kekang sambil bilang ho ho ho.' },
      { words: ['hadiah', 'kado', 'mainan', 'aku mau ', 'saya mau ', 'mau minta', 'mau punya', 'ingin', 'kepingin', 'pengen', 'pengin', 'pingin', 'minta', 'bawa', 'kasih aku', 'kasih saya', 'dikasih', 'permintaan', 'boneka', 'sepeda', 'lego', 'robot'], reply: 'Tulis di surat saja, supaya tidak terselip di bawah meja Santa. Kertasnya ada di menu Buat. Satu permintaan besar, ditambah satu harapan untuk orang lain, itu paling pas.' },
      { words: ['kapan', 'datang', 'dateng', 'tiba ', 'tengah malam', 'malam natal', 'jam berapa', 'pukul berapa', 'berapa hari lagi', 'berapa lama lagi'], reply: 'Lewat tengah malam, setelah semua orang tidur. Di malam Natal kamu bisa mengikuti kereta Santa di peta.' },
      { ask: 'Seperti apa Kutub Utara itu?', words: ['kutub utara', 'tinggal di mana', 'tinggal dimana', 'rumah santa', 'rumahnya', 'dingin', 'cuaca', 'salju', 'bersalju'], reply: 'Putih, sunyi, dan harum kayu manis. Di bulan Desember matahari tidak terbit sama sekali, jadi kami menggantung lentera di mana-mana.' },
      { words: ['terima kasih', 'terimakasih', 'makasih', 'makasi ', 'trims', 'thank'], reply: 'Sama-sama, {name}. Ucapan terima kasih selalu sampai ke Kutub Utara.' },
      { words: ['sayang santa', 'sayang kamu', 'sayang sama', 'sayang banget', 'cinta santa', 'suka santa', 'suka sama santa', 'love you'], reply: 'Wah, janggut Santa sampai terasa hangat. Terima kasih, {name}.' },
      { words: ['dadah', 'dah ', 'daah', 'bye ', 'babay', 'sampai jumpa', 'sampai nanti', 'sampai besok', 'selamat tinggal', 'selamat tidur'], reply: 'Sampai jumpa, {name}. Jaga diri baik-baik, dan saling menyayangi, ya.' },
      { words: ['halo', 'hallo', 'hai ', 'haii', 'hi ', 'hey ', 'hei ', 'helo', 'selamat pagi', 'selamat siang', 'selamat sore', 'selamat malam', 'assalam', 'apa kabar'], reply: 'Ho ho ho! Halo, {name}. Sini, duduk di dekat api. Kamu mau tanya apa?' },
    ],
  },

  niceList: {
    title: 'Daftar anak baik', who: 'Nama siapa yang mau dicari?', name: 'Namamu', firstName: 'Nama panggilan',
    what: 'Apa saja yang kamu lakukan hari ini?', look: 'Cari namaku',
    nice: 'Masuk daftar anak baik', nearly: 'Hampir masuk daftar anak baik',
    result: (n) => `${n} perbuatan baik hari ini. Santa sudah menggarisbawahi namamu.`,
    oneMore: 'Satu perbuatan baik lagi, pasti masuk.',
    deeds: [
      'Aku berbagi sesuatu yang sebenarnya ingin kusimpan',
      'Aku membantu tanpa disuruh',
      'Aku minta maaf dengan tulus',
      'Aku baik kepada teman yang tidak diajak main',
      'Aku bilang terima kasih hari ini',
      'Aku sudah sikat gigi',
    ],
    ideas: [
      'Buatkan gambar untuk seseorang.',
      'Tanyakan apa yang bisa kamu bantu di rumah.',
      'Biarkan orang lain duluan hari ini.',
      'Bilang ke temanmu kenapa kamu senang bermain dengannya.',
    ],
  },

  // ---- the sleigh on the map
  tracker: {
    title: 'Ikuti kereta Santa', practice: 'Latihan terbang',
    mapHome: 'Peta. Santa ada di Kutub Utara', mapTo: (stop) => `Peta. Santa sedang menuju ${stop}`, home: 'rumah',
    atPole: 'Santa ada di Kutub Utara', next: (stop) => `Berikutnya: ${stop}`, heading: 'Dalam perjalanan pulang',
    left: (stop) => `Baru saja dari ${stop}`, tookOff: 'Baru lepas landas',
    visited: 'Sudah disinggahi', of: (n, all) => `${n} dari ${all}`,
    near: (stop) => `Dekat sini (${stop})`,
    prev: 'Perhentian sebelumnya', pause: 'Jeda', play: 'Putar', forward: 'Perhentian berikutnya', now: 'Ke saat ini', watch: 'Lihat latihan terbang',
  },
  stops: [
    'Kiritimati', 'Auckland', 'Suva', 'Sydney', 'Melbourne', 'Brisbane', 'Tokyo', 'Seoul', 'Manila', 'Perth', 'Singapura',
    'Jakarta', 'Bangkok', 'Dhaka', 'Kolkata', 'Delhi', 'Lahore', 'Karachi', 'Dubai', 'Riyadh', 'Nairobi', 'Istanbul',
    'Rovaniemi', 'Athena', 'Kairo', 'Cape Town', 'Lagos', 'Roma', 'Berlin', 'Paris', 'Madrid', 'London', 'Dublin',
    'Reykjavik', 'Accra', 'Praia', 'Nuuk', 'Rio de Janeiro', 'Buenos Aires', 'Caracas', 'Halifax', 'New York', 'Toronto',
    'Miami', 'Lima', 'Kota Guatemala', 'Kota Meksiko', 'Chicago', 'Denver', 'Vancouver', 'Los Angeles', 'Anchorage', 'Honolulu',
  ],

  ttt: {
    easy: 'Mudah', medium: 'Sedang', hard: 'Sulit', you: 'Kamu',
    again: 'Main lagi', restart: 'Ulang dari awal',
    won: 'Kamu mengalahkan Santa', lost: 'Kali ini Santa menang', draw: 'Kali ini seri', yourTurn: 'Giliranmu', thinking: 'Santa sedang berpikir',
    square: (row, col) => (row === 1 && col === 1 ? 'tepat di tengah' : `${['atas', 'tengah', 'bawah'][row]} ${['kiri', 'tengah', 'kanan'][col]}`),
    empty: 'kosong',
  },

  quiz: {
    question: (n, of) => `Pertanyaan ${n} dari ${of}`, next: 'Pertanyaan berikutnya', score: 'Lihat nilaimu', again: 'Main lagi',
    result: (n, of) => `${n} dari ${of}`,
    all: 'Benar semua. Santa ingin kamu masuk timnya', most: 'Para kurcaci kagum', few: 'Sekarang kamu tahu delapan hal baru tentang Natal',
    right: 'Betul sekali', answer: (a) => `Jawabannya: ${a}`,
    isRight: (a) => `${a}, jawaban benar`, isWrong: (a) => `${a}, bukan yang ini`,
    list: [
      { q: 'Rusa kutub mana yang hidungnya merah?', a: ['Rudolph', 'Comet', 'Blitzen'], why: 'Ia pertama kali muncul di buku cerita karya Robert L. May tahun 1939.' },
      { q: 'Ada berapa rusa yang menarik kereta Santa, termasuk Rudolph?', a: ['Sembilan', 'Tujuh', 'Dua belas'], why: 'Delapan dari puisi lama, ditambah Rudolph.' },
      { q: 'Negara mana yang memberi London pohon Natal di Trafalgar Square?', a: ['Norwegia', 'Kanada', 'Jerman'], why: 'Oslo mengirim satu pohon setiap tahun sejak 1947.' },
      { q: 'Biasanya kepingan salju punya berapa ujung?', a: ['Enam', 'Lima', 'Delapan'], why: 'Air membeku menjadi kristal bersegi enam.' },
      { q: 'Di Inggris ada “Christmas cracker”, gulungan kertas yang ditarik sampai meletup. Apa isinya?', a: ['Mahkota kertas dan lelucon', 'Lilin', 'Wortel'], why: 'Seorang pembuat permen di London menciptakannya pada tahun 1840-an.' },
      { q: 'Di lagu “The Twelve Days of Christmas”, burung apa yang ada di pohon pir?', a: ['Partridge, sepupu puyuh', 'Tekukur, sepupu merpati', 'Angsa, sepupu bebek'], why: 'Burung partridge datang pada hari pertama.' },
      { q: 'Siapa yang mencuri Natal di buku karya Dr. Seuss?', a: ['Grinch', 'Scrooge', 'Jack Frost'], why: 'Pada akhir cerita, ia mengembalikan semuanya.' },
      { q: 'Di negara mana banyak orang makan ayam goreng saat Natal?', a: ['Jepang', 'Norwegia', 'Peru'], why: 'Di sana ayam goreng jadi menu Natal favorit sejak tahun 1970-an.' },
      { q: 'Di lagu “Frosty the Snowman”, hidung Frosty terbuat dari apa?', a: ['Kancing', 'Wortel', 'Ceri'], why: 'Di lagunya, ia punya pipa dari tongkol jagung dan hidung dari kancing.' },
      { q: 'Saat Natal, Australia sedang musim apa?', a: ['Musim panas', 'Musim dingin', 'Musim semi'], why: 'Di selatan khatulistiwa, musimnya terbalik dengan di utara.' },
      { q: 'Di beberapa negara, orang berciuman di bawah tanaman apa saat Natal?', a: ['Mistletoe', 'Holly', 'Ivy'], why: 'Mistletoe tumbuh tinggi di dahan pohon lain.' },
      { q: 'Bunga apa yang di banyak negara disebut bintang Natal?', a: ['Kastuba', 'Tulip', 'Mawar'], why: 'Asalnya dari Meksiko, dan bagian merahnya ternyata daun.' },
      { q: 'Apa warna mata rusa kutub di musim dingin?', a: ['Biru', 'Emas', 'Hijau'], why: 'Warnanya berubah dari emas ke biru supaya lebih jelas melihat dalam gelap.' },
      { q: 'Kota mana di Finlandia yang menyebut dirinya rumah resmi Santa?', a: ['Rovaniemi', 'Helsinki', 'Turku'], why: 'Letaknya hampir tepat di Lingkar Arktik.' },
      { q: 'Di Belanda, Sinterklaas datang naik kuda. Apa yang disiapkan anak-anak untuknya?', a: ['Sepatu', 'Topi', 'Sendok'], why: 'Sering kali diisi wortel untuk kudanya.' },
      { q: 'Apa sebutan untuk tanggal 26 Desember di Inggris?', a: ['Boxing Day', 'Bonfire Day', 'Pancake Day'], why: 'Namanya mungkin berasal dari kotak, atau “box”, yang dulu diberikan kepada para pekerja.' },
      { q: 'Balet mana yang punya tokoh Peri Gula?', a: ['The Nutcracker', 'Swan Lake', 'Cinderella'], why: 'Balet karya Tchaikovsky ini pertama kali dipentaskan tahun 1892.' },
      { q: 'Bagian tubuh rusa kutub mana yang lepas lalu tumbuh lagi setiap tahun?', a: ['Tanduk', 'Ekor', 'Kuku'], why: 'Rusa betina biasanya tetap bertanduk sepanjang musim dingin.' },
      { q: 'Lagu apa yang dalam bahasa Inggris dimulai dengan “Dashing through the snow”?', a: ['Jingle Bells', 'Malam Kudus', 'Deck the Halls'], why: 'Lagu ini terbit tahun 1857 dengan judul “One Horse Open Sleigh”.' },
      { q: 'Siapa bos Bob Cratchit di cerita “A Christmas Carol”?', a: ['Ebenezer Scrooge', 'Jacob Marley', 'Tiny Tim'], why: 'Setelah semalam bersama para hantu, ia jadi bos yang jauh lebih baik.' },
    ],
  },

  stories: {
    read: 'Biar Santa yang baca', stop: 'Berhenti membaca',
    list: [
      { title: 'Lentera paling kecil', note: 'Badai, dan satu titik kuning mungil', text: [
        'Di ujung Kutub Utara, melewati bengkel mainan dan melewati kandang rusa, ada sebuah tiang dengan satu lentera. Itulah lentera paling kecil di seluruh desa.',
        'Semua lentera lain punya tugas penting. Ada yang menerangi kereta salju. Ada yang menerangi dapur. Ada yang menerangi meja panjang tempat para kurcaci membungkus kado. Lentera paling kecil hanya menerangi salju.',
        'Pada malam Natal, badai turun dari pegunungan. Angin bertiup begitu kencang sampai lentera-lentera besar padam satu per satu. Lentera kereta salju. Lentera dapur. Lentera meja panjang. Wus, wus, wus.',
        'Jauh di atas, Santa melihat ke bawah, dan semuanya putih. Tidak ada desa. Tidak ada kandang. Tidak ada jalan pulang.',
        'Lalu Rudolph mendengus. Jauh di bawah, di balik tiang yang tidak terjangkau angin, ada satu titik kuning mungil.',
        '“Itu dia,” kata Santa. “Itu rumah kita.”',
        'Mereka turun perlahan-lahan, tepat di samping tiang itu. Santa melepas sarung tangannya dan menghangatkan kaca kecil itu dengan tangannya.',
        'Sejak saat itu, setiap tahun sebelum kereta salju berangkat, selalu ada yang berjalan melewati kandang untuk menyalakan lentera paling kecil lebih dulu.',
      ] },
      { title: 'Satu sarung tangan merah', note: 'Sampai hari Selasa, Nadia punya dua', text: [
        'Sampai hari Selasa, Nadia punya dua sarung tangan merah. Hari Rabu, tinggal satu.',
        'Ia mencari di bawah bangku halte bus. Ia mencari di tudung jaketnya. Ia bahkan mencari di dalam kulkas, siapa tahu.',
        'Hari Kamis turun salju, jadi ia memakai sarung tangan yang satu itu dan menyimpan tangan lainnya di dalam saku.',
        'Sore itu ia melihat seorang anak laki-laki di halte bus. Anak itu sama sekali tidak punya sarung tangan, dan ia meniup-niup jarinya.',
        'Nadia berpikir selama satu menit penuh. Lalu ia memberikan sarung tangan merahnya. “Pakai bergantian,” katanya. “Tangan kiri dulu, lalu tangan kanan. Pasti berhasil.”',
        'Hari Jumat ada paket di depan pintu rumahnya. Tidak ada namanya, hanya ada prangko bergambar kereta salju mungil.',
        'Di dalamnya ada tiga sarung tangan merah, dan selembar surat dengan tulisan yang meliuk-liuk. Isinya, “Satu untuk mengganti yang hilang. Satu untuk mengganti yang kamu berikan. Dan satu cadangan, karena aku tahu bagaimana biasanya.”',
      ] },
      { title: 'Kurcaci yang tidak bisa membungkus kado', note: 'Sudut yang benjol, dan ide yang bagus', text: [
        'Pim adalah kurcaci yang teliti, kurcaci yang ceria, dan pembungkus kado paling payah di seluruh bengkel mainan.',
        'Sudut bungkusannya benjol-benjol. Pitanya selalu lepas. Pernah ia membungkus teko, dan hasilnya tetap persis seperti teko, hanya saja tekonya cemberut.',
        '“Tidak apa-apa,” kata kurcaci lain dengan ramah, lalu mereka memberinya tugas menyapu sisa-sisa kertas.',
        'Pim menyapu potongan kertas merah, potongan kertas emas, dan potongan kertas bergambar pohon kecil. Sayang sekali kalau dibuang. Jadi setiap malam ia menempelkan beberapa potong menjadi satu.',
        'Pada malam terakhir sebelum Natal, kertas kadonya habis. Masih ada satu kado di meja panjang, dan itu kado yang paling besar.',
        'Semua memandangi gulungan yang kosong. Pim diam-diam pergi ke lemarinya, lalu kembali membawa selembar kertas selebar layar kapal, terbuat dari seribu potongan mungil.',
        'Perlu enam kurcaci untuk melipatnya. Sudutnya benjol-benjol. Pitanya lepas dua kali. Itulah kado terindah yang pernah dilihat siapa pun.',
        'Sekarang ada satu pekerjaan baru di bengkel mainan. Namanya Pim, dan itulah pekerjaan yang paling hebat.',
      ] },
      { title: 'Surat tanpa alamat', note: 'Bagaimana surat menemukan jalannya?', text: [
        'Kantor pos Kutub Utara buka pukul enam. Pukul enam lewat satu menit, sepucuk surat jatuh dari lubang pos, dan di bagian depannya tidak ada tulisan apa-apa.',
        'Tidak ada nama. Tidak ada nama jalan. Hanya ada satu noda, yang mungkin saja selai.',
        'Kepala kantor pos, seekor burung puffin yang sudah sangat tua, membolak-balik surat itu tiga kali. “Kita tidak bisa mengantar surat yang tidak untuk siapa-siapa,” katanya, lalu ia membukanya.',
        'Isinya, “Halo, siapa pun kamu. Kabarku baik. Aku cuma ingin tahu apakah ada orang di sana.”',
        'Burung puffin itu duduk. Lalu ia mengambil pena terbaiknya dan menulis, “Halo, kamu. Ada, kok.”',
        'Ia tidak tahu harus mengirimnya ke mana. Jadi ia membuat seratus salinan dan memasukkan satu ke setiap kantong surat, ke segala penjuru.',
        'Itulah sebabnya, kalau kamu perhatikan baik-baik bagian bawah kartu Natal, di bawah semua nama, kadang-kadang ada noda kecil yang mirip selai.',
      ] },
    ],
  },

  wishes: {
    copy: 'Salin', copied: 'Tersalin', share: 'Bagikan',
    groups: [
      { label: 'Keluarga', lines: [
        'Rumah adalah tempat kita menggosongkan kue bersama.',
        'Meja yang sama, lelucon yang sama, hari paling indah.',
        'Aku cuma ingin satu hal: semua berkumpul di satu ruangan.',
        'Semoga harimu ramai, hangat, dan penuh sisa makanan enak.',
        'Dari rumah kami yang berantakan ke rumahmu, Selamat Natal.',
        'Terima kasih sudah membuat setiap tahun terasa ajaib.',
      ] },
      { label: 'Sahabat', lines: [
        'Kamu bagian terbaik dari setiap tahun.',
        'Semoga lampu Natalmu tidak kusut tahun ini.',
        'Semoga banyak tidur siang, banyak camilan, tanpa alarm.',
        'Setahun lagi bersamamu. Itu kado paling bagus.',
        'Selamat Natal dari si biang onar kesayanganmu.',
        'Sisakan satu kursi dan nastar terakhir buat aku.',
      ] },
      { label: 'Yang jauh', lines: [
        'Jaraknya jauh, tapi pelukannya sudah di jalan.',
        'Malam ini bintang kita sama. Coba lambaikan tangan.',
        'Tempatmu di dekat pohon Natal masih kami jaga.',
        'Tahun depan, di sofa yang sama lagi.',
        'Kami kangen hari ini, dan menyisihkan sepiring untukmu.',
      ] },
      { label: 'Tahun Baru', lines: [
        'Untuk hari-hari kecil yang indah, semoga banyak sekali.',
        'Kalender baru, orang-orang tersayang yang sama.',
        'Semoga tahun yang baru ini lembut kepadamu.',
        'Pagi santai, kabar baik, hati hangat. Selamat Tahun Baru.',
      ] },
    ],
  },

  wallpapers: {
    one: (n) => `Wallpaper ke-${n}`, preview: 'Pratinjau wallpaper', working: 'Sebentar', set: 'Jadikan wallpaper',
    failed: 'Belum berhasil',
  },

  // ---- making a card
  editor: {
    failed: 'Desain ini tidak bisa dibuka.', goBack: 'Kembali', opening: 'Membuka desain',
    start: 'Salam sayang dari kami semua',
    leave: 'Keluar tanpa menyimpan?', leaveNote: 'Perubahan akan hilang.', keepEditing: 'Lanjut mengedit', leaveYes: 'Keluar',
    cameraOff: 'Kamera dimatikan', cameraOffNote: 'Izinkan kamera untuk aplikasi ini di pengaturan perangkat, atau pilih foto saja.',
    badPhoto: 'Foto itu tidak bisa dibuka', badPhotoNote: 'Silakan coba foto lain.',
    needPhoto: 'Tambahkan foto dulu', needPhotoNote: 'Desain ini punya tempat untuk foto.', notNow: 'Nanti saja', choose: 'Pilih foto',
    notSaved: 'Kartu belum tersimpan', notSavedNote: 'Mungkin ruang di perangkat sudah penuh. Tidak ada yang hilang dari kartu ini, jadi silakan coba lagi.',
    save: 'Simpan', saving: 'Menyimpan',
    letter: 'Surat', photoCard: 'Kartu foto', card: 'Kartu',
    tools: { photo: 'Foto', letter: 'Surat', message: 'Pesan', filter: 'Filter', stickers: 'Stiker', text: 'Teks', design: 'Desain' },
    canvas: 'Kartu buatanmu', canvasSelected: 'Kartu buatanmu. Satu hiasan sedang dipilih',
    move: { left: 'Geser ke kiri', right: 'Geser ke kanan', up: 'Geser ke atas', down: 'Geser ke bawah' },
    edit: 'Edit teks', smaller: 'Perkecil', larger: 'Perbesar', turnLeft: 'Putar ke kiri', turnRight: 'Putar ke kanan', mirror: 'Cerminkan',
    front: 'Bawa ke depan', remove: 'Hapus', done: 'Sudah selesai', otherPhoto: 'Pilih foto lain', takePhoto: 'Ambil foto',
    packs: { decor: 'Hiasan', words: 'Kata-kata', dress: 'Dandan', fun: 'Lucu' },
    sticker: (pack, n) => `${pack}, stiker ${n}`,
    design: (n) => `Desain ${n}`,
    filters: { none: 'Asli', fire: 'Perapian', frost: 'Beku', rosy: 'Merona', album: 'Album', cocoa: 'Kakao', coal: 'Arang', bright: 'Cerah' },
  },
  // ---- writing on a card
  sheet: {
    letter: 'Suratmu', message: 'Pesanmu', text: 'Teks',
    close: 'Tutup tanpa mengubah', done: 'Selesai', write: 'Tulis di sini', lettering: 'Jenis huruf', ink: 'Tinta', from: 'Mulai dari',
    toSanta: 'Surat untuk Santa', fromSanta: 'Balasan dari Santa',
    inks: { navy: 'Biru tua', white: 'Putih', red: 'Merah', green: 'Hijau', gold: 'Emas', blue: 'Biru', brown: 'Cokelat' },
  },
  letters: {
    toSanta: 'Halo Santa,\n\nNamaku {name} dan aku tinggal di {town}.\n\nTahun ini aku \n\nUntuk Natal aku ingin \n\nDan untuk orang lain aku berharap \n\nSalam untuk para rusa, ya.\n\nSalam sayang, {name}',
    fromSanta: 'Halo {name},\n\nSuratmu tiba di Kutub Utara tadi pagi, ujungnya agak beku. Santa membacanya dua kali.\n\nPara kurcaci sedang sibuk, para rusa sedang berlatih mendarat, dan {town} sudah ditandai dengan jarum merah di peta Santa.\n\nSaling menjaga, ya, dan biarkan lampu teras menyala.\n\nSalam sayang,\nSanta',
  },

  // ---- a saved card
  view: {
    deleted: 'Yang ini sudah dihapus.', ready: 'Siap dikirim', picture: 'Gambar yang disimpan',
    delete: 'Hapus', deleteAsk: 'Hapus yang ini?', deleteNote: 'Ini akan hilang dari aplikasi. Salinan di galeri tetap ada.', keep: 'Simpan saja',
    noAccess: 'Tidak ada akses ke foto', noAccessNote: 'Izinkan untuk aplikasi ini di pengaturan perangkat.',
    send: 'Kirim', gallery: 'Simpan ke galeri', inGallery: 'Ada di galeri', wallpaper: 'Wallpaper',
  },

  settings: {
    title: 'Pengaturan', language: 'Bahasa',
    name: 'Nama anak', firstName: 'Nama panggilan', town: 'Tempat tinggal', townHint: 'Kota atau desa', note: 'Dipakai di telepon, obrolan, dan surat. Tidak pernah keluar dari perangkat ini',
    voice: 'Suara Santa', voiceNote: 'Santa berbicara dengan suara pembaca bawaan perangkat, jadi bunyinya sedikit berbeda di setiap perangkat. Kalau tidak terdengar apa-apa, besarkan volume media.',
    hear: 'Dengarkan', sample: 'Ho ho ho! Halo {name}, ini Santa.',
    parents: 'Untuk orang tua',
    parentsNote: 'Semua ucapan Santa di telepon dan obrolan sudah ditulis sebelumnya. Tidak ada orang di ujung sana, dan apa pun yang diketik, diucapkan, atau difoto anak tidak dikirim ke mana pun. Gambar hanya keluar dari perangkat kalau dibagikan sendiri.',
    adsNote: 'Aplikasi ini menampilkan beberapa iklan dari Google. Iklannya diatur agar cocok untuk anak-anak dan tidak dipilih berdasarkan minat anak. Untuk mengirim iklan, Google menerima data tentang perangkat, misalnya alamat internetnya. Iklan layar penuh tidak pernah memotong telepon dari Santa.',
    thanks: 'Terima kasih kepada', thanksNote: 'Tabler Icons, lisensi MIT. Bentuk peta oleh Natural Earth, domain publik. Huruf dari Google Fonts, SIL Open Font License.',
    version: (v) => `Versi ${v}`,
  },
};
