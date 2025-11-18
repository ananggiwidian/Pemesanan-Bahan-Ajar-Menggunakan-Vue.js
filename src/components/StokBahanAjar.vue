<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Navbar -->
    <nav class="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 class="text-2xl font-bold text-blue-700">SITTA UT</h1>
      <div class="space-x-6 hidden md:flex">
        <router-link class="hover:text-blue-600" to="/">Beranda</router-link>
        <router-link class="hover:text-blue-600" to="/stok">Stok Bahan Ajar</router-link>
        <router-link class="hover:text-blue-600" to="/tracking">Tracking DO</router-link>
      </div>
    </nav>

    <!-- Hero + Fitur Utama -->
    <section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6 text-center">
      <h2 class="text-2xl md:text-3xl font-bold mb-2">Stok Bahan Ajar UT</h2>
      <p class="text-sm md:text-lg max-w-2xl mx-auto">
        Pantau stok bahan ajar seluruh UT-daerah — filter, cari, edit, dan tambah data baru dengan cepat.
      </p>

      <div class="mt-6 flex flex-col md:flex-row gap-3 justify-center items-center">
        <router-link
          to="/"
          class="inline-block px-5 py-2 bg-white text-blue-700 font-semibold rounded shadow hover:bg-gray-100"
        >
          Kembali ke Home
        </router-link>

        <router-link
          to="/tracking"
          class="inline-block px-5 py-2 bg-white/90 text-blue-700 font-semibold rounded shadow hover:bg-gray-200"
        >
          Buka Tracking DO
        </router-link>
      </div>
    </section>

    <main class="p-6 max-w-7xl mx-auto">
      <!-- Kontrol: Search + Filters -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <!-- Search -->
        <div class="col-span-1 lg:col-span-1 bg-white p-4 rounded-lg shadow flex items-center gap-2">
          <input
            v-model="searchTerm"
            @input="onSearchInput"
            type="text"
            placeholder="Cari kode atau judul (mis: EKMA4116 atau Manajemen)..."
            class="flex-1 border rounded px-3 py-2"
          />
          <button v-if="searchTerm" @click="clearSearch" class="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300">Clear</button>
        </div>

        <!-- Filters -->
        <div class="col-span-2 bg-white p-4 rounded-lg shadow grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label class="block text-sm font-medium mb-1">UT-Daerah</label>
            <select v-model="filters.upbjj" @change="onUpbjjChange" class="w-full border rounded px-3 py-2">
              <option value="">Semua UT-Daerah</option>
              <option v-for="u in upbjjListComputed" :key="u" :value="u">{{ u }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Kategori</label>
            <select v-model="filters.kategori" :disabled="!filters.upbjj" class="w-full border rounded px-3 py-2">
              <option value="">Semua Kategori</option>
              <option v-for="k in kategoriOptions" :key="k" :value="k">{{ k }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Filter stok</label>
            <select v-model="filters.stokFilter" class="w-full border rounded px-3 py-2">
              <option value="">Semua</option>
              <option value="menipis">Stok &lt; Safety Stock</option>
              <option value="kosong">Stok = 0</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Sort by</label>
            <select v-model="sortBy" class="w-full border rounded px-3 py-2">
              <option value="">Default</option>
              <option value="judul">Judul (A→Z)</option>
              <option value="qty">Jumlah Stok (Naik)</option>
              <option value="harga">Harga (Naik)</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <button @click="resetAll" class="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Reset Semua</button>
            <div class="text-sm text-gray-500 ml-auto">Menampilkan <strong>{{ filteredList.length }}</strong> item</div>
          </div>
        </div>
      </div>

      <!-- Tabel Stok -->
      <div class="bg-white rounded-lg shadow overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left text-sm font-semibold">Kode / Judul</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Kategori</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">UT-Daerah</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Lokasi Rak</th>
              <th class="px-4 py-3 text-right text-sm font-semibold">Qty</th>
              <th class="px-4 py-3 text-right text-sm font-semibold">Safety</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Catatan</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Aksi</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-gray-100">
            <tr v-for="item in pagedList" :key="item.kode">
              <td class="px-4 py-3">
                <div class="font-semibold">{{ item.kode }}</div>
                <div class="text-sm text-gray-600">{{ item.judul }}</div>
              </td>
              <td class="px-4 py-3">{{ item.kategori }}</td>
              <td class="px-4 py-3">{{ item.upbjj }}</td>
              <td class="px-4 py-3">{{ item.lokasiRak }}</td>
              <td class="px-4 py-3 text-right">{{ item.qty }}</td>
              <td class="px-4 py-3 text-right">{{ item.safety }}</td>
              <td class="px-4 py-3">
                <span class="inline-flex items-center gap-2">
                  <span
                    :class="statusDotClass(item)"
                    class="w-3 h-3 rounded-full inline-block"
                  ></span>
                  <span :class="statusTextClass(item)">{{ getStatus(item) }}</span>
                </span>
              </td>
              <td class="px-4 py-3 text-sm" v-html="item.catatanHTML"></td>
              <td class="px-4 py-3">
                <button
                  @click="editItem(item)"
                  class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                >
                  Edit
                </button>
              </td>
            </tr>

            <tr v-if="filteredList.length === 0">
              <td colspan="9" class="px-4 py-6 text-center text-gray-500">Tidak ada data yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination sederhana -->
      <div class="mt-3 flex justify-end gap-2 items-center">
        <button @click="prevPage" :disabled="page===1" class="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Prev</button>
        <span class="text-sm text-gray-600">Halaman {{ page }} / {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page===totalPages" class="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Next</button>
      </div>

      <!-- Form Tambah / Edit -->
      <div ref="formRef" class="mt-8 bg-white p-6 rounded-lg shadow">
        <h3 class="text-xl font-bold mb-4">{{ editingItem ? 'Edit Stok Bahan Ajar' : 'Tambah Stok Bahan Ajar Baru' }}</h3>

        <form @submit.prevent="saveItem" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">Kode Mata Kuliah</label>
            <input v-model="form.kode" :readonly="!!editingItem" placeholder="Contoh: EKMA4116" class="w-full border rounded px-3 py-2" required />
            <p v-if="kodeError" class="text-xs text-red-600 mt-1">{{ kodeError }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Nama Mata Kuliah</label>
            <input v-model="form.judul" placeholder="Contoh: Pengantar Manajemen" class="w-full border rounded px-3 py-2" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Kategori</label>
            <select v-model="form.kategori" class="w-full border rounded px-3 py-2" required>
              <option value="">Pilih Kategori</option>
              <option v-for="k in dataBahanAjar.kategoriList" :key="k" :value="k">{{ k }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">UT-Daerah</label>
            <select v-model="form.upbjj" class="w-full border rounded px-3 py-2" required>
              <option value="">Pilih UT-Daerah</option>
              <option v-for="u in dataBahanAjar.upbjjList" :key="u" :value="u">{{ u }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Lokasi Rak</label>
            <input v-model="form.lokasiRak" placeholder="Contoh: R1-A3" class="w-full border rounded px-3 py-2" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Jumlah Stok (qty)</label>
            <input type="number" v-model.number="form.qty" min="0" class="w-full border rounded px-3 py-2" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Safety Stock</label>
            <input type="number" v-model.number="form.safety" min="0" class="w-full border rounded px-3 py-2" required />
          </div>

          <div class="md:col-span-2">
            <label class="block text-sm font-medium mb-1">Catatan (HTML diperbolehkan)</label>
            <textarea v-model="form.catatanHTML" rows="2" class="w-full border rounded px-3 py-2"></textarea>
          </div>

          <div class="md:col-span-2 flex gap-2">
            <button type="submit" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              {{ editingItem ? 'Simpan Perubahan' : 'Tambah Data' }}
            </button>
            <button type="button" @click="resetForm" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Reset</button>
            <button type="button" v-if="editingItem" @click="cancelEdit" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Batal</button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue';
import { dataBahanAjar } from '../dataBahanAjar.js';

/* ---------- State ---------- */
const dataRef = dataBahanAjar.stok; // referensi langsung ke data global (edit akan persisten di objek ini)
const searchTerm = ref('');
const filters = reactive({
  upbjj: '',
  kategori: '',
  stokFilter: ''
});
const sortBy = ref('');
const page = ref(1);
const perPage = 8;

/* Form tambah / edit */
const formRef = ref(null);
const form = reactive({
  kode: '',
  judul: '',
  kategori: '',
  upbjj: '',
  lokasiRak: '',
  qty: 0,
  safety: 0,
  catatanHTML: ''
});
const editingItem = ref(null);
const kodeError = ref('');

/* ---------- Computeds ---------- */
const upbjjListComputed = computed(() => {
  // ambil dari dataBahanAjar.upbjjList, tapi tampilkan yang ada di stok dulu (lebih relevan)
  const present = [...new Set(dataRef.map(i => i.upbjj))];
  // gabungkan agar menampilkan semua kemungkinan dari data source
  return Array.from(new Set([...dataBahanAjar.upbjjList, ...present]));
});

const kategoriOptions = computed(() => {
  if (!filters.upbjj) {
    // default semua kategori
    return dataBahanAjar.kategoriList;
  }
  // kategori yang tersedia di upbjj yang dipilih
  return [...new Set(dataRef.filter(i => i.upbjj === filters.upbjj).map(i => i.kategori))];
});

const filteredList = computed(() => {
  const q = searchTerm.value.trim().toLowerCase();
  let result = dataRef.slice();

  // filters
  if (filters.upbjj) result = result.filter(i => i.upbjj === filters.upbjj);
  if (filters.kategori) result = result.filter(i => i.kategori === filters.kategori);
  if (filters.stokFilter === 'menipis') result = result.filter(i => i.qty < i.safety);
  if (filters.stokFilter === 'kosong') result = result.filter(i => i.qty === 0);

  // search (kode atau judul)
  if (q) {
    result = result.filter(i =>
      (i.kode && i.kode.toLowerCase().includes(q)) ||
      (i.judul && i.judul.toLowerCase().includes(q))
    );
  }

  // sort
  if (sortBy.value === 'judul') result.sort((a,b)=>a.judul.localeCompare(b.judul));
  if (sortBy.value === 'qty') result.sort((a,b)=>a.qty - b.qty);
  if (sortBy.value === 'harga') result.sort((a,b)=>a.harga - b.harga);

  return result;
});

/* Pagination computed */
const totalPages = computed(() => Math.max(1, Math.ceil(filteredList.value.length / perPage)));
const pagedList = computed(() => {
  const start = (page.value - 1) * perPage;
  return filteredList.value.slice(start, start + perPage);
});

/* ---------- Methods ---------- */
function onUpbjjChange() {
  filters.kategori = '';
}

function onSearchInput() {
  page.value = 1;
}

function clearSearch() {
  searchTerm.value = '';
  page.value = 1;
}

function resetAll() {
  searchTerm.value = '';
  filters.upbjj = '';
  filters.kategori = '';
  filters.stokFilter = '';
  sortBy.value = '';
  page.value = 1;
}

/* Status helpers */
const getStatus = (item) => {
  if (item.qty === 0) return 'Kosong';
  if (item.qty < item.safety) return 'Menipis';
  return 'Aman';
};
const statusDotClass = (item) => {
  if (item.qty === 0) return 'bg-red-500';
  if (item.qty < item.safety) return 'bg-orange-400';
  return 'bg-green-500';
};
const statusTextClass = (item) => {
  if (item.qty === 0) return 'text-red-600 font-semibold';
  if (item.qty < item.safety) return 'text-orange-500 font-semibold';
  return 'text-green-600 font-semibold';
};

/* Form / CRUD */
function editItem(item) {
  // copy nilai ke form (untuk safety, tapi we keep editingItem as ref to original)
  Object.assign(form, item);
  editingItem.value = item;
  kodeError.value = '';
  // scroll to form
  nextTick(() => {
    formRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function cancelEdit() {
  resetForm();
}

function resetForm() {
  Object.assign(form, { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' });
  editingItem.value = null;
  kodeError.value = '';
  // bring focus to kode
  nextTick(() => {
    const el = formRef.value?.querySelector('input');
    if (el) el.focus();
  });
}

function saveItem() {
  // simple validation
  if (!form.kode || !form.judul || !form.kategori || !form.upbjj) {
    kodeError.value = 'Lengkapi semua field wajib (kode, judul, kategori, UT-daerah).';
    return;
  }
  if (!editingItem.value) {
    // add new: cek duplicate kode
    const exists = dataRef.find(d => d.kode === form.kode);
    if (exists) {
      kodeError.value = 'Kode sudah ada — gunakan kode unik atau edit item yang ada.';
      return;
    }
    // push ke data global
    dataRef.push({
      kode: form.kode,
      judul: form.judul,
      kategori: form.kategori,
      upbjj: form.upbjj,
      lokasiRak: form.lokasiRak,
      harga: form.harga ?? 0,
      qty: Number(form.qty),
      safety: Number(form.safety),
      catatanHTML: form.catatanHTML || ''
    });
  } else {
    // update existing (mutasi objek referensi)
    Object.assign(editingItem.value, {
      judul: form.judul,
      kategori: form.kategori,
      upbjj: form.upbjj,
      lokasiRak: form.lokasiRak,
      qty: Number(form.qty),
      safety: Number(form.safety),
      catatanHTML: form.catatanHTML || ''
    });
  }
  resetForm();
}

/* Pagination */
function prevPage() {
  if (page.value > 1) page.value--;
}
function nextPage() {
  if (page.value < totalPages.value) page.value++;
}

/* watch: jika page melebihi totalPages setelah filter change, kembali ke page 1 */
watch([filteredList, () => filters.upbjj, () => filters.kategori, () => filters.stokFilter, sortBy, searchTerm], () => {
  if (page.value > totalPages.value) page.value = 1;
});

/* expose untuk template */
const dataBahanAjarRef = dataBahanAjar; // untuk akses di template (kategoriList, upbjjList)
</script>

<style scoped>
/* Sedikit styling tambahan bila perlu */
</style>
