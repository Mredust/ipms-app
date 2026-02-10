<template>
	<view class="page">
		<AppNavBar title="内部沟通" :showLeft="true" @left="goBack" />
		<view class="content">
			<view class="left">
				<view class="search">
					<u-input v-model="search" placeholder="搜索" clearable class="u-input" />
				</view>
				<scroll-view class="people" scroll-y>
					<view class="person" v-for="person in filteredPeople" :key="person.name" :class="{ active: person.name === activePerson }" @click="activePerson = person.name">
						<view class="person-name">{{ person.name }}</view>
					</view>
				</scroll-view>
			</view>

			<view class="right">
				<view class="chat-tip">可以一对一沟通和一对所有发消息</view>
				<scroll-view class="chat-body" scroll-y>
					<view class="msg" v-for="msg in messages" :key="msg.id" :class="{ self: msg.self }">
						<view class="avatar"></view>
						<view class="bubble">
							<view class="msg-meta">{{ msg.name }} · {{ msg.time }}</view>
							<view class="msg-text">{{ msg.text }}</view>
						</view>
					</view>
				</scroll-view>
				<view class="chat-input">
					<u-input v-model="message" placeholder="请分享你的言论..." class="u-input" />
					<u-button type="primary" @click="send">发送</u-button>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from "vue"
	import AppNavBar from "@/components/AppNavBar.vue"

	const search = ref("")
	const activePerson = ref("所有人")
	const message = ref("")

	const people = [
		{ name: "所有人" },
		{ name: "主持人" },
		{ name: "代表1" },
		{ name: "代表2" },
		{ name: "代表3" },
		{ name: "代表4" },
		{ name: "代表5" },
		{ name: "代表6" }
	]

	const filteredPeople = computed(() => {
		const keyword = search.value.trim()
		if (!keyword) return people
		return people.filter((p) => p.name.includes(keyword))
	})

	const messages = ref([
		{ id: 1, name: "代表1", time: "2023-12-30 13:27", text: "收到", self: false },
		{ id: 2, name: "我", time: "2023-12-30 13:28", text: "开会会别走", self: true },
		{ id: 3, name: "代表2", time: "2023-12-30 13:29", text: "好的", self: false },
		{ id: 4, name: "代表1", time: "2023-12-30 14:41", text: "汇报材料已准备好，在你的会议资料文件夹里", self: false }
	])

	const send = () => {
		if (!message.value.trim()) return
		messages.value.push({
			id: Date.now(),
			name: "我",
			time: "刚刚",
			text: message.value.trim(),
			self: true
		})
		message.value = ""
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
		display: flex;
		gap: 16rpx;
		padding: 16rpx 20rpx 24rpx;
		box-sizing: border-box;
		height: calc(100vh - 88rpx);
	}

	.left {
		width: 26vw;
		min-width: 220rpx;
		background: #ffffff;
		border-radius: 12rpx;
		box-shadow: 0 10rpx 24rpx rgba(15, 23, 42, 0.08);
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.search {
		padding: 12rpx;
		background: #f8fafc;
		border-bottom: 1rpx solid #e5e7eb;
	}

	.people {
		flex: 1;
	}

	.person {
		padding: 18rpx 16rpx;
		border-bottom: 1rpx solid #eef2f7;
		font-size: 24rpx;
		color: #475569;
	}

	.person.active {
		background: #e0efff;
		color: #1d4ed8;
		font-weight: 600;
	}

	.person-name {
		letter-spacing: 1rpx;
	}

	.right {
		flex: 1;
		background: #ffffff;
		border-radius: 12rpx;
		box-shadow: 0 10rpx 24rpx rgba(15, 23, 42, 0.08);
		display: flex;
		flex-direction: column;
		padding: 16rpx;
		box-sizing: border-box;
	}

	.chat-tip {
		align-self: flex-end;
		background: #2f8ef4;
		color: #ffffff;
		padding: 10rpx 16rpx;
		border-radius: 6rpx;
		font-size: 22rpx;
		margin-bottom: 12rpx;
	}

	.chat-body {
		flex: 1;
		padding: 8rpx 4rpx;
	}

	.msg {
		display: flex;
		align-items: flex-start;
		gap: 12rpx;
		margin-bottom: 16rpx;
	}

	.msg.self {
		flex-direction: row-reverse;
	}

	.avatar {
		width: 48rpx;
		height: 48rpx;
		border-radius: 50%;
		background: #cbd5f5;
		flex-shrink: 0;
	}

	.bubble {
		max-width: 60%;
		background: #f1f5f9;
		padding: 12rpx 16rpx;
		border-radius: 8rpx;
	}

	.msg.self .bubble {
		background: #2f8ef4;
		color: #ffffff;
	}

	.msg-meta {
		font-size: 20rpx;
		color: rgba(71, 85, 105, 0.7);
		margin-bottom: 6rpx;
	}

	.msg.self .msg-meta {
		color: rgba(255, 255, 255, 0.8);
	}

	.msg-text {
		font-size: 24rpx;
		line-height: 1.5;
	}

	.chat-input {
		display: flex;
		gap: 12rpx;
		align-items: center;
		padding-top: 12rpx;
		border-top: 1rpx solid #e5e7eb;
	}

	.search .u-input,
	.chat-input .u-input {
		border: 1rpx solid #cbd5f5;
		border-radius: 6rpx;
		padding: 6rpx 10rpx;
		background: #ffffff;
	}

	.chat-input .u-button {
		background: #2f8ef4;
	}
</style>
