<template>
	<view class="page">
		<view class="header">
			<text class="title">会议空间</text>
			<text class="tip">签到与资料汇总</text>
		</view>

		<view class="section">
			<view class="section-title">当前会议</view>
			<view class="meeting" @click="goCheckin">
				<view class="meeting-title">第十二次党委会议</view>
				<view class="meeting-meta">10:00 - 11:30 · 一号会议室</view>
			</view>
		</view>

		<view class="section">
			<view class="section-title">快捷入口</view>
			<view class="grid">
				<view class="card" v-for="item in shortcuts" :key="item.title" @click="go(item.path)">
					{{ item.title }}
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const shortcuts = [
		{ title: "历史会议", path: "/pages/history/index" },
		{ title: "通知消息", path: "/pages/notifications/index" },
		{ title: "资料汇总", path: "/pages/summary/index" },
		{ title: "会议统计", path: "/pages/statistics/index" },
		{ title: "系统设置", path: "/pages/system/index" }
	]

	const go = (path) => {
		uni.navigateTo({ url: path })
	}

	const goCheckin = () => {
		uni.navigateTo({ url: "/pages/checkin/index" })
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

	.section {
		margin-top: 20rpx;
		background: #fff;
		border-radius: 16rpx;
		padding: 22rpx;
		box-shadow: 0 10rpx 24rpx rgba(15, 23, 42, 0.05);
	}

	.section-title {
		font-size: 26rpx;
		color: #0f172a;
		font-weight: 600;
		margin-bottom: 16rpx;
	}

	.meeting {
		padding: 20rpx;
		border-radius: 14rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.12);
		background: rgba(50, 144, 242, 0.06);
	}

	.meeting-title {
		font-size: 26rpx;
		color: #0f172a;
		font-weight: 600;
	}

	.meeting-meta {
		margin-top: 6rpx;
		font-size: 22rpx;
		color: #64748b;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 16rpx;
	}

	.card {
		padding: 20rpx;
		border-radius: 12rpx;
		background: #f8fafc;
		border: 1rpx solid rgba(50, 144, 242, 0.12);
		text-align: center;
		font-size: 22rpx;
		color: #475569;
	}
</style>
