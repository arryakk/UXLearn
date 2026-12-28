// Konfigurasi Supabase untuk Portfolio, Kelas Digital, Bank Soal, dan CBT
// Ganti SUPABASE_URL dan SUPABASE_ANON_KEY dengan milik project Supabase kamu.
window.UXLEARN_SUPABASE_URL = window.UXLEARN_SUPABASE_URL || "https://ebhuyyredzwzvoctvwsl.supabase.co";
window.UXLEARN_SUPABASE_ANON_KEY = window.UXLEARN_SUPABASE_ANON_KEY || "sb_publishable_CTeMxqvD25QAMEqj46DCuQ_PeyRGtc2";

(function () {
  const hasConfig =
    window.UXLEARN_SUPABASE_URL &&
    window.UXLEARN_SUPABASE_ANON_KEY &&
    typeof window.supabase !== "undefined";

  const client = hasConfig
    ? window.supabase.createClient(
        window.UXLEARN_SUPABASE_URL,
        window.UXLEARN_SUPABASE_ANON_KEY
      )
    : null;

  function readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeLocal(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  // Seed default data for local fallback
  if (!localStorage.getItem("ux_users")) {
    writeLocal("ux_users", [
      { id: "u-siswa", username: "pelajar", password: "rangga123", full_name: "Pelajar Demo", role: "siswa" },
      { id: "u-guru", username: "pengajar", password: "dosen123", full_name: "Putu Rangga (Guru)", role: "guru" }
    ]);
  }
  if (!localStorage.getItem("ux_bank_soal")) {
    writeLocal("ux_bank_soal", [
      {
        id: "q-1",
        mapel: "Desain UI/UX",
        tema: "Dasar UI/UX",
        tingkat: "SEDANG",
        pertanyaan: "Apa perbedaan utama antara User Interface (UI) dan User Experience (UX)?",
        opsi_a: "UI adalah database, UX adalah server",
        opsi_b: "UI fokus pada tampilan visual, UX fokus pada kenyamanan & pengalaman pengguna",
        opsi_c: "UI hanya untuk web, UX hanya untuk desktop",
        opsi_d: "Keduanya tidak berhubungan",
        kunci: "B",
        pembahasan: "UI berfokus pada tampilan visual antarmuka, sedangkan UX memastikan pengalaman pengguna nyaman dan mudah."
      },
      {
        id: "q-2",
        mapel: "Desain UI/UX",
        tema: "Prinsip Desain",
        tingkat: "MUDAH",
        pertanyaan: "Ruang kosong di antara elemen desain agar tampilan terlihat rapi dan tidak sesak disebut...",
        opsi_a: "Dark Mode",
        opsi_b: "Whitespace",
        opsi_c: "Pop-up",
        opsi_d: "Scrollbar",
        kunci: "B",
        pembahasan: "Whitespace memberi ruang bernapas pada mata agar informasi lebih mudah dipindai."
      },
      {
        id: "q-3",
        mapel: "Desain UI/UX",
        tema: "Wireframe",
        tingkat: "MUDAH",
        pertanyaan: "Tahapan rancangan low-fidelity hitam-putih yang berfokus pada struktur dan tata letak disebut...",
        opsi_a: "Wireframe",
        opsi_b: "Mockup",
        opsi_c: "Branding",
        opsi_d: "Deployment",
        kunci: "A",
        pembahasan: "Wireframe fokus pada kerangka tata letak sebelum warna dan gambar ditambahkan."
      }
    ]);
  }
  if (!localStorage.getItem("ux_cbt_exams")) {
    writeLocal("ux_cbt_exams", [
      {
        id: "cbt-1",
        judul: "Latihan CBT Desain UI/UX",
        mapel: "Desain UI/UX",
        durasi: 30,
        kkm: 75,
        jumlah_soal: 3,
        token: "UIUX2026",
        seb_key: "",
        acak_soal: true,
        acak_opsi: true,
        tampil_hasil: true,
        wajib_seb: false,
        petunjuk: "Kerjakan soal dengan teliti. Pastikan koneksi stabil.",
        soal_ids: ["q-1", "q-2", "q-3"]
      }
    ]);
  }

  window.UXDB = {
    isSupabaseConnected: () => Boolean(client),

    async login(username, password, role) {
      if (client) {
        const { data, error } = await client
          .from("uxlearn_users")
          .select("id, username, full_name, role")
          .eq("username", username)
          .eq("password", password)
          .eq("role", role)
          .maybeSingle();
        if (error) throw error;
        return data;
      }
      const users = readLocal("ux_users", []);
      return users.find(u => u.username === username && u.password === password && u.role === role) || null;
    },

    async register(username, password, full_name, role) {
      if (client) {
        const { data, error } = await client
          .from("uxlearn_users")
          .insert([{ username, password, full_name, role }])
          .select("id, username, full_name, role")
          .single();
        if (error) throw error;
        return data;
      }
      const users = readLocal("ux_users", []);
      if (users.some(u => u.username === username)) {
        throw new Error("Username sudah terdaftar.");
      }
      const newUser = { id: "u-" + Date.now(), username, password, full_name, role };
      users.push(newUser);
      writeLocal("ux_users", users);
      return newUser;
    },

    async updateProfile(username, full_name) {
      if (client) {
        await client.from("uxlearn_users").update({ full_name }).eq("username", username);
      }
      const users = readLocal("ux_users", []).map(u =>
        u.username === username ? { ...u, full_name } : u
      );
      writeLocal("ux_users", users);
    },

    async getQuestions() {
      if (client) {
        const { data, error } = await client
          .from("uxlearn_question_bank")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        return data || [];
      }
      return readLocal("ux_bank_soal", []);
    },

    async addQuestions(items) {
      if (client) {
        const { data, error } = await client
          .from("uxlearn_question_bank")
          .insert(items)
          .select();
        if (error) throw error;
        return data;
      }
      const list = readLocal("ux_bank_soal", []);
      const withIds = items.map((it, idx) => ({ id: "q-" + Date.now() + "-" + idx, ...it }));
      writeLocal("ux_bank_soal", [...withIds, ...list]);
      return withIds;
    },

    async updateQuestion(id, patch) {
      if (client) {
        const { error } = await client.from("uxlearn_question_bank").update(patch).eq("id", id);
        if (error) throw error;
        return;
      }
      const list = readLocal("ux_bank_soal", []).map(q => (q.id === id ? { ...q, ...patch } : q));
      writeLocal("ux_bank_soal", list);
    },

    async deleteQuestion(id) {
      if (client) {
        const { error } = await client.from("uxlearn_question_bank").delete().eq("id", id);
        if (error) throw error;
        return;
      }
      const list = readLocal("ux_bank_soal", []).filter(q => q.id !== id);
      writeLocal("ux_bank_soal", list);
    },

    async getExams() {
      if (client) {
        const { data, error } = await client
          .from("uxlearn_cbt_exams")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        return data || [];
      }
      return readLocal("ux_cbt_exams", []);
    },

    async createExam(exam) {
      if (client) {
        const { data, error } = await client.from("uxlearn_cbt_exams").insert([exam]).select().single();
        if (error) throw error;
        return data;
      }
      const list = readLocal("ux_cbt_exams", []);
      const created = { id: "cbt-" + Date.now(), ...exam };
      writeLocal("ux_cbt_exams", [created, ...list]);
      return created;
    },

    async deleteExam(id) {
      if (client) {
        const { error } = await client.from("uxlearn_cbt_exams").delete().eq("id", id);
        if (error) throw error;
        return;
      }
      const list = readLocal("ux_cbt_exams", []).filter(e => e.id !== id);
      writeLocal("ux_cbt_exams", list);
    },

    async saveEvaluation(username, score, total) {
      if (client) {
        await client.from("uxlearn_evaluations").insert([{ username, score, total }]);
        return;
      }
      const list = readLocal("ux_evals", []);
      list.unshift({ username, score, total, created_at: new Date().toISOString() });
      writeLocal("ux_evals", list);
    },

    async sendContactMessage(payload) {
      if (client) {
        const { error } = await client.from("uxlearn_contact_messages").insert([payload]);
        if (error) throw error;
        return;
      }
      const list = readLocal("ux_contacts", []);
      list.unshift({ ...payload, created_at: new Date().toISOString() });
      writeLocal("ux_contacts", list);
    }
  };
})();
