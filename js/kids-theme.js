document.addEventListener("DOMContentLoaded", () => {
  // 1. Ubah ikon SVG kaku di dalam kartu materi jadi karakter lucu & warna cerah
  const icons = ["🎨", "🚀", "👾", "🦄", "🌈", "🧩", "🪄", "🏆"];
  const colors = ["#FDE047", "#FBCFE8", "#BAE6FD", "#BBF7D0", "#DDD6FE", "#FED7AA"];
  
  let i = 0;
  document.querySelectorAll("svg").forEach((svg) => {
    const rect = svg.getBoundingClientRect();
    // Hanya targetkan ikon besar di kartu materi (bukan ikon kecil di navbar/list)
    if (rect.width >= 32 && rect.height >= 32) {
      const parent = svg.parentElement;
      if (parent) {
        parent.style.background = colors[i % colors.length];
        parent.style.borderBottom = "3px solid #1E1B4B";
        parent.style.display = "flex";
        parent.style.alignItems = "center";
        parent.style.justifyContent = "center";
        parent.innerHTML = `<span style="font-size: 54px; filter: drop-shadow(2px 4px 0px rgba(30,27,75,0.2));">${icons[i % icons.length]}</span>`;
        i++;
      }
    }
  });

  // 2. Tambah Maskot Rubah Interaktif
  const quotes = [
    "Halo! Yuk belajar desain bareng! 🦊🎨",
    "Klik kartunya buat mulai petualangan! 🚀",
    "Kamu hebat banget hari ini! ⭐",
    "Siap jadi desainer cilik paling keren? 🏆"
  ];
  let qIdx = 0;

  const mascot = document.createElement("div");
  mascot.className = "kids-mascot";
  mascot.innerHTML = `<span style="font-size: 28px;">🦊</span><span id="kids-msg">${quotes[0]}</span>`;
  mascot.onclick = () => {
    qIdx = (qIdx + 1) % quotes.length;
    document.getElementById("kids-msg").innerText = quotes[qIdx];
  };
  document.body.appendChild(mascot);
});