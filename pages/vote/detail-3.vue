<template>
	<view class="page">
		<view class="header">
			<text class="title">投票详情（3选1）</text>
			<text class="tip">请选择一个选项</text>
		</view>
		<view class="card">
			<view class="question">年度重点工作优先级</view>
			<view class="option" :class="{ active: selected === 0 }" @click="selected = 0">方案A</view>
			<view class="option" :class="{ active: selected === 1 }" @click="selected = 1">方案B</view>
			<view class="option" :class="{ active: selected === 2 }" @click="selected = 2">方案C</view>
			<button class="btn" @click="submit">提交投票</button>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue"

	const selected = ref(-1)
	const submit = () => {
		uni.navigateTo({ url: "/pages/vote/result-3" })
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

	.card {
		margin-top: 20rpx;
		background: #fff;
		border-radius: 18rpx;
		padding: 28rpx;
		box-shadow: 0 12rpx 24rpx rgba(15, 23, 42, 0.06);
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.question {
		font-size: 26rpx;
		font-weight: 600;
		color: #0f172a;
	}

	.option {
		padding: 18rpx 20rpx;
		border-radius: 12rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.2);
		color: #475569;
		font-size: 24rpx;
	}

	.option.active {
		border-color: #3290f2;
		background: rgba(50, 144, 242, 0.08);
		color: #3290f2;
	}

	.btn {
		margin-top: 10rpx;
		background: #3290f2;
		color: #fff;
		border-radius: 999rpx;
		font-size: 24rpx;
		padding: 16rpx 0;
	}
</style>
