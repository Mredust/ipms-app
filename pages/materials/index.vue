<template>
	<view class="page">
		<AppNavBar title="会议资料" :showLeft="true" @left="goBack">
			<view class="nav-dot" @click="toggleMenu">···</view>
		</AppNavBar>
		<view class="content">
			<view class="toolbar">
				<view class="folder-select" @click="pickerShow = true">
					<text class="folder-text">{{ folder }}</text>
					<text class="folder-arrow">∨</text>
				</view>
			</view>

			<view class="list">
				<view class="row" v-for="item in folders" :key="item.name">
					<view class="folder-icon"></view>
					<view class="row-title">
						<view class="name">{{ item.name }}</view>
						<view class="count">(文件数 {{ item.count }})</view>
					</view>
				</view>
			</view>

			<view v-if="menuOpen" class="menu">
				<view class="menu-item">上传批注</view>
				<view class="menu-item">下载至邮箱</view>
				<view class="menu-item">文件传阅</view>
			</view>
		</view>
		<u-picker :show="pickerShow" :columns="pickerColumns" @confirm="onPickerConfirm" @cancel="pickerShow = false" />
	</view>
</template>

<script setup>
	import { ref } from "vue"
	import AppNavBar from "@/components/AppNavBar.vue"

	const menuOpen = ref(false)
	const folders = [
		{ name: "县十八届人大常委会第一项议题", count: 5 },
		{ name: "县十八届人大常委会第十一次会议议程草案", count: 1 },
		{ name: "关于县人民检察院民事执行监督工作情况的调研报告", count: 1 },
		{ name: "文件传阅", count: 0 }
	]
	const folder = ref(folders[0].name)
	const pickerShow = ref(false)
	const pickerColumns = ref([folders.map((item) => item.name)])

	const toggleMenu = () => {
		menuOpen.value = !menuOpen.value
	}

	const onPickerConfirm = (e) => {
		const value = Array.isArray(e.value) ? e.value[0] : e.value
		if (value) folder.value = value
		pickerShow.value = false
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

	.content {
		padding: 16rpx 20rpx 24rpx;
		position: relative;
	}

	.nav-dot {
		color: #3290f2;
		font-size: 28rpx;
		padding: 4rpx 10rpx;
	}

	.toolbar {
		display: flex;
		justify-content: flex-end;
		margin-bottom: 12rpx;
	}

	.folder-select {
		width: 320rpx;
		border: 1rpx solid #cbd5f5;
		border-radius: 8rpx;
		padding: 10rpx 12rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #ffffff;
		color: #2563eb;
		font-size: 24rpx;
	}

	.folder-text {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.folder-arrow {
		margin-left: 8rpx;
		font-size: 20rpx;
		color: #2563eb;
	}

	.list {
		background: #ffffff;
		border-radius: 10rpx;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
		overflow: hidden;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 16rpx;
		padding: 18rpx 20rpx;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.row:last-child {
		border-bottom: none;
	}

	.folder-icon {
		width: 40rpx;
		height: 30rpx;
		background: #f4c430;
		border-radius: 6rpx 6rpx 4rpx 4rpx;
		position: relative;
	}

	.folder-icon::before {
		content: "";
		position: absolute;
		left: 0;
		top: -8rpx;
		width: 20rpx;
		height: 10rpx;
		background: #f4c430;
		border-radius: 6rpx 6rpx 0 0;
	}

	.row-title {
		display: flex;
		align-items: center;
		gap: 8rpx;
		flex-wrap: wrap;
	}

	.name {
		font-size: 24rpx;
		color: #111827;
	}

	.count {
		font-size: 22rpx;
		color: #94a3b8;
	}

	.menu {
		position: absolute;
		right: 24rpx;
		top: 16rpx;
		background: #ffffff;
		border: 1rpx solid #e5e7eb;
		border-radius: 10rpx;
		box-shadow: 0 10rpx 20rpx rgba(15, 23, 42, 0.12);
		z-index: 5;
	}

	.menu-item {
		padding: 16rpx 20rpx;
		font-size: 22rpx;
		color: #3290f2;
		border-bottom: 1rpx solid #eef2f7;
	}

	.menu-item:last-child {
		border-bottom: none;
	}

</style>
