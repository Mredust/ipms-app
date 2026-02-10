<template>
	<view class="page">
		<view class="header">
			<text class="title">系统设置</text>
			<text class="tip">基础配置与维护</text>
		</view>
		<view class="list">
			<view class="item" v-for="item in settings" :key="item">
				<view class="item-title">{{ item }}</view>
				<view class="arrow">></view>
			</view>
		</view>
	</view>
</template>

<script setup>
	const settings = ["系统参数", "会议室管理", "权限管理", "更新检查", "关于系统"]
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
		border-radius: 14rpx;
		padding: 20rpx 22rpx;
		margin-bottom: 16rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.1);
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.item-title {
		font-size: 24rpx;
		color: #0f172a;
		font-weight: 600;
	}

	.arrow {
		color: #94a3b8;
	}
</style>
