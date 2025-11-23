<template>
	<div class="min-h-screen bg-gray-100">
		<!-- Navbar -->
		<nav class="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
			<h1 class="text-2xl font-bold text-blue-700">SITTA UT</h1>
		</nav>

		<!-- Header -->
		<section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6 text-center">
			<h2 class="text-2xl md:text-3xl font-bold mb-2">Laporan & Analytics</h2>
			<p class="text-sm md:text-lg max-w-2xl mx-auto">
				Generate laporan stok, distribusi, dan tracking DO untuk analisis data SITTA UT.
			</p>

			<div class="mt-6 flex flex-col md:flex-row gap-3 justify-center items-center">
				<router-link
					to="/"
					class="inline-block px-5 py-2 bg-white text-blue-700 font-semibold rounded shadow hover:bg-gray-100"
				>
					Kembali ke Home
				</router-link>
			</div>
		</section>

		<!-- Main Content -->
		<div class="container mx-auto px-4 py-8">
			<!-- Filter Laporan -->
			<div class="bg-white p-6 rounded-lg shadow mb-6">
				<h3 class="text-xl font-bold mb-4 text-blue-800">Filter Laporan</h3>
				<div class="grid grid-cols-1 md:grid-cols-4 gap-4">
					<div>
						<label class="block text-sm font-medium mb-1">Jenis Laporan</label>
						<select v-model="filter.jenis" class="w-full border rounded px-3 py-2">
							<option value="stok">Laporan Stok</option>
							<option value="do">Laporan Delivery Order</option>
							<option value="distribusi">Laporan Distribusi</option>
							<option value="kinerja">Laporan Kinerja</option>
						</select>
					</div>

					<div>
						<label class="block text-sm font-medium mb-1">Periode Mulai</label>
						<input
							type="date"
							v-model="filter.tanggalMulai"
							class="w-full border rounded px-3 py-2"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium mb-1">Periode Akhir</label>
						<input
							type="date"
							v-model="filter.tanggalAkhir"
							class="w-full border rounded px-3 py-2"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium mb-1">UT-Daerah</label>
						<select v-model="filter.upbjj" class="w-full border rounded px-3 py-2">
							<option value="">Semua UT-Daerah</option>
							<option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">{{ upbjj }}</option>
						</select>
					</div>
				</div>

				<div class="flex gap-2 mt-4">
					<button
						@click="generateLaporan"
						class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
					>
						Generate Laporan
					</button>
					<button
						@click="resetFilter"
						class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 font-semibold"
					>
						Reset Filter
					</button>
					<button
						@click="exportToExcel"
						:disabled="!laporanData.length"
						class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold disabled:opacity-50"
					>
						Export Excel
					</button>
					<button
						@click="exportToPDF"
						:disabled="!laporanData.length"
						class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-semibold disabled:opacity-50"
					>
						Export PDF
					</button>
				</div>
			</div>

			<!-- Statistik Cepat -->
			<div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
				<div class="bg-white p-6 rounded-lg shadow text-center">
					<div class="text-3xl font-bold text-blue-600">{{ totalStok }}</div>
					<div class="text-sm text-gray-600">Total Item Stok</div>
				</div>
				<div class="bg-white p-6 rounded-lg shadow text-center">
					<div class="text-3xl font-bold text-green-600">{{ totalDO }}</div>
					<div class="text-sm text-gray-600">Total DO</div>
				</div>
				<div class="bg-white p-6 rounded-lg shadow text-center">
					<div class="text-3xl font-bold text-orange-600">{{ stokMenipis }}</div>
					<div class="text-sm text-gray-600">Stok Menipis</div>
				</div>
				<div class="bg-white p-6 rounded-lg shadow text-center">
					<div class="text-3xl font-bold text-purple-600">
						Rp {{ formatCurrency(totalNilaiStok) }}
					</div>
					<div class="text-sm text-gray-600">Total Nilai Stok</div>
				</div>
			</div>

			<!-- Hasil Laporan -->
			<div class="bg-white rounded-lg shadow overflow-hidden" id="reportContent">
				<div class="p-4 bg-blue-50 border-b flex justify-between items-center">
					<h3 class="text-xl font-bold text-blue-800">Hasil Laporan</h3>
					<div class="text-sm text-gray-600">
						Menampilkan {{ laporanData.length }} data
						<span v-if="filter.tanggalMulai && filter.tanggalAkhir">
							({{ filter.tanggalMulai }} hingga {{ filter.tanggalAkhir }})
						</span>
					</div>
				</div>

				<!-- Laporan Stok -->
				<div v-if="filter.jenis === 'stok'" class="overflow-x-auto">
					<table class="min-w-full divide-y divide-gray-200">
						<thead class="bg-gray-50">
							<tr>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Kode
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Judul
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									UT-Daerah
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Stok
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Safety Stock
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Status
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Lokasi Rak
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-200">
							<tr v-for="item in laporanData" :key="item.kode" class="hover:bg-gray-50">
								<td class="px-4 py-3 text-sm font-medium text-blue-600">{{ item.kode }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.judul }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.upbjj }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.qty }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.safety }}</td>
								<td class="px-4 py-3">
									<span
										:class="getStatusClass(item)"
										class="px-2 py-1 rounded-full text-xs font-semibold"
										>{{ getStatusText(item) }}</span
									>
								</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.lokasiRak }}</td>
							</tr>
						</tbody>
					</table>
				</div>

				<!-- Laporan DO -->
				<div v-else-if="filter.jenis === 'do'" class="overflow-x-auto">
					<table class="min-w-full divide-y divide-gray-200">
						<thead class="bg-gray-50">
							<tr>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Nomor DO
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									NIM
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Nama
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Ekspedisi
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Paket
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Tanggal
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Status
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Total
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-200">
							<tr v-for="item in laporanData" :key="item.nomorDO" class="hover:bg-gray-50">
								<td class="px-4 py-3 text-sm font-medium text-blue-600">{{ item.nomorDO }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.nim }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.nama }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.ekspedisi }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.paketNama }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.tanggalKirim }}</td>
								<td class="px-4 py-3">
									<span
										:class="getDOStatusClass(item.status)"
										class="px-2 py-1 rounded-full text-xs font-semibold"
										>{{ item.status }}</span
									>
								</td>
								<td class="px-4 py-3 text-sm font-semibold text-green-600">
									Rp {{ item.totalHarga.toLocaleString() }}
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<!-- Laporan Distribusi -->
				<div v-else-if="filter.jenis === 'distribusi'" class="overflow-x-auto">
					<table class="min-w-full divide-y divide-gray-200">
						<thead class="bg-gray-50">
							<tr>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									UT-Daerah
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Total DO
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Terkirim
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Dalam Pengiriman
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Belum Dikirim
								</th>
								<th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
									Success Rate
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-200">
							<tr v-for="item in laporanData" :key="item.upbjj" class="hover:bg-gray-50">
								<td class="px-4 py-3 text-sm font-medium text-blue-600">{{ item.upbjj }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.total }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.terkirim }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.dalamPengiriman }}</td>
								<td class="px-4 py-3 text-sm text-gray-700">{{ item.belumDikirim }}</td>
								<td
									class="px-4 py-3 text-sm font-semibold"
									:class="getSuccessRateClass(item.successRate)"
								>
									{{ item.successRate }}%
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<!-- Tidak Ada Data -->
				<div v-if="!laporanData.length" class="text-center py-8 text-gray-500">
					<p>Belum ada data laporan. Silakan generate laporan terlebih dahulu.</p>
				</div>
			</div>

			<!-- Preview PDF (Hidden) -->
			<div id="pdfExport" class="hidden">
				<div class="p-8">
					<h1 class="text-2xl font-bold text-center mb-4">Laporan SITTA UT</h1>
					<div class="flex justify-between mb-6">
						<div>
							<p>Jenis Laporan: {{ capitalize(filter.jenis) }}</p>
							<p v-if="filter.tanggalMulai && filter.tanggalAkhir">
								Periode: {{ filter.tanggalMulai }} hingga {{ filter.tanggalAkhir }}
							</p>
							<p>Tanggal Generate: {{ currentDate }}</p>
						</div>
					</div>
					<!-- Content akan diisi oleh jsPDF -->
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, nextTick } from "vue";
import { dataBahanAjar } from "../dataBahanAjar.js";

