<template>
	<view class="page">
		<AppNavBar title="会议服务" :showLeft="true" @left="goBack" />
		<view class="content">
			<view class="tip">
				提示：尊敬的领导，本次会议我们将提供以下服务，您可以直接选择服务项，点击下方“发送”即可，我们将在第一时间为你服务，谢谢！
			</view>

			<view class="service-row">
				<view class="service-item" v-for="item in services" :key="item.name" @click="toggleService(item)">
					<view class="icon" :class="{ active: item.active }">{{ item.short }}</view>
					<view class="label">{{ item.name }}</view>
				</view>
			</view>

			<view class="send-wrap">
				<u-button type="primary" size="large" @click="send">发送</u-button>
			</view>

			<view class="record">
				<view class="record-header">
					<text class="record-title">呼叫记录</text>
					<text class="record-refresh">刷新</text>
				</view>
				<view class="record-table">
					<view class="record-row header">
						<text class="col col-index">序号</text>
						<text class="col col-content">内容</text>
						<text class="col col-time">时间</text>
						<text class="col col-status">状态</text>
					</view>
					<view class="record-row" v-for="row in records" :key="row.id">
						<text class="col col-index">{{ row.id }}</text>
						<text class="col col-content">{{ row.content }}</text>
						<text class="col col-time">{{ row.time }}</text>
						<text class="col col-status">{{ row.status }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { reactive } from "vue"
	import AppNavBar from "@/components/AppNavBar.vue"

	const services = reactive([
		{ name: "白开水", short: "水", active: false },
		{ name: "麦克风", short: "风", active: false },
		{ name: "签字笔", short: "笔", active: false },
		{ name: "茶", short: "茶", active: false },
		{ name: "白纸", short: "纸", active: false },
		{ name: "服务员", short: "员", active: false }
	])

	const records = reactive([
		{ id: 1, content: "您好，会议秘书，我需要茶、白纸、服务员", time: "2023-12-12 10:24", status: "未响应" }
	])

	const toggleService = (item) => {
		item.active = !item.active
	}

	const send = () => {
		uni.showToast({ title: "已发送", icon: "none" })
	}

	const goBack = () => {
		uni.navigateBack()
	}
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #f2f4f7;
	}

	.content {
		padding: 20rpx 24rpx 30rpx;
		box-sizing: border-box;
	}

	.tip {
		background: #ffffff;
		padding: 20rpx;
		border-radius: 10rpx;
		font-size: 22rpx;
		color: #334155;
		line-height: 1.6;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
	}

	.service-row {
		margin-top: 28rpx;
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 16rpx;
		background: #ffffff;
		padding: 24rpx;
		border-radius: 10rpx;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
	}

	.service-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10rpx;
	}

	.icon {
		width: 96rpx;
		height: 96rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #45b08c;
		color: #ffffff;
		font-size: 28rpx;
		box-shadow: inset 0 0 12rpx rgba(0, 0, 0, 0.15);
	}

	.icon.active {
		background: #2f8ef4;
	}

	.label {
		font-size: 22rpx;
		color: #475569;
	}

	.send-wrap {
		margin-top: 20rpx;
		display: flex;
		justify-content: center;
	}

	.send-wrap .u-button {
		width: 220rpx;
		border-radius: 6rpx;
		background: #2f8ef4;
	}

	.record {
		margin-top: 26rpx;
		background: #ffffff;
		border-radius: 10rpx;
		padding: 20rpx;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
	}

	.record-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 12rpx;
	}

	.record-title {
		font-size: 24rpx;
		color: #111827;
		font-weight: 600;
	}

	.record-refresh {
		font-size: 22rpx;
		color: #2f8ef4;
	}

	.record-table {
		border: 1rpx solid #e5e7eb;
		border-radius: 8rpx;
		overflow: hidden;
	}

	.record-row {
		display: grid;
		grid-template-columns: 80rpx 1fr 220rpx 140rpx;
		padding: 14rpx 12rpx;
		font-size: 22rpx;
		color: #475569;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.record-row.header {
		background: #f1f5f9;
		color: #111827;
		font-weight: 600;
	}

	.record-row:last-child {
		border-bottom: none;
	}

	.col-content {
		padding-right: 10rpx;
	}
</style>
