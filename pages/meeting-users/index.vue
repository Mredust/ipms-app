<template>
	<view class="page">
		<view class="nav">
			<view class="nav-left" @click="goBack">
				<text class="back-arrow">‹</text>
				<text>返回</text>
			</view>
			<view class="nav-title">搜索人员</view>
			<view class="nav-right"></view>
		</view>

		<view class="search-bar">
			<u-icon name="search" size="28" class="search-icon" />
			<input class="search-input" v-model="keyword" placeholder="搜索" />
		</view>

		<view class="list">
			<view class="chip" v-for="person in filtered" :key="person" @click="selectPerson(person)">
				{{ person }}
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from "vue"

	const keyword = ref("")
	const people = ref([
		"参会人员1",
		"参会人员11",
		"参会人员12",
		"参会人员13",
		"参会人员14",
		"参会人员15",
		"参会人员16",
		"参会人员17",
		"参会人员18",
		"参会人员19",
		"参会人员2",
		"参会人员20",
		"参会人员3",
		"参会人员4",
		"参会人员5",
		"参会人员6",
		"参会人员7",
		"参会人员8",
		"参会人员9",
		"参会人员10"
	])

	const filtered = computed(() => {
		const key = keyword.value.trim()
		if (!key) return people.value
		return people.value.filter((item) => item.includes(key))
	})

	const selectPerson = (name) => {
		uni.setStorageSync("meeting_user", name)
		uni.navigateBack()
	}

	const goBack = () => {
		const pages = getCurrentPages()
		if (pages.length > 1) {
			uni.navigateBack()
			return
		}
		uni.navigateTo({ url: "/pages/login-meeting/index" })
	}
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background: #f5f7fb;
		color: #1f2a37;
		padding-bottom: 24rpx;
	}

	.nav {
		height: 88rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 24rpx;
		background: linear-gradient(180deg, #f8fafc, #eef2f6);
		border-bottom: 1rpx solid #e5e7eb;
	}

	.nav-left {
		display: flex;
		align-items: center;
		gap: 6rpx;
		color: #3b82f6;
		font-size: 28rpx;
	}

	.back-arrow {
		font-size: 40rpx;
		line-height: 1;
	}

	.nav-title {
		font-size: 30rpx;
		font-weight: 600;
		color: #111827;
	}

	.nav-right {
		width: 80rpx;
	}

	.search-bar {
		margin: 16rpx 24rpx;
		background: #ffffff;
		border: 1rpx solid #e5e7eb;
		border-radius: 40rpx;
		display: flex;
		align-items: center;
		gap: 8rpx;
		padding: 10rpx 16rpx;
	}

	.search-icon {
		color: #9ca3af;
	}

	.search-input {
		flex: 1;
		font-size: 24rpx;
		color: #1f2a37;
	}

	.list {
		display: flex;
		flex-wrap: wrap;
		gap: 16rpx;
		padding: 0 24rpx;
	}

	.chip {
		min-width: 140rpx;
		padding: 14rpx 20rpx;
		border-radius: 12rpx;
		border: 2rpx solid #60a5fa;
		color: #2563eb;
		background: #ffffff;
		font-size: 24rpx;
		text-align: center;
	}
</style>
