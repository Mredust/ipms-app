<script setup>
	import { onLaunch, onShow, onHide } from "@dcloudio/uni-app"

	onLaunch(() => {
		// 横屏锁定
		if (typeof plus !== "undefined" && plus.screen) {
			plus.screen.lockOrientation("landscape-primary")
		}
	})

	onShow(() => {
		console.log("App Show")
	})

	onHide(() => {
		console.log("App Hide")
	})
</script>

<style lang="scss">
	/*每个页面公共css */
  @import "@/uni_modules/uview-plus/index.scss";
	@import "@/uni_modules/uni-scss/index.scss";
	/* #ifndef APP-NVUE */
	@import "@/static/customicons.css";
	// 设置整个项目的背景色
	page {
		background-color: #f5f5f5;
	}

	/* #endif */
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}
</style>
