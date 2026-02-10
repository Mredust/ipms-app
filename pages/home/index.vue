<template>
  <view class="page">
    <view class="bg"></view>
    <view class="main">
      <view class="main-title">
        <text class="title-text">全省人民法庭工作会议</text>
      </view>

      <view class="main-body">
        <view class="left-panel">
          <view class="left-top">
            <view class="user-card">
              <view class="user-name">参会人员1</view>
              <view class="user-sub">欢迎参会</view>
            </view>
            <view class="info-group">
              <view class="info-row">
                <up-icon name="mic" color="#fffff" size="15" class="info-icon"/>
                <text class="info-label">会议主持：</text>
                <text class="info-value">参会人员1</text>
              </view>
              <view class="info-row">
                <up-icon name="clock" color="#fffff" size="15" class="info-icon"/>
                <text class="info-label">会议时间：</text>
                <text class="info-value">09:30 至 15:30</text>
              </view>
            </view>
          </view>
          <view class="exit-btn" @click="exitMeeting">退出会议</view>
        </view>

        <view class="right-grid">
          <view class="panel-item" @click="go('/pages/agenda/index')">
            <up-icon name="calendar" color="#fffff" size="100" class="tile-icon"/>
            <view class="tile-title">会议议程</view>
          </view>
          <view class="panel-item" @click="go('/pages/materials/index')">
            <up-icon name="folder" color="#fffff" size="100" class="tile-icon"/>
            <view class="tile-title">会议资料</view>
          </view>
          <view class="panel-item sub-grid">
            <view class="sub-item" @click="go('/pages/attendees/index')">
              <up-icon name="camera" color="#fffff" size="50" class="sub-icon"/>
              <view class="sub-title">与会情况</view>
            </view>
            <view class="sub-item" @click="go('/pages/vote/list')">
              <up-icon name="list" color="#fffff" size="50" class="sub-icon"/>
              <view class="sub-title">投票否决</view>
            </view>
            <view class="sub-item" @click="go('/pages/materials/index')">
              <up-icon name="file-text" color="#fffff" size="50" class="sub-icon"/>
              <view class="sub-title">上传批注</view>
            </view>
            <view class="sub-item" @click="go('/pages/space/index')">
              <up-icon name="grid" color="#fffff" size="50" class="sub-icon"/>
              <view class="sub-title">会议空间</view>
            </view>
          </view>
          <view class="panel-item" @click="go('/pages/management/index')">
            <up-icon name="account" color="#fffff" size="100" class="tile-icon"/>
            <view class="tile-title">会议管理</view>
          </view>
        </view>
      </view>
    </view>

    <view class="menu-float" :class="{ open: menuOpen }">
      <view class="menu-panel">
        <view class="menu-item" v-for="item in menuActions" :key="item.key" @click="onMenuAction(item)">
          <up-icon :name="item.icon" color="#fffff" size="32" class="menup-icon"/>
          <text class="menu-label">{{ item.label }}</text>
        </view>
      </view>
      <view class="menu-handle" @click="toggleMenu">
        <up-icon name="grid" color="#fffff" size="25"/>
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref} from "vue"

const menuOpen = ref(false)
const menuActions = [
  {key: "message", label: "消息", icon: "chat"},
  {key: "service", label: "服务", icon: "coupon"},
  {key: "share", label: "同屏", icon: "share"},
  {key: "project", label: "投影", icon: "camera"},
  {key: "vote", label: "投票", icon: "list"}
]

const go = (path) => {
  uni.navigateTo({url: path})
}

const exitMeeting = () => {
  uni.navigateTo({url: "/pages/index/index"})
}

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const onMenuAction = (item) => {
  if (item.key === "message") {
    uni.navigateTo({url: "/pages/communication/index"})
    return
  }
  if (item.key === "service") {
    uni.navigateTo({url: "/pages/service/index"})
    return
  }
  if (item.key === "vote") {
    uni.navigateTo({url: "/pages/vote/list"})
    return
  }
  uni.showToast({title: "功能建设中", icon: "none"})
}
</script>

<style lang="scss" scoped>
.page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg {
  position: absolute;
  inset: 0;
  background-image: url("@/static/1.jpg");
  background-size: cover;
  background-position: center;
  filter: saturate(1.1) brightness(0.75);
}


.main {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18rpx;
  padding: 10rpx 40rpx;
  box-sizing: border-box;
}

