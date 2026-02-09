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
				<text class="settings" @click="openSettings">设置</text>
			</view>

			<view v-if="showSettings" class="modal-mask" @click="closeSettings">
				<view class="modal-card" @click.stop>
					<view class="modal-title">初始设置</view>
					<view class="modal-step">
						<view class="step-item" :class="{ active: step === 1 }">1. IP地址</view>
						<view class="step-divider"></view>
						<view class="step-item" :class="{ active: step === 2 }">2. 会议室</view>
					</view>

					<view v-if="step === 1" class="form">
						<view class="form-label">IP地址</view>
						<input class="form-input" v-model="ip" placeholder="请输入IP地址" />
					</view>

					<view v-else class="form">
						<view class="form-label">会议室</view>
						<picker mode="selector" :range="meetingOptions" :value="meetingIndex" @change="onMeetingChange">
							<view class="picker">
								<text>{{ meetingOptions[meetingIndex] }}</text>
							</view>
						</picker>
					</view>

					<view class="modal-actions">
						<button v-if="step === 2" class="btn ghost" @click="prevStep">上一步</button>
						<button v-if="step === 1" class="btn" @click="nextStep">下一步</button>
						<button v-if="step === 2" class="btn" @click="saveSettings">保存</button>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showSettings: false,
				step: 1,
				ip: "",
				meetingOptions: ["无", "党委会议"],
				meetingIndex: 0
			}
		},
		methods: {
			openSettings() {
				this.showSettings = true
				this.step = 1
			},
			closeSettings() {
				this.showSettings = false
			},
			nextStep() {
				this.step = 2
			},
			prevStep() {
				this.step = 1
			},
			onMeetingChange(e) {
				this.meetingIndex = Number(e.detail.value)
			},
			saveSettings() {
				this.showSettings = false
				if (this.meetingIndex === 0) {
					uni.navigateTo({ url: "/pages/login-admin/index" })
				} else {
					uni.navigateTo({ url: "/pages/login-meeting/index" })
				}
			}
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
		border: 1rpx solid rgba(255, 255, 255, 0.55);
		border-radius: 999rpx;
		background: rgba(0, 0, 0, 0.25);
	}

	.modal-mask {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.45);
		z-index: 9;
	}

	.modal-card {
		width: 50vw;
		height: 50vh;
		background: rgba(255, 255, 255, 0.96);
		border: 2rpx solid #3290f2;
		border-radius: 20rpx;
		padding: 36rpx 40rpx;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.25);
	}

	.modal-title {
		font-size: 34rpx;
		font-weight: 600;
		color: #3290f2;
		letter-spacing: 4rpx;
		text-align: center;
	}

	.modal-step {
		display: flex;
		align-items: center;
		justify-content: center;
		color: #3290f2;
		margin-top: 16rpx;
	}

	.step-item {
		font-size: 24rpx;
		padding: 8rpx 18rpx;
		border: 1rpx solid rgba(50, 144, 242, 0.35);
		border-radius: 999rpx;
		opacity: 0.6;
	}

	.step-item.active {
		opacity: 1;
		background: rgba(50, 144, 242, 0.08);
		border-color: #3290f2;
	}

	.step-divider {
		width: 48rpx;
		height: 1rpx;
		background: rgba(50, 144, 242, 0.4);
		margin: 0 16rpx;
	}

	.form {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 18rpx;
	}

	.form-label {
		color: #3290f2;
		font-size: 26rpx;
		letter-spacing: 2rpx;
	}

	.form-input {
		border: 1rpx solid #3290f2;
		border-radius: 12rpx;
		padding: 20rpx;
		font-size: 26rpx;
		color: #2b2b2b;
	}

	.picker {
		border: 1rpx solid #3290f2;
		border-radius: 12rpx;
		padding: 20rpx;
		font-size: 26rpx;
		color: #3290f2;
	}

	.modal-actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 20rpx;
	}

	.btn {
		background: #3290f2;
		color: #fff;
		border: 1rpx solid #3290f2;
		border-radius: 999rpx;
		padding: 16rpx 46rpx;
		font-size: 24rpx;
		letter-spacing: 2rpx;
	}

	.btn.ghost {
		background: transparent;
		color: #3290f2;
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
