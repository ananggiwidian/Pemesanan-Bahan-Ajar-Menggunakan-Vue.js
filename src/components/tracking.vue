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

    <!-- Header -->
    <section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6 text-center">
      <h2 class="text-2xl md:text-3xl font-bold mb-2">Tracking Delivery Order (DO)</h2>
      <p class="text-sm md:text-lg max-w-2xl mx-auto">
        Halaman untuk menambahkan dan melacak status pengiriman DO bahan ajar.
      </p>

      <div class="mt-6 flex flex-col md:flex-row gap-3 justify-center items-center">
        <router-link
          to="/"
          class="inline-block px-5 py-2 bg-white text-blue-700 font-semibold rounded shadow hover:bg-gray-100"
        >
          Kembali ke Home
        </router-link>
        <router-link
          to="/stok"
          class="inline-block px-5 py-2 bg-white/90 text-blue-700 font-semibold rounded shadow hover:bg-gray-200"
        >
          Stok Bahan Ajar
        </router-link>
      </div>
    </section>

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <!-- Form Tambah DO -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-xl font-bold mb-4 text-blue-800">Tambah Delivery Order Baru</h3>
          <form @submit.prevent="addDO" class="space-y-4">
            
            <!-- Nomor DO -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Nomor DO</label>
              <input type="text" :value="newDONumber" readonly
                class="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600" />
            </div>

            <!-- NIM -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">NIM</label>
              <input type="text" v-model="form.nim" required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>

            <!-- Nama -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Nama</label>
              <input type="text" v-model="form.nama" required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>

            <!-- Ekspedisi -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Ekspedisi</label>
              <select v-model="form.ekspedisi" required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="">Pilih Ekspedisi</option>
                <option v-for="e in dataBahanAjar.pengirimanList" :key="e.kode" :value="e.nama">{{ e.nama }}</option>
              </select>
            </div>

            <!-- Paket Bahan Ajar -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Paket Bahan Ajar</label>
              <select v-model="form.paketKode" @change="onPaketChange" required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="">Pilih Paket</option>
                <option v-for="p in dataBahanAjar.paket" :key="p.kode" :value="p.kode">
                  {{ p.kode }} - {{ p.nama }}
                </option>
              </select>

              <!-- Detail Paket -->
              <div v-if="selectedPaket" class="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p class="font-semibold text-blue-800">{{ selectedPaket.nama }}</p>
                <p class="text-sm text-gray-600 mt-1"><strong>Isi Paket:</strong></p>
                <ul class="list-disc pl-5 text-sm text-gray-600">
                  <li v-for="(item, idx) in selectedPaket.isi" :key="idx">{{ item }}</li>
                </ul>
                <p class="text-sm font-semibold text-green-600 mt-2">Harga: Rp {{ selectedPaket.harga.toLocaleString() }}</p>
              </div>
            </div>

            <!-- Tanggal Kirim -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Tanggal Kirim</label>
              <input type="date" v-model="form.tanggalKirim" required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>

            <!-- Total Harga -->
            <div>
              <label class="block font-semibold mb-1 text-gray-700">Total Harga</label>
              <input type="text" :value="totalHargaFormatted" readonly
                class="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 font-semibold text-green-600" />
            </div>

            <button type="submit"
              class="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition duration-200">
              Tambah DO
            </button>
          </form>
        </div>

        <!-- Daftar & Pencarian DO -->
        <div class="space-y-6">

          <!-- Pencarian -->
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-xl font-bold mb-4 text-blue-800">Cari Delivery Order</h3>
            <div class="flex gap-2">
              <input v-model="searchQuery" type="text"
                placeholder="Cari berdasarkan NIM, Nama, Nomor DO, atau Ekspedisi..."
                class="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              <button @click="clearSearch"
                class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold transition duration-200">
                Reset
              </button>
            </div>
          </div>

          <!-- Daftar DO -->
          <div class="bg-white rounded-lg shadow overflow-hidden">
            <div class="p-4 bg-blue-50 border-b">
              <h3 class="text-xl font-bold text-blue-800">Daftar Delivery Order</h3>
              <p class="text-sm text-gray-600 mt-1">
                Menampilkan {{ filteredDO.length }} dari {{ dataDO.length }} DO
              </p>
            </div>

            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nomor DO</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">NIM</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nama</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Ekspedisi</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="item in filteredDO" :key="item.nomorDO"
                    class="hover:bg-gray-50 cursor-pointer transition duration-150"
                    @click="showDetail(item)">
                    <td class="px-4 py-3 whitespace-nowrap text-sm font-medium text-blue-600">{{ item.nomorDO }}</td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{{ item.nim }}</td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ item.nama }}</td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ item.ekspedisi }}</td>
                    <td class="px-4 py-3 whitespace-nowrap">
                      <span :class="getStatusClass(item.status)"
                        class="px-2 py-1 rounded-full text-xs font-semibold">{{ item.status }}</span>
                    </td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm font-semibold text-green-600">
                      Rp {{ item.totalHarga.toLocaleString() }}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div v-if="filteredDO.length === 0" class="text-center py-8 text-gray-500">
                <p>Tidak ada data yang ditemukan</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- Modal Detail DO -->
    <div v-if="selectedDO" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold text-blue-800">Detail Delivery Order</h3>
            <button @click="selectedDO = null" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Nomor DO:</span>
              <span class="text-blue-600 font-medium">{{ selectedDO.nomorDO }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">NIM:</span>
              <span>{{ selectedDO.nim }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Nama:</span>
              <span>{{ selectedDO.nama }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Ekspedisi:</span>
              <span>{{ selectedDO.ekspedisi }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Paket:</span>
              <span class="text-right">{{ selectedDO.paketNama }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Tanggal Kirim:</span>
              <span>{{ selectedDO.tanggalKirim }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold text-gray-700">Status:</span>
              <span :class="getStatusClass(selectedDO.status)"
                class="px-2 py-1 rounded-full text-xs font-semibold">{{ selectedDO.status }}</span>
            </div>
            <div class="flex justify-between border-t pt-3">
              <span class="font-semibold text-gray-700">Total Harga:</span>
              <span class="text-lg font-bold text-green-600">Rp {{ selectedDO.totalHarga.toLocaleString() }}</span>
            </div>
          </div>

          <div class="mt-6 flex justify-end">
            <button @click="selectedDO = null"
              class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue';
import { dataBahanAjar } from '../dataBahanAjar.js';

// Data DO
const dataDO = ref([]);

// Form input
const form = reactive({
  nim: '',
  nama: '',
  ekspedisi: '',
  paketKode: '',
  tanggalKirim: new Date().toISOString().slice(0, 10)
});

// Search & Selected DO
const searchQuery = ref('');
const selectedDO = ref(null);

// Initialize data
onMounted(() => {
  dataDO.value = Object.entries(dataBahanAjar.tracking).map(([key, val]) => ({
    nomorDO: key,
    nim: val.nim,
    nama: val.nama,
    ekspedisi: val.ekspedisi,
    paketKode: val.paket,
    paketNama: dataBahanAjar.paket.find(p => p.kode === val.paket)?.nama || val.paket,
    tanggalKirim: val.tanggalKirim,
    totalHarga: val.total,
    status: val.status || 'Belum Dikirim'
  }));
});

// Computed
const newDONumber = computed(() => {
  const tahun = new Date().getFullYear();
  const lastSeq = dataDO.value.length
    ? Math.max(...dataDO.value.map(d => {
        const match = d.nomorDO.match(/DO\d+-(\d+)/);
        return match ? parseInt(match[1]) : 0;
      }))
    : 0;
  return `DO${tahun}-${String(lastSeq + 1).padStart(4, '0')}`;
});

const selectedPaket = computed(() => dataBahanAjar.paket.find(p => p.kode === form.paketKode));

const totalHargaFormatted = computed(() => selectedPaket.value ? `Rp ${selectedPaket.value.harga.toLocaleString()}` : 'Rp 0');

const filteredDO = computed(() => {
  if (!searchQuery.value) return dataDO.value;
  const query = searchQuery.value.toLowerCase();
  return dataDO.value.filter(item =>
    item.nomorDO.toLowerCase().includes(query) ||
    item.nim.toLowerCase().includes(query) ||
    item.nama.toLowerCase().includes(query) ||
    item.ekspedisi.toLowerCase().includes(query)
  );
});

// Methods
const onPaketChange = () => {};

const addDO = () => {
  if (!form.nim || !form.nama || !form.ekspedisi || !form.paketKode) {
    alert('Harap lengkapi semua data!');
    return;
  }

  const paket = selectedPaket.value;
  const nomorDO = newDONumber.value;

  const newDO = {
    nomorDO,
    nim: form.nim,
    nama: form.nama,
    ekspedisi: form.ekspedisi,
    paketKode: paket.kode,
    paketNama: paket.nama,
    tanggalKirim: form.tanggalKirim,
    totalHarga: paket.harga,
    status: 'Belum Dikirim'
  };

  dataDO.value.push(newDO);

  dataBahanAjar.tracking[nomorDO] = {
    nim: form.nim,
    nama: form.nama,
    status: 'Belum Dikirim',
    ekspedisi: form.ekspedisi,
    tanggalKirim: form.tanggalKirim,
    paket: paket.kode,
    total: paket.harga,
    perjalanan: []
  };

  // Reset form
  form.nim = '';
  form.nama = '';
  form.ekspedisi = '';
  form.paketKode = '';
  form.tanggalKirim = new Date().toISOString().slice(0, 10);
};

const clearSearch = () => searchQuery.value = '';

const showDetail = (doItem) => selectedDO.value = doItem;

const getStatusClass = (status) => {
  switch (status) {
    case 'Terkirim': return 'bg-green-100 text-green-800';
    case 'Dalam Pengiriman': return 'bg-yellow-100 text-yellow-800';
    case 'Belum Dikirim': return 'bg-gray-100 text-gray-800';
    default: return 'bg-blue-100 text-blue-800';
  }
};
</script>
