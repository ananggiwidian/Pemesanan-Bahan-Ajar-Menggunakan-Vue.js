<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Navbar -->
    <nav class="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 class="text-2xl font-bold text-blue-700">SITTA UT</h1>
      <div class="space-x-6 hidden md:flex">
        <a class="hover:text-blue-600" href="#">Beranda</a>
        <a class="hover:text-blue-600" href="#fitur">Fitur</a>
        <a class="hover:text-blue-600" href="#tracking">Tracking DO</a>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6 text-center">
      <h2 class="text-4xl font-bold mb-4">Sistem Informasi Pemesanan & Distribusi Bahan Ajar UT</h2>
      <p class="text-lg max-w-2xl mx-auto">
        SITTA membantu proses pengelolaan stok hingga distribusi bahan ajar ke seluruh UPBJJ Universitas Terbuka.
      </p>
    </section>

    <!-- Fitur Utama -->
    <section id="fitur" class="px-6 py-16">
      <h3 class="text-3xl font-bold text-center mb-10">Fitur Utama SITTA</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <router-link
          to="/stok"
          class="bg-white p-6 rounded-lg shadow text-center hover:bg-blue-50 transition duration-200 border border-transparent hover:border-blue-200"
        >
          <h4 class="text-lg font-bold mb-2 text-blue-800">Manajemen Stok</h4>
          <p class="text-gray-600">Pantau stok real-time, safety stock, dan lokasi rak penyimpanan.</p>
        </router-link>
        <router-link
          to="/tracking"
          class="bg-white p-6 rounded-lg shadow text-center hover:bg-blue-50 transition duration-200 border border-transparent hover:border-blue-200"
        >
          <h4 class="text-lg font-bold mb-2 text-blue-800">Tracking DO</h4>
          <p class="text-gray-600">Lacak perjalanan Delivery Order secara akurat dari UPBJJ ke mahasiswa.</p>
        </router-link>
      </div>
    </section>

    <!-- Tracking Section -->
    <section id="tracking" class="px-6 py-16 bg-gray-50">
      <div class="max-w-4xl mx-auto">
        <h3 class="text-3xl font-bold text-center mb-6">Tracking Delivery Order</h3>
        <p class="text-center text-gray-600 mb-8">
          Masukkan nomor DO untuk melacak status pengiriman bahan ajar Anda.
        </p>

        <!-- Pencarian DO -->
        <div class="bg-white p-6 rounded-lg shadow mb-6">
          <div class="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              v-model="searchQuery"
              type="text"
              inputmode="text"
              autocomplete="off"
              placeholder="Cari berdasarkan Nomor DO, NIM, atau Nama..."
              class="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-base focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button
              @click="trackDO"
              class="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition duration-200"
            >
              Lacak
            </button>
            <button
              @click="clearSearch"
              class="w-full sm:w-auto px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold transition duration-200"
            >
              Reset
            </button>
          </div>

          <div v-if="searchResults.length > 0" class="mb-4 text-sm text-gray-600">
            Ditemukan {{ searchResults.length }} hasil untuk "{{ searchQuery }}"
          </div>
        </div>

        <!-- Hasil Tracking -->
        <div v-if="trackingResult" class="bg-white p-6 rounded-lg shadow mb-6">
          <div class="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
            <h4 class="font-bold text-xl text-blue-800">Hasil Tracking: {{ trackingResult.nomorDO }}</h4>
            <span
              :class="getStatusClass(trackingResult.status)"
              class="px-3 py-1 rounded-full text-sm font-semibold"
            >
              {{ trackingResult.status }}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="space-y-2">
              <p><strong class="text-gray-700">NIM:</strong> {{ trackingResult.nim }}</p>
              <p><strong class="text-gray-700">Nama:</strong> {{ trackingResult.nama }}</p>
              <p><strong class="text-gray-700">Ekspedisi:</strong> {{ trackingResult.ekspedisi }}</p>
            </div>
            <div class="space-y-2">
              <p><strong class="text-gray-700">Paket:</strong> {{ trackingResult.paketNama }}</p>
              <p><strong class="text-gray-700">Tanggal Kirim:</strong> {{ trackingResult.tanggalKirim }}</p>
              <p>
                <strong class="text-gray-700">Total:</strong>
                <span class="text-green-600 font-semibold">Rp {{ trackingResult.total.toLocaleString() }}</span>
              </p>
            </div>
          </div>

          <!-- Riwayat Perjalanan -->
          <div v-if="trackingResult.perjalanan && trackingResult.perjalanan.length > 0" class="border-t pt-4">
            <h5 class="font-semibold text-lg mb-4 text-gray-800">Riwayat Perjalanan:</h5>
            <div class="space-y-3">
              <div
                v-for="(item, index) in trackingResult.perjalanan"
                :key="index"
                class="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div class="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div class="flex-1">
                  <p class="text-sm font-semibold text-gray-800">{{ item.waktu }}</p>
                  <p class="text-sm text-gray-600">{{ item.keterangan }}</p>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="border-t pt-4">
            <p class="text-gray-500 text-center py-4">Belum ada riwayat perjalanan untuk DO ini.</p>
          </div>
        </div>

        <!-- Daftar DO Terkini -->
        <div v-else-if="!searchQuery" class="bg-white p-6 rounded-lg shadow mb-6">
          <h4 class="font-bold text-xl mb-4 text-blue-800">DO Terbaru</h4>
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Nomor DO</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Nama</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Tanggal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-for="item in recentDO"
                  :key="item.nomorDO"
                  class="hover:bg-gray-50 cursor-pointer"
                  @click="showDO(item.nomorDO)"
                >
                  <td class="px-4 py-3 text-sm font-medium text-blue-600">{{ item.nomorDO }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ item.nama }}</td>
                  <td class="px-4 py-3">
                    <span :class="getStatusClass(item.status)" class="px-2 py-1 rounded-full text-xs font-semibold">
                      {{ item.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-500">{{ item.tanggalKirim }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-4 text-center">
            <router-link to="/tracking" class="text-blue-600 hover:text-blue-800 font-semibold">
              Lihat semua DO →
            </router-link>
          </div>
        </div>

        <!-- Tidak Ditemukan -->
        <div v-else-if="searchQuery && !trackingResult" class="bg-white p-6 rounded-lg shadow text-center mb-6">
          <div class="text-yellow-500 mb-3">
            <svg class="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h4 class="font-bold text-lg mb-2">DO Tidak Ditemukan</h4>
          <p class="text-gray-600 mb-4">Nomor DO "{{ searchQuery }}" tidak ditemukan dalam sistem.</p>
          <button
            @click="clearSearch"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Cari Lagi
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white py-6 text-center text-gray-600 border-t">
      <p>&copy; 2025 SITTA UT — Sistem Pemesanan & Distribusi Bahan Ajar</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { dataBahanAjar } from "../dataBahanAjar.js";

const searchQuery = ref("");
const trackingResult = ref(null);
const dataDO = ref([]);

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
    total: val.total,
    status: val.status || "Belum Dikirim",
    perjalanan: val.perjalanan || []
  }));
});

