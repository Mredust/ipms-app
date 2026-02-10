<template>
  <view class="nav-bar">
    <up-navbar
      :title="title"
      :autoBack="computedAutoBack"
      :leftText="computedLeftText"
      :leftIcon="computedLeftIcon"
      :rightText="rightText"
      :placeholder="true"
      @leftClick="handleLeft"
      @rightClick="handleRight"
    >
      <template v-if="$slots.right" #right>
        <slot name="right"></slot>
      </template>
      <template v-else-if="$slots.default" #right>
        <slot></slot>
      </template>
    </up-navbar>
  </view>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  title: {
    type: String,
    default: ""
  },
  showLeft: {
    type: Boolean,
    default: true
  },
  leftIcon: {
    type: String,
    default: "arrow-left"
  },
  leftText: {
    type: String,
    default: "返回"
  },
  rightText: {
    type: String,
    default: ""
  },
  autoBack: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(["left", "right"])

const computedLeftText = computed(() => (props.showLeft ? props.leftText : ""))
const computedLeftIcon = computed(() => (props.showLeft ? props.leftIcon : ""))
const computedAutoBack = computed(() => props.showLeft && props.autoBack)

const handleLeft = () => {
  if (!props.showLeft) return
  emit("left")
}

const handleRight = () => {
  emit("right")
}
</script>

<style lang="scss">
.nav-bar {
  background: #ffffff;
  border-bottom: 1rpx solid #e5e7eb;
}
</style>