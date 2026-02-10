<template>
	<view class="page">
		<AppNavBar title="议程文件" :showLeft="true" @left="goBack" />
		<view class="list">
			<view class="file" v-for="file in files" :key="file.name" @click="openFile(file)">
				<view class="file-icon" :class="file.type.toLowerCase()">{{ file.type }}</view>
				<view class="file-name">{{ file.name }}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue"
	import AppNavBar from "@/components/AppNavBar.vue"

	const files = ref([
		{ name: "TVC案例.pdf", type: "PDF", url: "/static/1.jpg" },
		{ name: "关于学术委员会委员调整提名的议案材料.pptx", type: "PPT", url: "/static/1.jpg" },
		{ name: "关于更换教学委员会主任的议案材料.pptx", type: "PPT", url: "/static/1.jpg" },
		{ name: "石油石化39.pptx", type: "PPT", url: "/static/1.jpg" },
		{ name: "通用年会执行手册.xlsx", type: "XLS", url: "/static/1.jpg" }
	])

	const openFile = (file) => {
		uni.previewImage({ urls: [file.url] })
	}

	const goBack = () => {
		uni.navigateBack()
	}
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #f2f4f7;
	}

	.list {
		padding: 12rpx 0 24rpx;
	}

	.file {
		display: flex;
		align-items: center;
		gap: 16rpx;
		padding: 18rpx 24rpx;
		background: #ffffff;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.file-icon {
		width: 48rpx;
		height: 48rpx;
		border-radius: 6rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 18rpx;
		color: #ffffff;
		font-weight: 600;
	}

	.file-icon.pdf {
		background: #e53935;
	}

	.file-icon.ppt {
		background: #f39c12;
	}

	.file-icon.xls {
		background: #2e7d32;
	}

	.file-name {
		font-size: 24rpx;
		color: #111827;
	}
</style>
