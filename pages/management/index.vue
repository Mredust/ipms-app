<template>
	<view class="page">
		<AppNavBar title="会议管理" :showLeft="true" @left="goBack" />
		<view class="content">
			<view class="sidebar">
				<view
					v-for="item in menus"
					:key="item.key"
					class="side-item"
					:class="{ active: activeKey === item.key }"
					@click="activeKey = item.key"
				>
					<u-icon :name="item.icon" color="#10b8e9" size="28" class="side-icon" />
					<text>{{ item.label }}</text>
				</view>
			</view>
			<view class="main">
				<template v-if="activeKey === 'screen'">
					<view class="section-title">当前同屏</view>
					<view class="status-row">
						<view class="avatar"></view>
						<text>当前无同屏</text>
					</view>
					<view class="divider"></view>
					<view class="section-title">用户权限修改</view>
					<view class="table screen-table">
						<view class="row header">
							<text class="col">姓名</text>
							<text class="col center">同屏权限</text>
							<text class="col center">投影权限</text>
							<text class="col center">同屏</text>
							<text class="col center">投影</text>
						</view>
						<view class="row" v-for="user in screenUsers" :key="user.name">
							<view class="col name-col">
								<view class="avatar small"></view>
								<text>{{ user.name }}</text>
							</view>
							<view class="col center">
								<switch :checked="user.screenAuth" color="#10b8e9" @change="user.screenAuth = $event.detail.value" />
							</view>
							<view class="col center">
								<switch :checked="user.projectAuth" color="#10b8e9" @change="user.projectAuth = $event.detail.value" />
							</view>
							<view class="col center">
								<switch :checked="user.screen" color="#10b8e9" @change="user.screen = $event.detail.value" />
							</view>
							<view class="col center">
								<switch :checked="user.project" color="#10b8e9" @change="user.project = $event.detail.value" />
							</view>
						</view>
					</view>
				</template>

				<template v-else-if="activeKey === 'vote'">
					<view class="main-header">
						<text class="main-title">投票列表</text>
						<view class="primary-btn">新增投票</view>
					</view>
					<view class="table vote-table">
						<view class="row header">
							<text class="col col-index">序号</text>
							<text class="col col-title">标题</text>
							<text class="col center">显示</text>
							<text class="col center">开启</text>
							<text class="col center">结果</text>
						</view>
						<view class="row" v-for="vote in votes" :key="vote.id">
							<text class="col col-index">{{ vote.id }}</text>
							<text class="col col-title">{{ vote.title }}</text>
							<view class="col center display-col">
								<text class="count">{{ vote.count }}</text>
								<switch :checked="vote.show" color="#10b8e9" @change="vote.show = $event.detail.value" />
							</view>
							<view class="col center">
								<switch :checked="vote.open" color="#10b8e9" @change="vote.open = $event.detail.value" />
							</view>
							<view class="col center">
								<switch :checked="vote.result" color="#10b8e9" @change="vote.result = $event.detail.value" />
							</view>
						</view>
					</view>
				</template>

				<template v-else-if="activeKey === 'service'">
					<view class="main-header">
						<text class="main-title">会议服务</text>
					</view>
					<view class="table service-table">
						<view class="row header">
							<text class="col">座位</text>
							<text class="col">姓名</text>
							<text class="col">内容</text>
							<text class="col">时间</text>
							<text class="col center">状态</text>
						</view>
						<view class="row" v-for="item in services" :key="item.id">
							<text class="col">{{ item.seat }}</text>
							<text class="col">{{ item.name }}</text>
							<text class="col">{{ item.content }}</text>
							<text class="col">{{ item.time }}</text>
							<text class="col center status-link">{{ item.status }}</text>
						</view>
					</view>
				</template>

				<template v-else-if="activeKey === 'signal'">
					<view class="signal-bar">
						<view class="signal-left">
							<text class="section-title">信号源</text>
							<view class="select-box">
								<text>请选择视频源</text>
								<text class="chev">∨</text>
							</view>
						</view>
						<view class="signal-actions">
							<view class="primary-btn">同屏</view>
							<view class="primary-btn ghost">投影</view>
						</view>
					</view>
					<view class="signal-screen"></view>
				</template>

				<template v-else>
					<view class="main-header">
						<text class="main-title">{{ currentLabel }}</text>
						<view v-if="activeKey === 'topics'" class="primary-btn ghost">排序</view>
					</view>
					<view v-if="activeKey === 'topics'" class="table topic-table">
						<view class="row header">
							<text class="col col-index">序号</text>
							<text class="col col-title">标题</text>
							<text class="col col-unit">汇报单位</text>
							<text class="col col-person">汇报人</text>
							<text class="col col-time">时间</text>
							<text class="col col-status">状态</text>
						</view>
						<view class="row" v-for="item in topics" :key="item.id">
							<text class="col col-index">{{ item.id }}</text>
							<text class="col col-title">{{ item.title }}</text>
							<text class="col col-unit">{{ item.unit }}</text>
							<text class="col col-person">{{ item.person }}</text>
							<text class="col col-time">{{ item.time }}</text>
							<text class="col col-status">{{ item.status }}</text>
						</view>
					</view>
					<view v-else class="placeholder">功能建设中</view>
				</template>
			</view>
		</view>
	</view>
</template>

