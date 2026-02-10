<template>
	<view class="page">
		<view class="header">
			<text class="title">投票结果（3选1）</text>
		</view>
		<view class="card">
			<view class="result" v-for="item in results" :key="item.label">
				<view class="label">{{ item.label }}</view>
				<view class="bar">
					<view class="bar-fill" :style="{ width: item.percent + '%' }"></view>
				</view>
				<view class="percent">{{ item.percent }}%</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const results = [
		{ label: "方案A", percent: 45 },
		{ label: "方案B", percent: 30 },
		{ label: "方案C", percent: 25 }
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

	.card {
		margin-top: 20rpx;
		background: #fff;
		border-radius: 18rpx;
		padding: 28rpx;
		box-shadow: 0 12rpx 24rpx rgba(15, 23, 42, 0.06);
	}

	.result {
		display: grid;
		grid-template-columns: 140rpx 1fr 100rpx;
		align-items: center;
		gap: 12rpx;
		margin-bottom: 18rpx;
	}

	.label {
		font-size: 24rpx;
		color: #0f172a;
	}

	.bar {
		height: 14rpx;
		background: #e2e8f0;
		border-radius: 999rpx;
		overflow: hidden;
	}

	.bar-fill {
		height: 100%;
		background: #3290f2;
		border-radius: 999rpx;
	}

	.percent {
		font-size: 24rpx;
		color: #3290f2;
		text-align: right;
	}
</style>
