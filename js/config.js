/**
 * ╔══════════════════════════════════════════╗
 * ║       BIRTHDAY DINNER CONFIG FILE        ║
 * ║  Ubah semua konten di sini tanpa          ║
 * ║  menyentuh HTML / CSS / logika lain       ║
 * ╚══════════════════════════════════════════╝
 */

const CONFIG = {

  /* ─────────────────────────────────────────
     META
  ───────────────────────────────────────── */
  meta: {
    pageTitle: '🎂 Birthday Dinner Invitation',
    language: 'id',
  },

  /* ─────────────────────────────────────────
     HERO SECTION
  ───────────────────────────────────────── */
  hero: {
    envelopeHint: '✦ Hover untuk membuka ✦',
    title: 'Ada kejutan\nspesial untukmu 🎂',
    subtitle: 'Sebuah undangan istimewa di hari yang paling berarti…',
    scrollCta: '↓  Scroll ke bawah  ↓',
  },

  /* ─────────────────────────────────────────
     VALENTINE / YES-NO SECTION
     (pertanyaan utama & tombol interaktif)
  ───────────────────────────────────────── */
  valentine: {
    question: 'Muti Birthday?',
    subtext: 'Satu hari spesial dalam satu tahun…',
    btnYesLabel: 'Tentu saja! 🎉',
    btnNoLabel: 'Tidak…',
    // Pesan tombol "Tidak" saat diklik berulang kali
    noMessages: [
      'Tidak…',
      'Masa iya nolak?? 🎂',
      'Tapi aku sudah pesan mejanya! 😱',
      'Pikir lagi dong…',
      'Kue ulang tahunnya sudah jadi nih~ 🍰',
      'Yakin mau melewatkan ini? 🥺',
      'Oke aku tambah lilin satu lagi… 🕯️',
      'PLEASE, ini demi kamu! 🙏',
      'Fine… 😔 (tapi kuenya tetap ada)',
      'Baiklah kamu kalah 😄',
    ],
  },

  /* ─────────────────────────────────────────
     COUNTDOWN SECTION
  ───────────────────────────────────────── */
  countdown: {
    sectionLabel: '✦ Menghitung Hari ✦',
    title: 'Hari Ulang Tahunmu',
    subtitle: 'Hal menarik sudah menanti 🎂',
    // Format ISO: 'YYYY-MM-DDTHH:MM:SS'  ← ubah tanggal & jam di sini
    targetDatetime: '2026-02-25T19:00:00',
    passedMessage: '🎂 Selamat Ulang Tahun! Hari ini adalah harinya! 🎉',
    labels: {
      days: 'Hari',
      hours: 'Jam',
      minutes: 'Menit',
      seconds: 'Detik',
    },
  },

  /* ─────────────────────────────────────────
     INVITATION DETAIL SECTION
  ───────────────────────────────────────── */
  invitation: {
    ornament: '✶ ✦ ✶',
    title: 'Birthday Dinner',
    subtitle: 'Rayakan hari spesialmu dengan penuh kebahagiaan…',
    divider: '· ✦ ·',
    details: [
      { icon: '🎂', label: 'Acara', value: 'Birthday Date' },
      { icon: '📅', label: 'Tanggal', value: 'Rabu, 25 Februari 2026' },
      { icon: '⏰', label: 'Waktu', value: 'Pukul 19.00 WIB' },
      { icon: '📍', label: 'Lokasi', value: 'Tom Sushi - Braga - The Deli Bakes' },
      { icon: '👗', label: 'Dress Code', value: 'Coklat & Earth Tone' },
      { icon: '🎁', label: 'Catatan', value: 'Hadir saja sudah jadi hadiah terbaik' },
    ],
  },

  /* ─────────────────────────────────────────
     MAP SECTION
     Ganti embedUrl dengan Maps embed kamu sendiri
  ───────────────────────────────────────── */
  map: {
    sectionLabel: '✦ Lokasi Dinner ✦',
    title: 'Temukan kami di sini 📍',
    subtitle: 'TSM Bandung',
    overlayText: '📍 TSM, Kota Bandung',
    // Salin URL embed dari: Google Maps → Share → Embed a map
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7047097492623!2d107.63386517477034!3d-6.925857393073889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9c47568a3f7%3A0xda4a1fd60fc78778!2sTrans%20Studio%20Mall%20Bandung!5e0!3m2!1sen!2sid!4v1771090884576!5m2!1sen!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
  },

  /* ─────────────────────────────────────────
     RSVP SECTION
  ───────────────────────────────────────── */
  rsvp: {
    title: 'Konfirmasi Kehadiran',
    subtitle: 'Bantu kami mempersiapkan malam terbaikmu ✨',
    namePlaceholder: 'Nama kamu…',
    msgPlaceholder: 'Pesan & ucapan ulang tahun…',
    submitLabel: 'Konfirmasi Kehadiran 🎉',
    options: [
      { id: 'hadir', emoji: '🎉', label: 'Hadir' },
      { id: 'mungkin', emoji: '🤔', label: 'Mungkin' },
      { id: 'tidak', emoji: '😢', label: 'Berhalangan' },
    ],
    // Respons setelah RSVP dikirim (gunakan {name} sebagai placeholder nama)
    responses: {
      hadir: 'Yeay, {name} akan hadir! 🎂 Sampai jumpa malam itu!',
      mungkin: 'Semoga bisa hadir ya, {name}~ 🙏 Kami tunggu kabarnya!',
      tidak: 'Sayang sekali, {name}… 😢 Semoga bisa merayakan lain waktu! 🎁',
    },
    successSubtext: 'Kami tidak sabar merayakannya bersamamu!',
  },

  /* ─────────────────────────────────────────
     CELEBRATION OVERLAY (setelah klik Hadir)
  ───────────────────────────────────────── */
  celebration: {
    emoji: '🎂🎉🎊',
    title: 'Yaaay! Sampai jumpa malam itu!',
    message: 'Malam ini akan jadi yang paling berkesan… 🥂\nKami sudah tidak sabar merayakannya bersamamu!',
    btnLabel: 'Aku juga tidak sabar! 🎂',
  },

  /* ─────────────────────────────────────────
     MUSIC PLAYER
  ───────────────────────────────────────── */
  music: {
    label: 'Birthday ♪',
  },

  /* ─────────────────────────────────────────
     FOOTER
  ───────────────────────────────────────── */
  footer: {
    text: "Made with ❤ · Happy Birthday Sayang 🎂",
  },

  /* ─────────────────────────────────────────
     PARTICLES / PETALS (visual tweaks)
  ───────────────────────────────────────── */
  particles: {
    count: 55,    // jumlah partikel di background
    petalChars: ['🎈', '⭐', '✨', '🌟', '💫'],
    petalInterval: 700,   // ms antar partikel berjatuhan
    petalInitialBurst: 10,    // partikel yang muncul saat load
  },

  /* ─────────────────────────────────────────
     CONFETTI
  ───────────────────────────────────────── */
  confetti: {
    emojis: ['🎂', '🎉', '🎊', '🥳', '⭐', '✨', '🎈', '🎁'],
    count: 24,
  },

};
