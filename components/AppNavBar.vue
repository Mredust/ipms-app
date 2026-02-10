<template>
	<view class="nav-bar">
		<view class="nav-left" :class="{ placeholder: !showLeft }" @click="handleLeft">
			<text class="left-icon">{{ leftIcon }}</text>
			<text class="left-text">{{ leftText }}</text>
		</view>
		<view class="nav-title">{{ title }}</view>
		<view class="nav-right">
			<slot></slot>
		</view>
	</view>
</template>

<script setup>
	const props = defineProps({
		title: {
			type: String,
			default: ""
		},
		showLeft: {
			type: Boolean,
			default: false
		},
		leftIcon: {
			type: String,
			default: "<"
		},
		leftText: {
			type: String,
			default: "返回"
		}
	})

	const emit = defineEmits(["left"])
	const handleLeft = () => {
		if (!props.showLeft) return
		emit("left")
	}
</script>

<style lang="scss">
	.nav-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 36rpx 24rpx;
		background: #ffffff;
		border-bottom: 1rpx solid #e5e7eb;
		box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
		position: relative;
	}

	.nav-left {
		display: flex;
		align-items: center;
		gap: 8rpx;
		color: #3290f2;
		font-size: 24rpx;
		min-width: 120rpx;
	}

	.nav-left.placeholder {
		visibility: hidden;
		pointer-events: none;
	}

	.left-icon {
		font-size: 28rpx;
		line-height: 1;
	}

	.nav-title {
		flex: 1;
		text-align: center;
		font-size: 30rpx;
		color: #111827;
		font-weight: 600;
	}

	.nav-right {
		min-width: 120rpx;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		color: #475569;
		font-size: 24rpx;
	}
</style>
