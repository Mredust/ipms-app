<template>
	<view class="page">
		<view class="landscape">
			<view class="bg"></view>
			<view class="overlay"></view>

			<view class="content">
				<view class="title-cn">欢迎参会</view>
				<view class="title-en">WELCOME TO THE MEETING</view>
				<view class="slogan-cn">绽放会议光芒，成就灿烂人生</view>
				<view class="slogan-en">BLOOMING THE RADIANCE OF MEETINGS, ACHIEVING A BRILLIANT LIFE</view>
			</view>

			<view class="footer">
				<text class="version">客户端软件 V4.0</text>
				<text class="settings">设置</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {}
		}
	}
</script>

<style lang="scss">
	page {
		background-color: #000;
	}

	.page {
		width: 100vw;
		height: 100vh;
		overflow: hidden;
	}

	.landscape {
		position: relative;
		width: 100vw;
		height: 100vh;
	}

	.bg {
		position: absolute;
		inset: 0;
		background-image: url("@/static/1.jpg");
		background-size: cover;
		background-position: center;
		filter: saturate(1.1);
	}

	.overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.18) 100%);
	}

	.content {
		position: relative;
		z-index: 1;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		color: #fff;
		padding: 0 6vw;
	}

	.title-cn {
		font-size: 68rpx;
		letter-spacing: 12rpx;
		font-weight: 600;
		text-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.35);
		font-family: "STKaiti", "KaiTi", "Songti SC", "SimSun", serif;
	}

	.title-en {
		margin-top: 16rpx;
		font-size: 26rpx;
		letter-spacing: 6rpx;
		opacity: 0.9;
		text-transform: uppercase;
		font-family: "Times New Roman", "Georgia", serif;
	}

	.slogan-cn {
		margin-top: 44rpx;
		font-size: 34rpx;
		letter-spacing: 6rpx;
		text-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.35);
		font-family: "STKaiti", "KaiTi", "Songti SC", "SimSun", serif;
	}

	.slogan-en {
		margin-top: 14rpx;
		font-size: 20rpx;
		letter-spacing: 3rpx;
		opacity: 0.85;
		font-family: "Times New Roman", "Georgia", serif;
	}

	.footer {
		position: absolute;
		left: 4vw;
		right: 4vw;
		bottom: 3vh;
		z-index: 2;
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: rgba(255, 255, 255, 0.92);
		font-size: 22rpx;
		letter-spacing: 2rpx;
	}

	.version {
		opacity: 0.9;
	}

	.settings {
		padding: 10rpx 28rpx;
		border: 1rpx solid rgba(255, 255, 255, 0.5);
		border-radius: 999rpx;
		background: rgba(0, 0, 0, 0.25);
	}

	@media screen and (max-width: 960px) {
		.title-cn {
			font-size: 56rpx;
		}
		.slogan-cn {
			font-size: 28rpx;
		}
		.title-en {
			font-size: 22rpx;
		}
		.slogan-en {
			font-size: 18rpx;
		}
	}

	@media screen and (orientation: portrait) {
		.landscape {
			width: 100vh;
			height: 100vw;
			transform: rotate(90deg) translateY(-100%);
			transform-origin: top left;
			position: absolute;
			top: 0;
			left: 0;
		}
	}
</style>