// Computed properties
const searchResults = computed(() => {
  if (!searchQuery.value) return [];
  const query = searchQuery.value.toLowerCase();
  return dataDO.value.filter(item =>
    item.nomorDO.toLowerCase().includes(query) ||
    item.nim.toLowerCase().includes(query) ||
    item.nama.toLowerCase().includes(query)
  );
});

const recentDO = computed(() =>
  dataDO.value.sort((a, b) => new Date(b.tanggalKirim) - new Date(a.tanggalKirim)).slice(0, 5)
);

// Methods
const trackDO = () => {
  if (!searchQuery.value) {
    trackingResult.value = null;
    return;
  }
  const exactMatch = dataDO.value.find(item => item.nomorDO.toLowerCase() === searchQuery.value.toLowerCase());
  trackingResult.value = exactMatch || searchResults.value[0] || null;
};

const clearSearch = () => {
  searchQuery.value = "";
  trackingResult.value = null;
};

const showDO = (nomorDO) => {
  searchQuery.value = nomorDO;
  trackDO();
};

const getStatusClass = (status) => {
  switch (status) {
    case "Terkirim": return "bg-green-100 text-green-800";
    case "Dalam Pengiriman": return "bg-yellow-100 text-yellow-800";
    case "Belum Dikirim": return "bg-gray-100 text-gray-800";
    default: return "bg-blue-100 text-blue-800";
  }
};
</script>