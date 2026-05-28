<script setup lang="ts">
/**
 * HeroSection - 首页主视觉区
 * 包含黑胶唱片动画、标题和副标题
 */
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <section
    class="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
  >
    <!-- 大型背景装饰圆 -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-sunset-500/10 via-rosegold-500/10 to-purple-500/10 blur-3xl animate-pulse"
    />

    <div
      class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 py-20"
    >
      <!-- 左侧文字内容 -->
      <div class="flex-1 text-center lg:text-left space-y-8">
        <!-- 标签 -->
        <div
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60"
        >
          <span class="w-2 h-2 rounded-full bg-sunset-500 animate-pulse" />
          日本 80s 都市音乐文化
        </div>

        <!-- 主标题 -->
        <h1
          class="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight"
        >
          <span class="text-white">City</span>
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 via-rosegold-500 to-purple-400"
            >pop</span
          >
          <br />
          <span
            class="text-2xl sm:text-3xl lg:text-4xl text-white/40 font-normal"
            >城市流行 · 霓虹回响</span
          >
        </h1>

        <!-- 描述 -->
        <p class="text-lg sm:text-xl text-white/50 max-w-xl leading-relaxed">
          从东京的霓虹街灯到海岸线的落日余晖，探索 1970-80 年代日本 Citypop
          音乐的迷人与浪漫。
        </p>

        <!-- 按钮组 -->
        <div
          class="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
        >
          <button
            @click="router.push('/about')"
            class="group relative px-8 py-3.5 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white font-medium text-sm tracking-wide overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sunset-500/25"
          >
            <span class="relative z-10">探索 Citypop 世界</span>
            <span
              class="absolute inset-0 bg-gradient-to-r from-sunset-600 to-rosegold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </button>

          <button
            @click="router.push('/artists')"
            class="px-8 py-3.5 rounded-full text-white/60 font-medium text-sm tracking-wide border border-white/10 hover:border-white/20 hover:text-white transition-all duration-300"
          >
            查看音乐人
          </button>
        </div>

        <!-- 统计 -->
        <div
          class="flex items-center gap-8 justify-center lg:justify-start pt-4"
        >
          <div class="text-center">
            <div class="text-2xl font-display font-bold text-white">8+</div>
            <div class="text-xs text-white/40 mt-1">代表音乐人</div>
          </div>
          <div class="w-px h-10 bg-white/10" />
          <div class="text-center">
            <div class="text-2xl font-display font-bold text-white">12+</div>
            <div class="text-xs text-white/40 mt-1">经典专辑</div>
          </div>
          <div class="w-px h-10 bg-white/10" />
          <div class="text-center">
            <div class="text-2xl font-display font-bold text-white">1980s</div>
            <div class="text-xs text-white/40 mt-1">黄金年代</div>
          </div>
        </div>
      </div>

      <!-- 右侧黑胶唱片动画 -->
      <div class="flex-shrink-0 relative">
        <!-- 旋转的唱片 -->
        <div class="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
          <!-- 外圈唱片 -->
          <div class="vinyl-record w-full h-full animate-spin-slow">
            <div class="vinyl-grooves" />
          </div>

          <!-- 浮动音符 -->
          <div
            class="absolute -top-4 -right-4 text-3xl animate-float"
            style="animation-delay: 0s"
          >
            🎵
          </div>
          <div
            class="absolute -bottom-2 -left-2 text-2xl animate-float"
            style="animation-delay: 2s"
          >
            🎶
          </div>
          <div
            class="absolute top-1/2 -right-8 text-xl animate-float"
            style="animation-delay: 1s"
          >
            ♪
          </div>

          <!-- 唱针臂 (纯CSS装饰) -->
          <div
            class="absolute -right-8 -top-8 w-24 h-24 opacity-30 hidden sm:block"
          >
            <svg viewBox="0 0 100 100" class="w-full h-full">
              <line
                x1="80"
                y1="20"
                x2="35"
                y2="55"
                stroke="rgba(255,255,255,0.3)"
                stroke-width="2"
              />
              <circle cx="80" cy="20" r="4" fill="rgba(255,255,255,0.3)" />
              <circle cx="35" cy="55" r="3" fill="rgba(255,107,43,0.5)" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部渐变过渡 -->
    <div
      class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-vinyl-950 to-transparent"
    />
  </section>
</template>
