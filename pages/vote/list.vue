<template>
	<view class="page">
		<AppNavBar title="投票表决" :showLeft="true" @left="goBack" />
		<view class="content">
			<view class="list-title">投票列表</view>
			<view class="table">
				<view class="row header">
					<text class="col col-status">状态</text>
					<text class="col col-title">投票标题</text>
					<text class="col col-action">操作</text>
				</view>
				<view class="row" v-for="item in votes" :key="item.id" @click="openVote(item)">
					<text class="col col-status">{{ item.status }}</text>
					<text class="col col-title">{{ item.title }}</text>
					<view class="col col-action">
						<view class="action-icon"></view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import AppNavBar from "@/components/AppNavBar.vue"

	const votes = [
		{ id: 1, status: "未投票", title: "十八届人大常委会第十一次会议议程草案", path: "/pages/vote/detail-2" },
		{ id: 2, status: "未投票", title: "十八届人大常委会第十一次会议日程", path: "/pages/vote/detail-3" },
		{ id: 3, status: "未投票", title: "关于提请接受吕忠平等代表辞职的议案", path: "/pages/vote/detail-custom" },
		{ id: 4, status: "未投票", title: "任免议案", path: "/pages/vote/detail-2" },
		{ id: 5, status: "未投票", title: "任免议案（检察院）", path: "/pages/vote/detail-3" }
	]

	const openVote = (item) => {
		uni.navigateTo({ url: item.path })
	}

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
		padding: 16rpx 20rpx 24rpx;
	}

	.list-title {
		font-size: 24rpx;
		color: #2563eb;
		margin-bottom: 10rpx;
	}

	.table {
		background: #ffffff;
		border-radius: 8rpx;
		border: 1rpx solid #e5e7eb;
		overflow: hidden;
	}

	.row {
		display: grid;
		grid-template-columns: 120rpx 1fr 80rpx;
		padding: 14rpx 16rpx;
		font-size: 22rpx;
		color: #334155;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.row.header {
		background: #f1f5f9;
		font-weight: 600;
		color: #1f2937;
	}

	.row:last-child {
		border-bottom: none;
	}

	.col-action {
		text-align: center;
		color: #f59e0b;
	}

	.action-icon {
		width: 28rpx;
		height: 28rpx;
		border: 2rpx solid #f59e0b;
		border-radius: 4rpx;
		margin: 0 auto;
		position: relative;
	}

	.action-icon::after {
		content: "";
		position: absolute;
		left: 6rpx;
		top: 6rpx;
		width: 12rpx;
		height: 12rpx;
		border: 2rpx solid #f59e0b;
		border-top: none;
		border-left: none;
	}
</style>
