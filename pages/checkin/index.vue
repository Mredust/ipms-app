<template>
	<view class="page">
		<view class="header">
			<text class="title">会议签到</text>
			<text class="tip">当前会议签到情况</text>
		</view>
		<view class="list">
			<view class="item" v-for="person in attendees" :key="person.name">
				<view>
					<view class="name">{{ person.name }}</view>
					<view class="dept">{{ person.dept }}</view>
				</view>
				<view class="status" :class="person.statusClass">{{ person.status }}</view>
			</view>
		</view>
		<button class="btn">一键签到</button>
	</view>
</template>

<script setup>
	const attendees = [
		{ name: "张主任", dept: "党委办公室", status: "已签到", statusClass: "ok" },
		{ name: "李委员", dept: "组织部", status: "未到", statusClass: "wait" },
		{ name: "王委员", dept: "宣传部", status: "未到", statusClass: "wait" }
	]
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #f5f7fb;
		padding: 24rpx 32rpx 40rpx;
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
		display: flex;
		align-items: center;
		justify-content: space-between;
		border: 1rpx solid rgba(50, 144, 242, 0.1);
	}

	.name {
		font-size: 26rpx;
		color: #0f172a;
		font-weight: 600;
	}

	.dept {
		margin-top: 6rpx;
		font-size: 22rpx;
		color: #64748b;
	}

	.status {
		padding: 10rpx 18rpx;
		border-radius: 999rpx;
		font-size: 22rpx;
	}

	.status.ok {
		background: rgba(34, 197, 94, 0.15);
		color: #16a34a;
	}

	.status.wait {
		background: rgba(251, 191, 36, 0.2);
		color: #b45309;
	}

	.btn {
		margin-top: 10rpx;
		background: #3290f2;
		color: #fff;
		border-radius:10rpx;
		font-size: 24rpx;
		padding: 18rpx 0;
	}
</style>
