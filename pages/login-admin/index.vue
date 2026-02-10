<template>
  <view class="page">
    <view class="bg"></view>
    <view class="overlay"></view>
    <view class="login-panel">
      <view class="brand-title">智能会议系统</view>
      <view class="card">
        <view class="card-title">用户登录</view>
        <view class="field">
          <u-icon name="account" size="20" class="field-icon"/>
          <input class="input" placeholder="参会人员1" placeholder-style="color: rgba(120,120,120,0.8);"/>
        </view>
        <view class="field">
          <u-icon name="lock" size="20" class="field-icon"/>
          <input class="input" placeholder="请输入密码" placeholder-style="color: rgba(120,120,120,0.8);" password/>
        </view>
        <label class="remember">
          <checkbox value="remember" checked color="#4a90e2"/>
          <text>记住密码</text>
        </label>
        <button class="btn" @click="goHome">登 录</button>
      </view>
    </view>
  </view>
</template>

<script setup>
const goHome = () => {
  uni.navigateTo({url: "/pages/home/index"})
}
</script>

<style lang="scss">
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
  filter: saturate(1.05);
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.1));
}

.login-panel {
  position: absolute;
  right: 8vw;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  width: 34vw;
  min-width: 420rpx;
  display: flex;
  flex-direction: column;
  gap: 26rpx;
}

.brand-title {
  font-size: 76rpx;
  letter-spacing: 10rpx;
  font-weight: 600;
  text-align: center;
  text-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.35);
  font-family: "STKaiti", "KaiTi", "Songti SC", "SimSun", serif;
}

.card {
  background: rgba(20, 20, 20, 0.35);
  border-radius: 8rpx;
  padding: 34rpx 36rpx 40rpx;
  box-shadow: 0 18rpx 40rpx rgba(0, 0, 0, 0.3);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.card-title {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: 600;
  letter-spacing: 4rpx;
  text-align: center;
  padding-bottom: 10rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.25);
}

.field {
  display: flex;
  align-items: center;
  gap: 12rpx;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 6rpx;
  padding: 10rpx 12rpx;
}

.field-icon {
  color: #7a7a7a;
}

.input {
  flex: 1;
  border: none;
  padding: 12rpx 6rpx;
  font-size: 24rpx;
  color: #3a3a3a;
  background: transparent;
}

.remember {
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: #ffffff;
  font-size: 22rpx;
  justify-content: flex-end;
}

.btn {
  background: linear-gradient(180deg, #5aa6ff, #3d8fe8);
  color: #fff;
  border-radius: 6rpx;
  font-size: 30rpx;
  letter-spacing: 6rpx;
  padding: 5rpx 0;
  width: 100%;
  box-sizing: border-box;
}
</style>
