<template>
	<view class="page">
		<view class="header">
			<text class="title">历史会议</text>
			<text class="tip">会议记录查询</text>
		</view>
		<view class="list">
			<view class="item" v-for="item in meetings" :key="item.title">
				<view class="item-title">{{ item.title }}</view>
				<view class="item-meta">{{ item.time }} · {{ item.room }}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const meetings = [
		{ title: "第十一次党委会议", time: "2025-12-15", room: "一号会议室" },
		{ title: "第十次党委会议", time: "2025-11-10", room: "一号会议室" },
		{ title: "年度总结会议", time: "2025-10-05", room: "报告厅" }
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