// Library untuk export Excel & PDF
// Install terlebih dahulu di project: npm install xlsx file-saver jspdf html2canvas
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// State
const filter = reactive({
	jenis: "stok",
	tanggalMulai: "",
	tanggalAkhir: "",
	upbjj: "",
});

const laporanData = ref([]);
const currentDate = new Date().toISOString().slice(0, 10);

// Computed
const upbjjList = computed(() => {
	return [...new Set(dataBahanAjar.stok.map((item) => item.upbjj))];
});

const totalStok = computed(() => dataBahanAjar.stok.length);
const totalDO = computed(() => Object.keys(dataBahanAjar.tracking).length);
const stokMenipis = computed(() => {
	return dataBahanAjar.stok.filter((item) => item.qty < item.safety && item.qty > 0).length;
});
const totalNilaiStok = computed(() => {
	return dataBahanAjar.stok.reduce((total, item) => total + (item.harga || 0) * (item.qty || 0), 0);
});

// Methods
const generateLaporan = () => {
	let data = [];

	switch (filter.jenis) {
		case "stok":
			data = dataBahanAjar.stok.filter((item) => {
				let match = true;
				if (filter.upbjj) match = match && item.upbjj === filter.upbjj;
				return match;
			});
			break;

		case "do":
			data = Object.entries(dataBahanAjar.tracking)
				.map(([key, val]) => ({
					nomorDO: key,
					nim: val.nim,
					nama: val.nama,
					ekspedisi: val.ekspedisi,
					paketNama: dataBahanAjar.paket.find((p) => p.kode === val.paket)?.nama || val.paket,
					tanggalKirim: val.tanggalKirim,
					totalHarga: val.total,
					status: val.status || "Belum Dikirim",
				}))
				.filter((item) => {
					let match = true;
					if (filter.tanggalMulai && filter.tanggalAkhir) {
						match =
							match &&
							item.tanggalKirim >= filter.tanggalMulai &&
							item.tanggalKirim <= filter.tanggalAkhir;
					}
					if (filter.upbjj) {
						// Jika tracking menyimpan upbjj, sesuaikan struktur data
						match = match && dataBahanAjar.tracking[item.nomorDO]?.upbjj === filter.upbjj;
					}
					return match;
				});
			break;

		case "distribusi":
			// Group by UPBJJ
			const doData = Object.values(dataBahanAjar.tracking);
			const grouped = {};

			doData.forEach((item) => {
				const up = item.upbjj || "(Tidak Diketahui)";
				if (!grouped[up]) {
					grouped[up] = { total: 0, terkirim: 0, dalamPengiriman: 0, belumDikirim: 0 };
				}
				grouped[up].total++;
				if (item.status === "Terkirim") grouped[up].terkirim++;
				else if (item.status === "Dalam Pengiriman") grouped[up].dalamPengiriman++;
				else grouped[up].belumDikirim++;
			});

			data = Object.entries(grouped).map(([upbjj, stats]) => ({
				upbjj,
				...stats,
				successRate: Math.round((stats.terkirim / stats.total) * 100) || 0,
			}));
			break;
	}

	laporanData.value = data;
};

