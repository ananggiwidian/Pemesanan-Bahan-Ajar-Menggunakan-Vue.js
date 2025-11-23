<template>
	<div class="min-h-screen bg-gray-100">
		<!-- Navbar -->
		<nav class="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
			<h1 class="text-2xl font-bold text-blue-700">SITTA UT</h1>
		</nav>

		<!-- Header -->
		<section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6 text-center">
			<h2 class="text-2xl md:text-3xl font-bold mb-2">Dashboard Analytics</h2>
			<p class="text-sm md:text-lg max-w-2xl mx-auto">
				Monitor performa sistem, statistik real-time, dan analytics distribusi bahan ajar UT.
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
			<!-- Statistik Utama -->
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
				<div class="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
					<div class="flex items-center">
						<div class="flex-shrink-0">
							<div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
								<svg
									class="w-6 h-6 text-blue-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
									/>
								</svg>
							</div>
						</div>
						<div class="ml-4">
							<p class="text-sm font-medium text-gray-600">Total Stok Bahan Ajar</p>
							<p class="text-2xl font-bold text-gray-900">{{ totalItems }}</p>
						</div>
					</div>
					<div class="mt-2">
						<span :class="stokTrendClass" class="text-sm font-medium">
							{{ stokTrend > 0 ? "+" : "" }}{{ stokTrend }}% dari bulan lalu
						</span>
					</div>
				</div>

				<div class="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
					<div class="flex items-center">
						<div class="flex-shrink-0">
							<div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
								<svg
									class="w-6 h-6 text-green-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
									/>
								</svg>
							</div>
						</div>
						<div class="ml-4">
							<p class="text-sm font-medium text-gray-600">DO Terkirim</p>
							<p class="text-2xl font-bold text-gray-900">{{ doTerkirim }}</p>
						</div>
					</div>
					<div class="mt-2">
						<span class="text-sm font-medium text-green-600">
							{{ successRate }}% success rate
						</span>
					</div>
				</div>

				<div class="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
					<div class="flex items-center">
						<div class="flex-shrink-0">
							<div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
								<svg
									class="w-6 h-6 text-yellow-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
						</div>
						<div class="ml-4">
							<p class="text-sm font-medium text-gray-600">Dalam Pengiriman</p>
							<p class="text-2xl font-bold text-gray-900">{{ doDalamPengiriman }}</p>
						</div>
					</div>
					<div class="mt-2">
						<span class="text-sm font-medium text-yellow-600">
							Avg. {{ avgDeliveryTime }} hari
						</span>
					</div>
				</div>

				<div class="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
					<div class="flex items-center">
						<div class="flex-shrink-0">
							<div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
								<svg
									class="w-6 h-6 text-red-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
									/>
								</svg>
							</div>
						</div>
						<div class="ml-4">
							<p class="text-sm font-medium text-gray-600">Stok Menipis</p>
							<p class="text-2xl font-bold text-gray-900">{{ stokMenipis }}</p>
						</div>
					</div>
					<div class="mt-2">
						<span class="text-sm font-medium text-red-600"> Butuh restock segera </span>
					</div>
				</div>
			</div>

			<!-- Charts & Analytics -->
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
				<!-- Distribusi DO per Bulan -->
				<div class="bg-white p-6 rounded-lg shadow">
					<h3 class="text-lg font-bold mb-4 text-gray-800">Distribusi DO per Bulan</h3>
					<div class="h-64">
						<div
							v-for="(month, index) in monthlyDistribution"
							:key="month.name"
							class="flex items-center mb-2"
						>
							<div class="w-24 text-sm text-gray-600">{{ month.name }}</div>
							<div class="flex-1 bg-gray-200 rounded-full h-4">
								<div
									:class="getChartColor(index)"
									class="h-4 rounded-full transition-all duration-500"
									:style="{ width: month.percentage + '%' }"
								></div>
							</div>
							<div class="w-12 text-right text-sm font-semibold">{{ month.count }}</div>
						</div>
					</div>
				</div>

				<!-- Status Stok per UT-Daerah -->
				<div class="bg-white p-6 rounded-lg shadow">
					<h3 class="text-lg font-bold mb-4 text-gray-800">Status Stok per UT-Daerah</h3>
					<div class="h-64 overflow-y-auto">
						<div
							v-for="region in regionalStock"
							:key="region.upbjj"
							class="mb-4 p-3 bg-gray-50 rounded-lg"
						>
							<div class="flex justify-between items-center mb-2">
								<span class="font-semibold text-blue-600">{{ region.upbjj }}</span>
								<span class="text-sm text-gray-500">{{ region.total }} items</span>
							</div>
							<div class="flex space-x-1">
								<div
									v-for="status in region.statuses"
									:key="status.type"
									:class="status.color"
									class="h-2 rounded-full flex-1"
									:style="{ width: status.percentage + '%' }"
									:title="`${status.type}: ${status.count}`"
								></div>
							</div>
							<div class="flex justify-between text-xs text-gray-500 mt-1">
								<span>Aman: {{ region.aman }}</span>
								<span>Menipis: {{ region.menipis }}</span>
								<span>Kosong: {{ region.kosong }}</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Recent Activity & Alerts -->
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
				<!-- Aktivitas Terbaru -->
				<div class="bg-white p-6 rounded-lg shadow">
					<h3 class="text-lg font-bold mb-4 text-gray-800">Aktivitas Terbaru</h3>
					<div class="space-y-4">
						<div
							v-for="activity in recentActivities"
							:key="activity.id"
							class="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
						>
							<div
								:class="activity.iconBg"
								class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
							>
								<svg
									class="w-4 h-4 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										:d="activity.iconPath"
									/>
								</svg>
							</div>
							<div class="flex-1">
								<p class="text-sm font-medium text-gray-900">{{ activity.title }}</p>
								<p class="text-xs text-gray-500">{{ activity.description }}</p>
								<p class="text-xs text-gray-400 mt-1">{{ activity.time }}</p>
							</div>
							<span
								:class="activity.statusClass"
								class="px-2 py-1 rounded-full text-xs font-semibold"
							>
								{{ activity.status }}
							</span>
						</div>
					</div>
				</div>

				<!-- Alert & Notifikasi -->
				<div class="bg-white p-6 rounded-lg shadow">
					<h3 class="text-lg font-bold mb-4 text-gray-800">Alert & Notifikasi</h3>
					<div class="space-y-3">
						<div
							v-for="alert in alerts"
							:key="alert.id"
							:class="alert.bgColor"
							class="p-4 rounded-lg border-l-4"
							:style="{ borderLeftColor: alert.borderColor }"
						>
							<div class="flex items-start">
								<div class="flex-shrink-0">
									<svg
										class="w-5 h-5 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											:d="alert.icon"
										/>
									</svg>
								</div>
								<div class="ml-3">
									<p class="text-sm font-medium text-white">{{ alert.title }}</p>
									<p class="text-sm text-white opacity-90 mt-1">{{ alert.message }}</p>
									<p class="text-xs text-white opacity-75 mt-2">{{ alert.time }}</p>
								</div>
							</div>
						</div>

						<!-- Quick Actions -->
						<div class="mt-6 pt-4 border-t border-gray-200">
							<h4 class="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h4>
							<div class="grid grid-cols-2 gap-2">
								<button
									@click="goToStok"
									class="px-3 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700 transition-colors"
								>
									Cek Stok
								</button>
								<button
									@click="goToTracking"
									class="px-3 py-2 bg-green-600 text-white rounded text-sm font-medium hover:bg-green-700 transition-colors"
								>
									Tracking DO
								</button>
								<button
									@click="goToLaporan"
									class="px-3 py-2 bg-purple-600 text-white rounded text-sm font-medium hover:bg-purple-700 transition-colors"
								>
									Generate Laporan
								</button>
								<button
									@click="refreshData"
									class="px-3 py-2 bg-gray-600 text-white rounded text-sm font-medium hover:bg-gray-700 transition-colors"
								>
									Refresh Data
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Performance Metrics -->
			<div class="mt-8 bg-white p-6 rounded-lg shadow">
				<h3 class="text-lg font-bold mb-4 text-gray-800">Performance Metrics</h3>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div class="text-center">
						<div class="text-3xl font-bold text-blue-600">{{ deliveryPerformance }}%</div>
						<p class="text-sm text-gray-600 mt-1">Delivery Performance</p>
						<div class="w-full bg-gray-200 rounded-full h-2 mt-2">
							<div
								class="bg-blue-600 h-2 rounded-full"
								:style="{ width: deliveryPerformance + '%' }"
							></div>
						</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold text-green-600">{{ stockAccuracy }}%</div>
						<p class="text-sm text-gray-600 mt-1">Stock Accuracy</p>
						<div class="w-full bg-gray-200 rounded-full h-2 mt-2">
							<div
								class="bg-green-600 h-2 rounded-full"
								:style="{ width: stockAccuracy + '%' }"
							></div>
						</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold text-purple-600">{{ customerSatisfaction }}%</div>
						<p class="text-sm text-gray-600 mt-1">Customer Satisfaction</p>
						<div class="w-full bg-gray-200 rounded-full h-2 mt-2">
							<div
								class="bg-purple-600 h-2 rounded-full"
								:style="{ width: customerSatisfaction + '%' }"
							></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { dataBahanAjar } from "../dataBahanAjar.js";

