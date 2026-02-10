<template>
  <view class="page">
    <view class="bg"></view>
    <view class="content">
      <view class="title">全省人民法庭工作会议</view>
      <view class="info-row">
        <view class="time">开始时间：11月14日 09:30</view>
        <view class="right-panel">
          <view class="select-title" @click="goSelect">请选择人员</view>
          <view class="select-line"></view>
          <button class="enter-btn" @click="goHome">进入会议</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref} from "vue"
import {onShow} from "@dcloudio/uni-app"

const selectedUser = ref("")

onShow(() => {
  selectedUser.value = uni.getStorageSync("meeting_user") || ""
})

const goHome = () => {
  uni.navigateTo({url: "/pages/home/index"})
}

const goSelect = () => {
  uni.navigateTo({url: "/pages/meeting-users/index"})
}
</script>

<style lang="scss" scoped>
.page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  color: #fff;
}

.bg {
  position: absolute;
  inset: 0;
  background-image: url("@/static/1.jpg");
  background-size: cover;
  background-position: center;
  filter: saturate(1.2) brightness(0.75);
}

.overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 18% 22%, rgba(255, 215, 120, 0.35), transparent 40%),
  radial-gradient(circle at 88% 18%, rgba(255, 215, 120, 0.35), transparent 42%),
  linear-gradient(120deg, rgba(200, 0, 0, 0.75), rgba(90, 0, 0, 0.5));
}

.content {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  margin-top: 8vh;
  text-align: center;
  font-size: 56rpx;
  letter-spacing: 8rpx;
  font-weight: 600;
  text-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.45);
}

.info-row {
  width: 100%;
  margin-top: 25vh;
  padding: 0 8vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
}

.time {
  font-size: 34rpx;
  letter-spacing: 2rpx;
  text-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.35);
}

.right-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18rpx;
}

.select-title {
  font-size: 64rpx;
  letter-spacing: 6rpx;
  font-weight: 600;
  text-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.35);
  font-family: "STKaiti", "KaiTi", "Songti SC", "SimSun", serif;
}

.select-line {
  width: 520rpx;
  height: 4rpx;
  background: rgba(255, 255, 255, 0.85);
  margin-top: -6rpx;
}

.selected-name {
  font-size: 26rpx;
  opacity: 0.9;
}

.enter-btn {
  margin-top: 40rpx;
  width: 360rpx;
  height: 88rpx;
  line-height: 88rpx;
  border: 2rpx solid rgba(255, 255, 255, 0.75);
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10rpx;
  font-size: 34rpx;
  letter-spacing: 6rpx;
}
</style>
