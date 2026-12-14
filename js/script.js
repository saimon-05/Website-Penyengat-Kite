function jalankanAplikasi() {
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatRupiah = (angka) => 'Rp' + angka.toLocaleString('id-ID');

  // 1. Navigasi Mobile (Hamburger Menu pada layar < 768px)
  const tombolMenu = document.getElementById('tombol-menu');
  const menuNav = document.getElementById('menu-nav');
  if (tombolMenu && menuNav) {
    const aturMenu = (buka) => {
      menuNav.classList.toggle('tampil', buka);
      tombolMenu.setAttribute('aria-expanded', String(buka));
      tombolMenu.setAttribute('aria-label', buka ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    };
    tombolMenu.addEventListener('click', () => aturMenu(!menuNav.classList.contains('tampil')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuNav.classList.contains('tampil')) {
        aturMenu(false);
        tombolMenu.focus();
      }
    });
  }

  // 2. Hero Interaktif pada Halaman Beranda (index.html)
  const slideHero = [
    {
      judul: 'Warisan Sejarah, Budaya, dan Religi Melayu Kesultanan Riau-Lingga',
      sub: 'Media informasi awal yang menyatukan panduan 7 situs bersejarah, literasi budaya Melayu, 5 produk kuliner lokal, serta mekanisme penyeberangan pompong untuk membantu persiapan kunjungan ke Pulau Penyengat.',
      img: 'assets/images/masjid-raya.jpeg',
      alt: 'Masjid Raya Sultan Riau di Pulau Penyengat',
      p: '25%'
    },
    {
      judul: 'Tujuh Situs Bersejarah dan Cagar Budaya Pulau Penyengat',
      sub: 'Menghimpun Masjid Raya Sultan Riau, Gedung Tabib Kerajaan, Gedung Tengku Bilik, Balai Adat Melayu, serta makam Raja Haji Fisabilillah, Raja Ali Haji, dan Engku Putri.',
      img: 'assets/images/gedung-tabib.jpeg',
      alt: 'Gedung Tabib Kerajaan di Pulau Penyengat',
      p: '50%'
    },
    {
      judul: 'Lima Produk Kuliner dan Oleh-Oleh Khas Masyarakat Lokal',
      sub: 'Memuat rincian kemasan dan harga hasil wawancara lapangan untuk produk Air Dohot, kue tradisional Deram-deram, Serundeng Ikan , Sambal Lumat, dan otak-otak',
      img: 'assets/images/kue-deram-deram.jpeg',
      alt: 'Stan kuliner dan oleh-oleh khas Pulau Penyengat',
      p: '75%'
    },
    {
      judul: 'Transportasi Pompong Sistem Antrean Tanpa Jadwal Tetap',
      sub: 'Penumpang umum berangkat dengan sistem antrean berkapasitas maksimal 15 orang (estimasi tunggu 30 sampai 60 menit) bertarif Rp10.000/orang, disertai opsi kapal khusus pelajar dan charter kapal.',
      img: 'assets/images/pompong.jpeg',
      alt: 'Deretan perahu pompong di dermaga Pulau Penyengat',
      p: '100%'
    }
  ];

  const tombolSlide = document.querySelectorAll('.rel button[data-slide]');
  const gambarHero = document.getElementById('gambar-hero');
  const heroJudul = document.getElementById('hero-judul');
  const heroSub = document.getElementById('hero-sub');
  const isiProgres = document.getElementById('isi-progres');

  if (tombolSlide.length && gambarHero && heroJudul && heroSub) {
    let giliran = 0;

    const tampilkanSlide = (indeks) => {
      const data = slideHero[indeks];
      if (!data) return;
      const nomor = ++giliran;
      tombolSlide.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === indeks)));
      heroJudul.textContent = data.judul;
      heroSub.textContent = data.sub;
      if (isiProgres) isiProgres.style.width = data.p;

      const tukarFoto = () => {
        if (nomor !== giliran) return;
        const selesai = () => { if (nomor === giliran) gambarHero.classList.remove('ganti'); };
        gambarHero.addEventListener('load', selesai, { once: true });
        gambarHero.addEventListener('error', selesai, { once: true });
        gambarHero.alt = data.alt;
        if (gambarHero.getAttribute('src') === data.img) selesai();
        else gambarHero.src = data.img;
      };

      if (kurangiGerak) {
        tukarFoto();
        return;
      }
      gambarHero.classList.add('ganti');
      setTimeout(tukarFoto, 300);
    };

    tombolSlide.forEach((btn) => {
      btn.addEventListener('click', () => tampilkanSlide(Number(btn.dataset.slide)));
    });
  }

  // 3. Komponen Interaktif Gurindam Dua Belas (index.html)
  const daftarGurindam = [
    ['Barang siapa tiada memegang agama,', 'Sekali-kali tiada boleh dibilangkan nama.', 'Agama merupakan pegangan hidup dan pondasi utama kehormatan serta jati diri manusia.'],
    ['Barang siapa mengenal yang empat,', 'Maka ia itulah orang yang ma\'rifat.', 'Mengenal empat sendi ilmu agama (syariat, tarikat, hakikat, dan makrifat) menjadikan seseorang arif.'],
    ['Apabila terpelihara lidah,', 'Niscaya dapat daripadanya faedah.', 'Menjaga tutur kata dan panca indera mendatangkan manfaat serta mencegah perselisihan.'],
    ['Hati itu kerajaan di dalam tubuh,', 'Jikalau zalim segala anggota pun roboh.', 'Hati adalah pusat kendali diri; apabila hati bersih maka baik pula perilaku seluruh anggota tubuh.'],
    ['Jika hendak mengenal orang yang berilmu,', 'Bertanya dan belajar tiadalah jemu.', 'Orang berilmu selalu rendah hati, gemar bertanya, dan tidak pernah jemu menuntut ilmu.'],
    ['Cahari olehmu akan sahabat,', 'Yang boleh dijadikan obat.', 'Pilihlah sahabat sejati yang tulus memberi nasihat kebaikan di kala suka maupun duka.'],
    ['Apabila banyak berkata-kata,', 'Di situlah jalan masuk dusta.', 'Terlalu banyak berbicara tanpa dipikirkan dapat menjerumuskan seseorang pada kebohongan.'],
    ['Barang siapa khianat akan dirinya,', 'Apalagi kepada lainnya.', 'Orang yang tidak jujur pada diri sendiri tidak dapat dipercaya menjaga amanah orang lain.'],
    ['Tahu pekerjaan tak baik, tetapi dikerjakan,', 'Bukannya manusia yaituiah syaitan.', 'Mengetahui perbuatan buruk namun tetap melakukannya adalah sifat tercela yang menjauhkan dari kemuliaan.'],
    ['Dengan bapa jangan durhaka,', 'Supaya Allah tidak murka.', 'Berbakti serta memuliakan kedua orang tua merupakan kewajiban utama agar memperoleh rida Tuhan.'],
    ['Hendaklah berjasa,', 'Kepada yang sebangsa.', 'Setiap insan hendaknya memberi manfaat bagi sesama bangsa dan menjauhi perangai tercela.'],
    ['Raja mufakat dengan menteri,', 'Seperti kebun berpagarkan duri.', 'Musyawarah dan kerja sama pemimpin dengan perangkatnya menjaga ketenteraman negeri.']
  ];

  const tombolLanjut = document.getElementById('tombol-gurindam');
  const tombolMundur = document.getElementById('tombol-sebelumnya');
  const pilihPasal = document.getElementById('pilih-pasal');
  if (tombolLanjut && pilihPasal) {
    let indeksPasal = 0;
    const tampilkanPasal = (n) => {
      indeksPasal = n;
      const [baris1, baris2, makna] = daftarGurindam[indeksPasal];
      document.getElementById('pasal-gurindam').textContent = 'Pasal ' + (indeksPasal + 1) + ' dari 12, Kutipan Pertama';
      document.getElementById('bait-gurindam').replaceChildren(
        document.createTextNode('\u201C' + baris1),
        document.createElement('br'),
        document.createTextNode(baris2 + '\u201D')
      );
      const elemenMakna = document.getElementById('makna-gurindam');
      const labelMakna = document.createElement('strong');
      labelMakna.textContent = 'Makna:';
      elemenMakna.replaceChildren(labelMakna, document.createTextNode(' ' + makna));
      pilihPasal.value = String(indeksPasal);
    };
    tombolLanjut.addEventListener('click', () => tampilkanPasal((indeksPasal + 1) % daftarGurindam.length));
    if (tombolMundur) {
      tombolMundur.addEventListener('click', () => tampilkanPasal((indeksPasal - 1 + daftarGurindam.length) % daftarGurindam.length));
    }
    pilihPasal.addEventListener('change', () => tampilkanPasal(Number(pilihPasal.value)));
  }

  // 4. Pencarian Real-Time & Filter 5 Kategori (destinasi.html)
  const kartuItem = document.querySelectorAll('.kartu-item');
  if (kartuItem.length) {
    const tombolFilter = document.querySelectorAll('.filter button[data-kategori]');
    const statusFilter = document.getElementById('status-filter');
    const kotakKosong = document.getElementById('kosong-filter');
    const pesanKosong = document.getElementById('pesan-kosong');
    const resetFilter = document.getElementById('reset-filter');
    const inputCari = document.getElementById('input-cari');
    const formCari = document.getElementById('form-cari');
    const totalEntri = kartuItem.length;
    let kategoriAktif = 'semua';

    const saringKatalog = () => {
      const kataKunciAsli = inputCari ? inputCari.value.trim() : '';
      const kataKunci = kataKunciAsli.toLowerCase();
      let jumlahTampil = 0;

      kartuItem.forEach((kartu) => {
        const cocokKategori = kategoriAktif === 'semua' || kartu.dataset.kategori === kategoriAktif;
        const cocokTeks = kataKunci === '' || kartu.textContent.toLowerCase().includes(kataKunci);
        const tampil = cocokKategori && cocokTeks;
        kartu.classList.toggle('sembunyi', !tampil);
        if (tampil) jumlahTampil++;
      });

      if (statusFilter) {
        statusFilter.textContent = 'Menampilkan ' + jumlahTampil + ' dari ' + totalEntri + ' entri katalog.';
      }
      if (kotakKosong && pesanKosong) {
        kotakKosong.classList.toggle('sembunyi', jumlahTampil > 0);
        if (jumlahTampil === 0) {
          pesanKosong.textContent = kataKunciAsli
            ? 'Tidak ditemukan destinasi atau kuliner untuk kata kunci "' + kataKunciAsli + '" pada kategori ini.'
            : 'Tidak ada entri pada kategori yang dipilih.';
        }
      }
    };

    const pilihKategori = (kategori) => {
      kategoriAktif = kategori;
      tombolFilter.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.kategori === kategori));
      });
      saringKatalog();
    };

    tombolFilter.forEach((btn) => {
      btn.addEventListener('click', () => pilihKategori(btn.dataset.kategori));
    });
    if (resetFilter) {
      resetFilter.addEventListener('click', () => {
        if (inputCari) inputCari.value = '';
        pilihKategori('semua');
      });
    }
    if (inputCari) inputCari.addEventListener('input', saringKatalog);
    if (formCari) formCari.addEventListener('submit', (e) => { e.preventDefault(); saringKatalog(); });

    const parameterUrl = new URLSearchParams(window.location.search);
    const kategoriUrl = parameterUrl.get('kategori');
    if (inputCari && parameterUrl.get('cari')) inputCari.value = parameterUrl.get('cari');
    if (kategoriUrl && Array.from(tombolFilter).some((b) => b.dataset.kategori === kategoriUrl)) {
      pilihKategori(kategoriUrl);
    } else {
      saringKatalog();
    }
  }

  // 5. Pop-up Modal Detail Destinasi & Kuliner (destinasi.html)
  const modal = document.getElementById('modal-detail');
  const tombolTutup = document.getElementById('tutup-modal');
  if (modal && tombolTutup) {
    let elemenPemicu = null;
    const setTeks = (id, nilai) => {
      const el = document.getElementById(id);
      if (el) el.textContent = nilai;
    };

    const bukaModal = (btn) => {
      const adalahKuliner = btn.dataset.tipe === 'kuliner';
      setTeks('lbl-1', adalahKuliner ? 'Deskripsi Produk' : 'Deskripsi Sejarah');
      setTeks('lbl-2', adalahKuliner ? 'Lokasi & Pilihan Kemasan' : 'Lokasi Situs');
      setTeks('lbl-3', 'Keterangan Sumber Data');

      const gambarModal = document.getElementById('modal-img');
      gambarModal.src = btn.dataset.img;
      gambarModal.alt = btn.dataset.judul;

      setTeks('modal-kat', btn.dataset.kat);
      setTeks('modal-judul', btn.dataset.judul);
      setTeks('val-1', btn.dataset.i1);
      setTeks('val-2', btn.dataset.i2);
      setTeks('val-3', btn.dataset.i3);
      setTeks('modal-desc', btn.dataset.desc);
      setTeks('modal-peringatan', adalahKuliner
        ? 'Catatan: Data harga dan kemasan merujuk pada wawancara lapangan kelompok (perlu konfirmasi langsung kepada penjual untuk ketersediaan dan harga terkini).'
        : 'Catatan Sumber: Deskripsi objek sejarah merujuk pada informasi dari situs resmi terkait cagar budaya Pulau Penyengat.');

      elemenPemicu = btn;
      modal.classList.add('tampil');
      document.body.style.overflow = 'hidden';
      tombolTutup.focus();
    };

    const tutupModal = () => {
      if (!modal.classList.contains('tampil')) return;
      modal.classList.remove('tampil');
      document.body.style.overflow = '';
      if (elemenPemicu) elemenPemicu.focus();
    };

    document.querySelectorAll('.tombol-detail').forEach((btn) => {
      btn.addEventListener('click', () => bukaModal(btn));
    });
    tombolTutup.addEventListener('click', tutupModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) tutupModal(); });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('tampil')) return;
      if (e.key === 'Escape') tutupModal();
      if (e.key === 'Tab') {
        e.preventDefault();
        tombolTutup.focus();
      }
    });
  }

  // 6. Kalkulator Simulasi Estimasi Biaya & Validasi Formulir Rencana Kunjungan (panduan.html)
  const hitungEstimasi = (opsi, nilaiJumlah) => {
    const harga = Number(opsi.dataset.harga);
    const perOrang = opsi.dataset.satuan === 'orang';
    const pengunjung = Number.isFinite(nilaiJumlah) && nilaiJumlah >= 1 ? Math.floor(nilaiJumlah) : 0;
    const jumlahKapal = pengunjung > 0 ? Math.ceil(pengunjung / 15) : 0;
    const total = perOrang ? harga * pengunjung : harga * jumlahKapal;
    return { harga, perOrang, pengunjung, jumlahKapal, total };
  };

  const selectHitung = document.getElementById('layanan-hitung');
  const inputHitung = document.getElementById('jumlah-hitung');
  if (selectHitung && inputHitung) {
    const perbaruiKalkulator = () => {
      const opsi = selectHitung.options[selectHitung.selectedIndex];
      const hasil = hitungEstimasi(opsi, Number(inputHitung.value));

      document.getElementById('tarif-satuan').textContent = formatRupiah(hasil.harga) + (hasil.perOrang ? ' / orang' : ' / kapal');
      document.getElementById('total-biaya').textContent = formatRupiah(hasil.total);

      if (hasil.pengunjung < 1) {
        document.getElementById('rincian-unit').textContent = '0 pengunjung';
        document.getElementById('info-hitung').textContent = 'Masukkan jumlah pengunjung minimal 1 orang untuk menghitung simulasi biaya.';
        return;
      }

      if (hasil.perOrang) {
        document.getElementById('rincian-unit').textContent = hasil.pengunjung + ' orang';
        const sumberTarif = opsi.value === 'reguler'
          ? 'Sumber: Dokumentasi Observasi Lapangan'
          : 'Sumber: Wawancara Pengemudi Pompong';
        document.getElementById('info-hitung').textContent =
          'Dihitung per orang untuk ' + hasil.pengunjung + ' pengunjung (' + sumberTarif + ').';
      } else {
        document.getElementById('rincian-unit').textContent = hasil.jumlahKapal + ' unit kapal (' + hasil.pengunjung + ' orang)';
        document.getElementById('info-hitung').textContent =
          'Tarif charter dihitung per unit kapal (kapasitas maks. 15 penumpang/kapal; Sumber: Wawancara Pengemudi Pompong).';
      }
    };

    selectHitung.addEventListener('change', perbaruiKalkulator);
    inputHitung.addEventListener('input', perbaruiKalkulator);
    perbaruiKalkulator();
  }

  const formKunjungan = document.getElementById('form-kunjungan');
  if (formKunjungan) {
    const aturPesanGalat = (idInput, idGalat, pesan) => {
      const elemenInput = document.getElementById(idInput);
      const elemenGalat = document.getElementById(idGalat);
      elemenGalat.textContent = pesan;
      if (pesan) elemenInput.setAttribute('aria-invalid', 'true');
      else elemenInput.removeAttribute('aria-invalid');
    };

    const tambahBarisRingkasan = (dl, label, isi) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = isi;
      dl.append(dt, dd);
    };

    formKunjungan.addEventListener('submit', (e) => {
      e.preventDefault();

      const nama = document.getElementById('nama').value.trim();
      const asal = document.getElementById('asal').value.trim();
      const nilaiTanggal = document.getElementById('tanggal').value;
      const nilaiJumlah = Number(document.getElementById('jumlah').value);
      const catatan = document.getElementById('catatan').value.trim();
      const selectLayanan = document.getElementById('layanan');
      const opsi = selectLayanan.options[selectLayanan.selectedIndex];

      const galatNama = nama ? '' : 'Nama pengunjung wajib diisi.';

      let galatTanggal = '';
      let objekTanggal = null;
      if (!nilaiTanggal) {
        galatTanggal = 'Tanggal rencana kunjungan wajib dipilih.';
      } else {
        const bagian = nilaiTanggal.split('-').map(Number);
        objekTanggal = new Date(bagian[0], bagian[1] - 1, bagian[2]);
        if (bagian.length !== 3 || Number.isNaN(objekTanggal.getTime())) {
          galatTanggal = 'Format tanggal rencana kunjungan tidak valid.';
        }
      }

      const galatJumlah = (!Number.isInteger(nilaiJumlah) || nilaiJumlah < 1)
        ? 'Jumlah pengunjung wajib diisi minimal 1 orang (bilangan bulat).'
        : '';

      aturPesanGalat('nama', 'err-nama', galatNama);
      aturPesanGalat('tanggal', 'err-tanggal', galatTanggal);
      aturPesanGalat('jumlah', 'err-jumlah', galatJumlah);

      const kartuHasil = document.getElementById('hasil-form');
      const galatPertama = [
        ['nama', galatNama],
        ['tanggal', galatTanggal],
        ['jumlah', galatJumlah]
      ].find((item) => item[1] !== '');

      if (galatPertama) {
        kartuHasil.classList.add('sembunyi');
        document.getElementById(galatPertama[0]).focus();
        return;
      }

      const hitungan = hitungEstimasi(opsi, nilaiJumlah);
      const tanggalTerformat = objekTanggal.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      const judulRingkasan = document.createElement('h4');
      judulRingkasan.textContent = 'Kartu Ringkasan Rencana Kunjungan';
      const daftarRingkasan = document.createElement('dl');

      tambahBarisRingkasan(daftarRingkasan, 'Nama Pengunjung', nama);
      tambahBarisRingkasan(daftarRingkasan, 'Asal Kota/Instansi', asal || 'Tidak dicantumkan');
      tambahBarisRingkasan(daftarRingkasan, 'Tanggal Kunjungan', tanggalTerformat);
      tambahBarisRingkasan(
        daftarRingkasan,
        'Layanan Pompong',
        opsi.dataset.nama + ' (' + formatRupiah(hitungan.harga) + (hitungan.perOrang ? ' / orang' : ' / kapal') + ')'
      );
      tambahBarisRingkasan(
        daftarRingkasan,
        'Jumlah Pengunjung',
        hitungan.perOrang
          ? hitungan.pengunjung + ' orang'
          : hitungan.pengunjung + ' orang (' + hitungan.jumlahKapal + ' unit kapal charter)'
      );
      tambahBarisRingkasan(
        daftarRingkasan,
        'Simulasi Biaya',
        formatRupiah(hitungan.total) + ' (simulasi estimasi, bukan bukti pembayaran)'
      );
      tambahBarisRingkasan(daftarRingkasan, 'Catatan Kunjungan', catatan || 'Tidak ada catatan khusus');

      kartuHasil.replaceChildren(judulRingkasan, daftarRingkasan);
      kartuHasil.classList.remove('sembunyi');
      kartuHasil.focus();
    });
  }

  // 8. Smooth Scroll Easing (0,4 detik) untuk Tautan Anchor
  const durasiScroll = 400;
  let idAnimasiScroll = null;

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const batalkanScroll = () => {
    if (idAnimasiScroll) {
      cancelAnimationFrame(idAnimasiScroll);
      idAnimasiScroll = null;
    }
  };

  window.addEventListener('wheel', batalkanScroll, { passive: true });
  window.addEventListener('touchstart', batalkanScroll, { passive: true });

  const gulirHalusKe = (targetEl) => {
    if (!targetEl) return;
    batalkanScroll();

    const posisiAwal = window.pageYOffset;
    const batasMaks = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const posisiTujuan = Math.min(Math.max(0, targetEl.getBoundingClientRect().top + posisiAwal), batasMaks);

    if (kurangiGerak || posisiAwal === posisiTujuan) {
      window.scrollTo({ top: posisiTujuan, behavior: 'instant' });
      return;
    }

    const selisih = posisiTujuan - posisiAwal;
    const waktuMulai = performance.now();

    const langkah = (waktuSekarang) => {
      const progres = Math.min((waktuSekarang - waktuMulai) / durasiScroll, 1);
      const posisi = posisiAwal + selisih * easeInOutCubic(progres);
      window.scrollTo({ top: posisi, behavior: 'instant' });

      if (progres < 1) {
        idAnimasiScroll = requestAnimationFrame(langkah);
      } else {
        idAnimasiScroll = null;
      }
    };

    idAnimasiScroll = requestAnimationFrame(langkah);
  };

  document.addEventListener('click', (e) => {
    const tautan = e.target.closest('a[href*="#"]');
    if (!tautan) return;

    const href = tautan.getAttribute('href');
    if (!href || href === '#') return;

    let urlTujuan;
    try {
      urlTujuan = new URL(tautan.href, window.location.href);
    } catch {
      return;
    }

    const halamanSama =
      urlTujuan.origin === window.location.origin &&
      urlTujuan.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '');

    if (!halamanSama || !urlTujuan.hash) return;

    const idTarget = decodeURIComponent(urlTujuan.hash.slice(1));
    const targetEl = document.getElementById(idTarget);
    if (!targetEl) return;

    e.preventDefault();
    gulirHalusKe(targetEl);
    if (history.pushState) {
      history.pushState(null, '', urlTujuan.hash);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', jalankanAplikasi);
} else {
  jalankanAplikasi();
}