const router = useRouter();

// State
const refreshInterval = ref(null);

// Computed - Statistik Utama
const totalItems = computed(() => dataBahanAjar.stok.length);
const stokTrend = computed(() => +5); // Simulasi trend

const doTerkirim = computed(() => {
	return Object.values(dataBahanAjar.tracking).filter((item) => item.status === "Terkirim").length;
});

const doDalamPengiriman = computed(() => {
	return Object.values(dataBahanAjar.tracking).filter((item) => item.status === "Dalam Pengiriman")
		.length;
});

const stokMenipis = computed(() => {
	return dataBahanAjar.stok.filter((item) => item.qty < item.safety && item.qty > 0).length;
});

const successRate = computed(() => {
	const totalDO = Object.keys(dataBahanAjar.tracking).length;
	return totalDO > 0 ? Math.round((doTerkirim.value / totalDO) * 100) : 0;
});

const avgDeliveryTime = computed(() => 3); // Simulasi

const stokTrendClass = computed(() => (stokTrend.value >= 0 ? "text-green-600" : "text-red-600"));

// Computed - Charts Data
const monthlyDistribution = computed(() => {
	const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"];
	const maxCount = 50;

	return months.map((month) => ({
		name: month,
		count: Math.floor(Math.random() * 40) + 10,
		percentage: Math.floor(((Math.random() * 40 + 10) / maxCount) * 100),
	}));
});

