<template>
	<view class="page">
		<AppNavBar title="省人大常委会第六次会议" :showLeft="true" @left="goBack" />
		<scroll-view class="agenda-list" scroll-y>
			<view class="agenda-item" v-for="item in agenda" :key="item.id">
				<view class="status">
					<view class="status-circle">等待中</view>
				</view>
				<view class="agenda-card" @click="openFiles(item)">
					<view class="card-main">
						<view class="card-title">{{ item.title }}</view>
						<view class="card-meta">汇报人 {{ item.owner }}</view>
						<view class="card-meta">时间 {{ item.time }}</view>
					</view>
					<view class="card-action">
						<view class="action-icon"></view>
						<view class="action-text">议题资料</view>
					</view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
	import AppNavBar from "@/components/AppNavBar.vue"

	const agenda = [
		{
			id: 1,
			title: "关于《中华人民共和国动物防疫法》贯彻实施情况的执法检查报告",
			owner: "胡星海",
			time: "20分钟"
		},
		{
			id: 2,
			title: "关于县人民检察院民事执行监督工作情况的调研报告",
			owner: "孙儒",
			time: "10分钟"
		},
		{
			id: 3,
			title: "关于县人民检察院民事执行监督工作情况的调研报告",
			owner: "王波",
			time: "30分钟"
		}
	]

	const openFiles = (item) => {
		uni.navigateTo({ url: `/pages/agenda-files/index?title=${item.title}` })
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

	.agenda-list {
		height: calc(100vh - 88rpx);
		padding: 20rpx 24rpx;
		box-sizing: border-box;
	}

	.agenda-item {
		display: flex;
		gap: 18rpx;
		margin-bottom: 20rpx;
	}

	.status {
		width: 90rpx;
		display: flex;
		justify-content: center;
	}

	.status-circle {
		width: 70rpx;
		height: 70rpx;
		border-radius: 50%;
		border: 2rpx solid #7db6ff;
		color: #7db6ff;
		font-size: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #ffffff;
		box-shadow: 0 4rpx 10rpx rgba(15, 23, 42, 0.08);
	}

	.agenda-card {
		flex: 1;
		display: flex;
		justify-content: space-between;
		align-items: stretch;
		background: #ffffff;
		border: 1rpx solid #cfe2ff;
		border-radius: 10rpx;
		overflow: hidden;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.08);
	}

	.card-main {
		padding: 20rpx 22rpx;
		flex: 1;
	}

	.card-title {
		font-size: 26rpx;
		color: #111827;
		font-weight: 600;
		line-height: 1.4;
	}

	.card-meta {
		margin-top: 8rpx;
		font-size: 22rpx;
		color: #6b7280;
	}

	.card-action {
		width: 140rpx;
		background: #8fc0ff;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		color: #ffffff;
		gap: 8rpx;
	}

	.action-icon {
		width: 44rpx;
		height: 34rpx;
		border: 2rpx solid #ffffff;
		border-radius: 6rpx;
		position: relative;
	}

	.action-icon::after {
		content: "";
		position: absolute;
		right: -10rpx;
		top: 8rpx;
		width: 14rpx;
		height: 14rpx;
		border: 2rpx solid #ffffff;
		border-radius: 50%;
		background: #8fc0ff;
	}

	.action-text {
		font-size: 22rpx;
	}
</style>
