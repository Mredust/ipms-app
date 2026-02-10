<template>
	<view class="page">
		<view class="header">
			<text class="title">通知消息</text>
			<text class="tip">会议通知与公告</text>
		</view>
		<view class="list">
			<view class="item" v-for="item in notices" :key="item.title">
				<view class="item-title">{{ item.title }}</view>
				<view class="item-meta">{{ item.time }}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const notices = [
		{ title: "会议资料已更新", time: "09:20" },
		{ title: "请提前10分钟入场", time: "08:50" },
		{ title: "会议地点调整至一号厅", time: "昨日" }
	]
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