const resetFilter = () => {
	filter.jenis = "stok";
	filter.tanggalMulai = "";
	filter.tanggalAkhir = "";
	filter.upbjj = "";
	laporanData.value = [];
};

// Utility
const formatCurrency = (value) => {
	if (value === undefined || value === null) return "Rp 0";
	return `Rp ${Number(value).toLocaleString("id-ID")}`;
};

const capitalize = (value) => {
	if (!value) return "";
	return value.charAt(0).toUpperCase() + value.slice(1);
};

const getStatusClass = (item) => {
	if (item.qty === 0) return "bg-red-100 text-red-800";
	if (item.qty < item.safety) return "bg-orange-100 text-orange-800";
	return "bg-green-100 text-green-800";
};

const getStatusText = (item) => {
	if (item.qty === 0) return "Kosong";
	if (item.qty < item.safety) return "Menipis";
	return "Aman";
};

const getDOStatusClass = (status) => {
	switch (status) {
		case "Terkirim":
			return "bg-green-100 text-green-800";
		case "Dalam Pengiriman":
			return "bg-yellow-100 text-yellow-800";
		case "Belum Dikirim":
			return "bg-gray-100 text-gray-800";
		default:
			return "bg-blue-100 text-blue-800";
	}
};

const getSuccessRateClass = (rate) => {
	if (rate >= 90) return "text-green-600";
	if (rate >= 70) return "text-yellow-600";
	return "text-red-600";
};