const regionalStock = computed(() => {
	const regions = [...new Set(dataBahanAjar.stok.map((item) => item.upbjj))];

	return regions.map((upbjj) => {
		const items = dataBahanAjar.stok.filter((item) => item.upbjj === upbjj);
		const aman = items.filter((item) => item.qty >= item.safety).length;
		const menipis = items.filter((item) => item.qty < item.safety && item.qty > 0).length;
		const kosong = items.filter((item) => item.qty === 0).length;
		const total = items.length;

		return {
			upbjj,
			total,
			aman,
			menipis,
			kosong,
			statuses: [
				{ type: "Aman", count: aman, percentage: (aman / total) * 100, color: "bg-green-500" },
				{
					type: "Menipis",
					count: menipis,
					percentage: (menipis / total) * 100,
					color: "bg-yellow-500",
				},
				{ type: "Kosong", count: kosong, percentage: (kosong / total) * 100, color: "bg-red-500" },
			],
		};
	});
});

// Computed - Recent Activities
const recentActivities = computed(() => [
	{
		id: 1,
		title: "DO Baru Ditambahkan",
		description: "DO2024-0123 untuk NIM 12345678",
		time: "5 menit lalu",
		iconBg: "bg-blue-500",
		iconPath: "M12 6v6m0 0v6m0-6h6m-6 0H6",
		status: "Baru",
		statusClass: "bg-blue-100 text-blue-800",
	},
	{
		id: 2,
		title: "Stok Diperbarui",
		description: "EKMA4116 - Pengantar Manajemen",
		time: "1 jam lalu",
		iconBg: "bg-green-500",
		iconPath:
			"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
		status: "Updated",
		statusClass: "bg-green-100 text-green-800",
	},
	{
		id: 3,
		title: "DO Terkirim",
		description: "DO2024-0118 berhasil dikirim",
		time: "2 jam lalu",
		iconBg: "bg-purple-500",
		iconPath:
			"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
		status: "Selesai",
		statusClass: "bg-purple-100 text-purple-800",
	},
]);

// Computed - Alerts
const alerts = computed(() => [
	{
		id: 1,
		title: "Stok Menipis",
		message: "5 item bahan ajar mendekati safety stock",
		time: "Baru saja",
		bgColor: "bg-orange-500",
		borderColor: "#f97316",
		icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z",
	},
	{
		id: 2,
		title: "DO Tertunda",
		message: "3 DO belum diproses lebih dari 2 hari",
		time: "1 jam lalu",
		bgColor: "bg-red-500",
		borderColor: "#ef4444",
		icon: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
	},
]);

// Computed - Performance Metrics
const deliveryPerformance = computed(() => 92);
const stockAccuracy = computed(() => 88);
const customerSatisfaction = computed(() => 95);

// Methods
const getChartColor = (index) => {
	const colors = [
		"bg-blue-500",
		"bg-green-500",
		"bg-yellow-500",
		"bg-red-500",
		"bg-purple-500",
		"bg-indigo-500",
	];
	return colors[index % colors.length];
};

const goToStok = () => router.push("/stok");
const goToTracking = () => router.push("/tracking");
const goToLaporan = () => router.push("/laporan");

const refreshData = () => {
	// Simulasi refresh data
	console.log("Refreshing dashboard data...");
};

// Watchers
watch(successRate, (newRate) => {
	console.log(`Success rate updated: ${newRate}%`);
});

// Lifecycle
onMounted(() => {
	// Auto-refresh setiap 30 detik
	refreshInterval.value = setInterval(() => {
		console.log("Auto-refreshing dashboard...");
	}, 30000);
});

// Cleanup
import { onUnmounted } from "vue";
onUnmounted(() => {
	if (refreshInterval.value) {
		clearInterval(refreshInterval.value);
	}
});
</script>

<style scoped>
/* Custom animations for charts */
.chart-bar {
	transition: width 0.5s ease-in-out;
}

/* Hover effects */
.hover-lift:hover {
	transform: translateY(-2px);
	transition: transform 0.2s ease-in-out;
}
</style>
