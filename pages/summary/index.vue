<template>
	<view class="page">
		<view class="header">
			<text class="title">资料汇总</text>
			<text class="tip">会议材料汇总</text>
		</view>
		<view class="list">
			<view class="item" v-for="file in files" :key="file.name" @click="openFile(file)">
				<view class="item-title">{{ file.name }}</view>
				<view class="item-meta">{{ file.type }} · {{ file.size }}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const files = [
		{ name: "会议纪要", type: "PDF", size: "1.1MB", url: "/static/1.jpg" },
		{ name: "会议照片", type: "图片", size: "2.4MB", url: "/static/1.jpg" },
		{ name: "决议清单", type: "Word", size: "780KB", url: "/static/1.jpg" }
	]

	const openFile = (file) => {
		uni.previewImage({ urls: [file.url] })
	}
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #f5f7fb;
		padding: 24rpx 32rpx;
		box-sizing: border-box;
	}

	.header {
		background: #fff;
		padding: 20rpx 24rpx;
		border-radius: 16rpx;
		box-shadow: 0 10rpx 24rpx rgba(15, 23, 42, 0.06);
	}

	.title {
		font-size: 30rpx;
		color: #0f172a;
		font-weight: 600;
	}

	.tip {
		margin-left: 16rpx;
		font-size: 22rpx;
		color: #64748b;
	}

	.list {
		margin-top: 20rpx;
	}

	.item {
		background: #fff;
		border-radius: 16rpx;
		padding: 22rpx 24rpx;
		margin-bottom: 16rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.12);
	}

	.item-title {
		font-size: 26rpx;
		color: #0f172a;
		font-weight: 600;
	}

	.item-meta {
		margin-top: 8rpx;
		font-size: 22rpx;
		color: #64748b;
	}
</style>