<script setup>
	import AppNavBar from "@/components/AppNavBar.vue"
	import { ref, computed } from "vue"

	const menus = [
		{ key: "topics", label: "议题管理", icon: "list" },
		{ key: "screen", label: "同屏管理", icon: "bookmark" },
		{ key: "notice", label: "通知管理", icon: "bell" },
		{ key: "vote", label: "投票管理", icon: "order" },
		{ key: "service", label: "服务管理", icon: "coupon" },
		{ key: "control", label: "集中控制", icon: "setting" },
		{ key: "signal", label: "外部信号", icon: "bag" }
	]

	const activeKey = ref("screen")

	const currentLabel = computed(() => {
		const found = menus.find((item) => item.key === activeKey.value)
		return found ? found.label : ""
	})

	const screenUsers = ref([
		{ name: "参会人员1", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员11", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员12", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员13", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员14", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员15", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员16", screenAuth: true, projectAuth: true, screen: false, project: false },
		{ name: "参会人员17", screenAuth: true, projectAuth: true, screen: false, project: false }
	])

	const votes = ref([
		{
			id: 1,
			title: "对无纸化会议系统采购意见",
			count: "0/20",
			show: true,
			open: false,
			result: false
		}
	])

	const services = ref([
		{
			id: 1,
			seat: "",
			name: "参会人员1",
			content: "签字笔,茶",
			time: "2026-02-10 15:39:39",
			status: "请响应"
		}
	])

	const topics = [
		{
			id: 1,
			title: "县十八届人大常委会第一项议题",
			unit: "",
			person: "",
			time: "",
			status: "等待中"
		},
		{
			id: 2,
			title: "县十八届人大常委会第十一次会议议程草案",
			unit: "",
			person: "",
			time: "",
			status: "等待中"
		},
		{
			id: 3,
			title: "关于《中华人民共和国动物防疫法》贯彻实施情况",
			unit: "",
			person: "胡星海",
			time: "20分钟",
			status: "等待中"
		},
		{
			id: 4,
			title: "关于县人民检察院民事执行监督工作情况",
			unit: "",
			person: "孙儒",
			time: "10分钟",
			status: "等待中"
		},
		{
			id: 5,
			title: "关于县人民检察院民事执行监督工作情况",
			unit: "",
			person: "王波",
			time: "30分钟",
			status: "等待中"
		}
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
		width: 220rpx;
		background: #e9f2ff;
		padding: 12rpx 0;
		display: flex;
		flex-direction: column;
		gap: 6rpx;
	}

	.side-item {
		padding: 14rpx 16rpx;
		font-size: 22rpx;
		color: #1e293b;
		display: flex;
		align-items: center;
		gap: 12rpx;
	}

	.side-item.active {
		background: #cfe3ff;
		color: #1d4ed8;
		font-weight: 600;
	}

	.side-icon {
		color: #5aa1ff;
	}

	.main {
		flex: 1;
		background: #ffffff;
		padding: 16rpx 20rpx;
	}

	.main-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 12rpx;
	}

	.main-title {
		font-size: 24rpx;
		color: #2563eb;
	}

	.primary-btn {
		background: #3b82f6;
		color: #ffffff;
		padding: 6rpx 16rpx;
		border-radius: 6rpx;
		font-size: 22rpx;
	}

	.primary-btn.ghost {
		background: #ffffff;
		color: #3b82f6;
		border: 1rpx solid #93c5fd;
	}

	.section-title {
		color: #2563eb;
		font-size: 24rpx;
		margin-bottom: 10rpx;
	}

	.status-row {
		display: flex;
		align-items: center;
		gap: 12rpx;
		padding: 10rpx 0 14rpx;
		color: #1f2937;
	}

	.divider {
		height: 1rpx;
		background: #e5e7eb;
		margin: 10rpx 0 14rpx;
	}

	.avatar {
		width: 44rpx;
		height: 44rpx;
		border-radius: 50%;
		background: #d1d5db;
	}

	.avatar.small {
		width: 36rpx;
		height: 36rpx;
	}

	.table {
		border: 1rpx solid #e5e7eb;
		border-radius: 6rpx;
		overflow: hidden;
	}

	.row {
		display: grid;
		padding: 12rpx 12rpx;
		font-size: 22rpx;
		color: #334155;
		border-bottom: 1rpx solid #e5e7eb;
		align-items: center;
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

	.screen-table .row {
		grid-template-columns: 1.6fr 1fr 1fr 1fr 1fr;
	}

	.vote-table .row {
		grid-template-columns: 80rpx 2fr 1.2fr 1fr 1fr;
	}

	.service-table .row {
		grid-template-columns: 1fr 1fr 1.4fr 1.4fr 1fr;
	}

	.topic-table .row {
		grid-template-columns: 80rpx 1.4fr 1fr 1fr 120rpx 120rpx;
	}

	.name-col {
		display: flex;
		align-items: center;
		gap: 10rpx;
	}

	.center {
		text-align: center;
		justify-content: center;
	}

	.display-col {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10rpx;
	}

	.count {
		color: #1f2937;
	}

	.status-link {
		color: #3b82f6;
	}

	switch {
		transform: scale(0.85);
	}

	.signal-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16rpx;
	}

	.signal-left {
		display: flex;
		align-items: center;
		gap: 14rpx;
	}

	.select-box {
		display: flex;
		align-items: center;
		gap: 8rpx;
		padding: 8rpx 14rpx;
		border: 1rpx solid #e5e7eb;
		border-radius: 10rpx;
		background: #ffffff;
		color: #6b7280;
		min-width: 240rpx;
	}

	.chev {
		color: #3b82f6;
	}

	.signal-actions {
		display: flex;
		align-items: center;
		gap: 14rpx;
	}

	.signal-screen {
		width: 100%;
		height: calc(100vh - 220rpx);
		background: #000000;
		border-radius: 6rpx;
	}

	.placeholder {
		color: #94a3b8;
		padding: 20rpx;
	}
</style>