.main-title {
  font-size: 72rpx;
  letter-spacing: 6rpx;
  font-weight: 600;
  text-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.45);
  margin-bottom: 100rpx;
  overflow: hidden;
  text-align: center;
}

.title-text {
  display: inline-block;
  animation: title-drawer 0.9s ease-out both;
  clip-path: inset(0 100% 0 0);
}

@keyframes title-drawer {
  0% {
    clip-path: inset(0 100% 0 0);
    transform: translateX(12%);
    opacity: 0.2;
  }
  100% {
    clip-path: inset(0 0 0 0);
    transform: translateX(0);
    opacity: 1;
  }
}

.main-body {
  display: flex;
  gap: 22rpx;
  align-items: center;
  justify-content: center;
}

.left-panel {
  width: 18vw;
  min-width: 360rpx;
  height: 62vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16rpx;
}

.left-top {
  flex: 1;
  background: rgba(70, 10, 20, 0.7);
  border: 1rpx solid rgba(255, 255, 255, 0.15);
  padding: 28rpx 22rpx;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20rpx;
}

.user-name {
  font-size: 35rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
}

.user-sub {
  font-size: 22rpx;
  opacity: 0.85;
  text-align: center;
}

.user-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  text-align: center;
}

.info-row {
  display: flex;
  align-items: center;
  margin-bottom: 6rpx;
  gap: 8rpx;
}

.info-row:last-child {
  margin-bottom: 0;
}

.info-group {
  display: flex;
  flex-direction: column;
  gap: 14rpx;
  width: 100%;
}

.info-icon {
  color: rgba(255, 255, 255, 0.85);
}

.info-label {
  font-size: 22rpx;
  opacity: 0.8;
  min-width: 110rpx;
  text-align: right;
}

.info-value {
  font-size: 22rpx;
  margin-left: 6rpx;
  text-align: left;
  flex: 1;
}

.exit-btn {
  background: rgba(30, 0, 0, 0.7);
  border: 1rpx solid rgba(255, 255, 255, 0.22);
  padding: 18rpx;
  border-radius: 8rpx;
  text-align: center;
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.right-grid {
  width: 50vw;
  min-width: 520rpx;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 16rpx;
  height: 62vh;
  aspect-ratio: 1 / 1;
}

.panel-item:nth-child(3) {
  background: none;
}

.panel-item {
  background: rgba(60, 10, 20, 0.68);
  border: 1rpx solid rgba(255, 255, 255, 0.16);
  border-radius: 8rpx;
  padding: 24rpx 20rpx;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 0 40rpx rgba(255, 255, 255, 0.04);
  gap: 12rpx;
}

.tile-icon {
  color: white;
  opacity: 0.95;
}

.tile-title {
  font-size: 36rpx;
  letter-spacing: 2rpx;
}

.sub-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 12rpx;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.sub-item {
  background: rgba(80, 15, 25, 0.75);
  border: 1rpx solid rgba(255, 255, 255, 0.18);
  border-radius: 6rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  width: 100%;
  height: 100%;
}

.panel-item.sub-grid {
  padding: 0;
}

.sub-icon {
  color: #ffffff;
  opacity: 0.95;
}

.sub-title {
  font-size: 22rpx;
  letter-spacing: 2rpx;
}

.menu-float {
  position: fixed;
  right: -20rpx;
  top: 23%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  z-index: 9;
}

.menu-panel {
  position: absolute;
  right: 100rpx;
  top: 50%;
  transform: translateY(-50%) translateX(120%);
  background: rgba(40, 0, 0, 0.55);
  border-radius: 999rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.18);
  padding: 5rpx;
  display: flex;
  flex-direction: row;
  gap: 12rpx;
  transition: transform 0.2s ease;
}

.menu-float.open .menu-panel {
  transform: translateY(-50%) translateX(0);
}

.menu-item {
  width: 80rpx;
  height: 80rpx;
  padding: 10rpx 6rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
}

.menup-icon {
  color: #ffffff;
}

.menu-label {
  font-size: 20rpx;
  letter-spacing: 2rpx;
}

.menu-handle {
  width: 80rpx;
  height: 80rpx;
  margin-left: 10rpx;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1rpx solid rgba(255, 255, 255, 0.2);
}

.menu-handle .up-icon {
  color: #ffffff;
}
</style>
