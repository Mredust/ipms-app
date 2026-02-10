<template>
	<view class="page">
		<view class="header">
			<text class="title">会议统计</text>
			<text class="tip">数据概览</text>
		</view>
		<view class="grid">
			<view class="card" v-for="stat in stats" :key="stat.label">
				<view class="value">{{ stat.value }}</view>
				<view class="label">{{ stat.label }}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const stats = [
		{ label: "参会人数", value: "38" },
		{ label: "议题数量", value: "12" },
		{ label: "文件资料", value: "54" },
		{ label: "投票次数", value: "4" }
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

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 18rpx;
		margin-top: 20rpx;
	}

	.card {
		background: #fff;
		border-radius: 16rpx;
		padding: 26rpx 20rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.12);
		text-align: center;
		box-shadow: 0 10rpx 24rpx rgba(15, 23, 42, 0.05);
	}

	.value {
		font-size: 36rpx;
		color: #3290f2;
		font-weight: 600;
	}

	.label {
		margin-top: 8rpx;
		font-size: 22rpx;
		color: #475569;
	}
</style>
