<template>
	<view class="page">
		<AppNavBar title="与会情况" :showLeft="true" @left="goBack" />
		<view class="content">
			<view class="sidebar">
				<view class="side-item active">参会人员</view>
				<view class="side-item">座位示意</view>
			</view>
			<view class="main">
				<view class="tabs">
					<view class="tab active">参会人员</view>
					<view class="tab">签到</view>
					<view class="tab">未签到</view>
				</view>
				<view class="table">
					<view class="row header">
						<text class="col col-name">姓名</text>
						<text class="col col-seat">座位号</text>
						<text class="col col-status">状态</text>
					</view>
					<view class="row" v-for="item in people" :key="item.name">
						<text class="col col-name">{{ item.name }}</text>
						<text class="col col-seat">{{ item.seat }}</text>
						<text class="col col-status">{{ item.status }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import AppNavBar from "@/components/AppNavBar.vue"

	const people = [
		{ name: "代表10", seat: "A10", status: "未签到" },
		{ name: "代表5", seat: "A05", status: "未签到" },
		{ name: "代表8", seat: "A08", status: "未签到" },
		{ name: "代表7", seat: "A07", status: "未签到" },
		{ name: "代表3", seat: "A03", status: "未签到" },
		{ name: "代表4", seat: "A04", status: "未签到" },
		{ name: "代表9", seat: "A09", status: "未签到" },
		{ name: "代表6", seat: "A06", status: "未签到" }
	]

	const goBack = () => {
		uni.navigateBack()
	}
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #eef2f7;
	}

	.content {
		display: flex;
		height: calc(100vh - 88rpx);
	}

	.sidebar {
		width: 180rpx;
		background: #e7f0ff;
		padding: 12rpx 0;
		display: flex;
		flex-direction: column;
		gap: 10rpx;
	}

	.side-item {
		padding: 16rpx 12rpx;
		font-size: 22rpx;
		color: #1e293b;
		text-align: center;
	}

	.side-item.active {
		background: #cfe3ff;
		color: #1d4ed8;
		font-weight: 600;
	}

	.main {
		flex: 1;
		background: #ffffff;
		padding: 16rpx 20rpx;
	}

	.tabs {
		display: flex;
		gap: 12rpx;
		margin-bottom: 12rpx;
	}

	.tab {
		padding: 8rpx 18rpx;
		border-radius: 6rpx;
		border: 1rpx solid #cbd5f5;
		font-size: 22rpx;
		color: #334155;
	}

	.tab.active {
		background: #3b82f6;
		color: #ffffff;
		border-color: #3b82f6;
	}

	.table {
		border: 1rpx solid #e5e7eb;
		border-radius: 6rpx;
		overflow: hidden;
	}

	.row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		padding: 12rpx 16rpx;
		font-size: 22rpx;
		color: #334155;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.row.header {
		background: #f1f5f9;
		color: #1f2937;
		font-weight: 600;
	}

	.row:last-child {
		border-bottom: none;
	}

	.col-status {
		color: #3b82f6;
	}
</style>
