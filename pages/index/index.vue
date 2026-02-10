<template>
  <view class="page">
    <view class="landscape">
      <view class="bg"></view>

      <view class="content">
        <view class="title-cn">欢迎参会</view>
        <view class="title-en">WELCOME TO THE MEETING</view>
        <view class="slogan-cn">绽放会议光芒，成就璀璨人生</view>
        <view class="slogan-en">BLOOMING THE RADIANCE OF MEETINGS, ACHIEVING A BRILLIANT LIFE</view>
      </view>

      <view class="footer">
        <text class="settings" @click="openSettings">设置</text>
      </view>

      <view v-if="showSettings" class="modal-mask" @click="closeSettings">
        <view class="modal-card" @click.stop>
          <up-steps class="modal-steps" :current="currentStep" active-color="#3290f2" inactive-color="#cbd5e1">
            <up-steps-item title="IP地址"></up-steps-item>
            <up-steps-item title="会议室"></up-steps-item>
          </up-steps>

          <view v-if="step === 0" class="form">
            <view class="form-row">
              <view class="form-label">IP地址</view>
              <input class="form-input" v-model="ip" placeholder="请输入IP地址"/>
            </view>
          </view>

          <view v-else class="form">
            <view class="form-row">
              <view class="form-label">会议室</view>
              <picker class="room-picker" mode="selector" :range="cateList" range-key="label" :value="cateIndex"
                      @change="onCateChange">
                <view class="room-select">
                  <text class="room-select-text">{{ cateLabel }}</text>
                  <text class="room-select-arrow">∨</text>
                </view>
              </picker>
            </view>
          </view>

          <view class="modal-actions">
            <button v-if="step === 1" class="btn ghost" @click="prevStep">上一步</button>
            <button v-if="step === 0" class="btn" @click="nextStep">下一步</button>
            <button v-if="step === 1" class="btn" @click="saveSettings">保存</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref, computed} from "vue"

const showSettings = ref(false)
const step = ref(0)
const ip = ref("127.0.0.1")
const cateList = [
  {value: "无", label: "无"},
  {value: "常委会议", label: "常委会议"}
]
const cateIndex = ref(0)
const cateId = ref(cateList[0].value)

const currentStep = computed(() => step.value)
const cateLabel = computed(() => {
  return cateList[cateIndex.value]?.label || "请选择会议室"
})

const openSettings = () => {
  showSettings.value = true
  step.value = 0
}

const closeSettings = () => {
  showSettings.value = false
}

const nextStep = () => {
  step.value = 1
}

const prevStep = () => {
  step.value = 0
}

const onCateChange = (e) => {
  const idx = Number(e.detail.value || 0)
  cateIndex.value = idx
  cateId.value = cateList[idx]?.value || ""
}

const saveSettings = () => {
  showSettings.value = false
  if (cateId.value === cateList[0].value) {
    uni.navigateTo({url: "/pages/login-admin/index"})
  } else {
    uni.navigateTo({url: "/pages/login-meeting/index"})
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
  font-size: 120rpx;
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
  right: 3vw;
  bottom: 3vh;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  color: #ffffff;
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.settings {
  font-size: 40rpx;
  padding: 0;
  border: none;
  background: transparent;
  color: #ffffff;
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

.modal-steps {
  margin-top: 10rpx;
  color: #1d4ed8;
}

.form {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18rpx;
}

.form-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.form-label {
  color: #3290f2;
  font-size: 26rpx;
  min-width: 120rpx;
}

.form-input {
  border: 1rpx solid #3290f2;
  border-radius: 8rpx;
  padding: 14rpx 16rpx;
  font-size: 26rpx;
  color: #2b2b2b;
  flex: 1;
}

.room-select {
  flex: 1;
  width: 100%;
  max-width: 100%;
  border-radius: 8rpx;
  box-shadow: 0 0 0 1rpx #3290f2 inset;
  padding: 10rpx 12rpx;
  min-height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.room-picker {
  flex: 1;
  width: 100%;
}

.room-select-text {
  color: #3290f2;
  font-size: 26rpx;
}

.room-select-arrow {
  font-size: 22rpx;
  color: #3290f2;
}

.modal-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
}

.btn {
  background: #fff;
  color: #3290f2;
  border: 1rpx solid #3290f2;
  border-radius: 10rpx;
  padding: 10rpx 70rpx;
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.btn.ghost {
  background: transparent;
  color: #3290f2;
}

@media screen and (max-width: 960px) {
  .title-cn {
    font-size: 64rpx;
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