// EXPORT: Excel
const exportToExcel = async () => {
	if (!laporanData.value.length) return;

	let exportArray = [];
	if (filter.jenis === "stok") {
		exportArray = laporanData.value.map((r) => ({
			Kode: r.kode,
			Judul: r.judul,
			"UT-Daerah": r.upbjj,
			Stok: r.qty,
			"Safety Stock": r.safety,
			Status: getStatusText(r),
			"Lokasi Rak": r.lokasiRak,
		}));
	} else if (filter.jenis === "do") {
		exportArray = laporanData.value.map((r) => ({
			"Nomor DO": r.nomorDO,
			NIM: r.nim,
			Nama: r.nama,
			Ekspedisi: r.ekspedisi,
			Paket: r.paketNama,
			Tanggal: r.tanggalKirim,
			Status: r.status,
			Total: r.totalHarga,
		}));
	} else if (filter.jenis === "distribusi") {
		exportArray = laporanData.value.map((r) => ({
			"UT-Daerah": r.upbjj,
			"Total DO": r.total,
			Terkirim: r.terkirim,
			"Dalam Pengiriman": r.dalamPengiriman,
			"Belum Dikirim": r.belumDikirim,
			"Success Rate (%)": r.successRate,
		}));
	}

	const worksheet = XLSX.utils.json_to_sheet(exportArray);
	const workbook = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan");

	const wbout = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
	try {
		saveAs(
			new Blob([wbout], { type: "application/octet-stream" }),
			`Laporan_${filter.jenis}_${currentDate}.xlsx`
		);
	} catch (err) {
		console.error("Gagal export Excel:", err);
		alert("Gagal mengekspor Excel. Cek console untuk detail.");
	}
};

// EXPORT: PDF (capture #reportContent)
const exportToPDF = async () => {
	if (!laporanData.value.length) return;

	await nextTick();
	const el = document.getElementById("reportContent");
	if (!el) {
		alert("Elemen laporan tidak ditemukan untuk diekspor.");
		return;
	}

	// Clone element untuk capture tanpa mengganggu UI
	const clone = el.cloneNode(true);
	clone.style.width = "1200px";
	clone.style.padding = "20px";

	const wrapper = document.createElement("div");
	wrapper.appendChild(clone);
	wrapper.style.position = "fixed";
	wrapper.style.left = "-9999px";
	document.body.appendChild(wrapper);

	try {
		const canvas = await html2canvas(clone, { scale: 2, useCORS: true });
		const imgData = canvas.toDataURL("image/png");
		const pdf = new jsPDF("p", "mm", "a4");

		const imgProps = pdf.getImageProperties(imgData);
		const pdfWidth = pdf.internal.pageSize.getWidth();
		const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

		let position = 0;
		pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);

		let remainingHeight = pdfHeight - pdf.internal.pageSize.getHeight();
		let page = 1;
		while (remainingHeight > 0) {
			position = -(pdf.internal.pageSize.getHeight() * page);
			pdf.addPage();
			pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
			remainingHeight -= pdf.internal.pageSize.getHeight();
			page++;
		}

		pdf.save(`Laporan_${filter.jenis}_${currentDate}.pdf`);
	} catch (err) {
		console.error("Gagal export PDF:", err);
		alert("Gagal mengekspor PDF. Cek console untuk detail.");
	} finally {
		document.body.removeChild(wrapper);
	}
};

// Init
onMounted(() => {
	generateLaporan();
});
</script>

<style scoped>
.hidden {
	display: none;
}
</style>
