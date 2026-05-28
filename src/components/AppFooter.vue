<script setup lang="ts">
/**
 * AppFooter - 页脚组件
 * 包含版权信息和社交媒体链接
 */
</script>

<template>
  <footer class="relative z-10 border-t border-white/5 bg-vinyl-950/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <!-- 品牌信息 -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-full bg-gradient-to-br from-sunset-500 via-rosegold-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm"
            >
              ♪
            </div>
            <div>
              <h3 class="font-display text-lg font-semibold text-white">
                Citypop
              </h3>
              <p class="text-xs text-white/40">城市流行 · 霓虹回响</p>
            </div>
          </div>
          <p class="text-sm text-white/50 leading-relaxed max-w-sm">
            探索日本80年代 Citypop
            音乐的迷人世界，重温那个霓虹闪烁、节奏轻快的黄金年代。
          </p>
        </div>

        <!-- 导航 -->
        <div class="space-y-4">
          <h4
            class="font-display text-sm font-semibold text-white/80 tracking-wider uppercase"
          >
            探索
          </h4>
          <ul class="space-y-3">
            <li>
              <RouterLink
                to="/about"
                class="text-sm text-white/50 hover:text-sunset-400 transition-colors duration-300"
              >
                Citypop 起源
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/artists"
                class="text-sm text-white/50 hover:text-sunset-400 transition-colors duration-300"
              >
                代表音乐人
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/albums"
                class="text-sm text-white/50 hover:text-sunset-400 transition-colors duration-300"
              >
                经典专辑
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- 关于 -->
        <div class="space-y-4">
          <h4
            class="font-display text-sm font-semibold text-white/80 tracking-wider uppercase"
          >
            关于本站
          </h4>
          <p class="text-sm text-white/50 leading-relaxed">
            本站是一个展示 Citypop
            音乐文化的非营利性项目。所有音乐人和专辑信息仅供文化科普与学习交流使用。
          </p>
        </div>
      </div>

      <!-- 版权信息 -->
      <div class="mt-12 pt-8 border-t border-white/5 text-center">
        <p class="text-sm text-white/30">
          &copy; {{ new Date().getFullYear() }} Citypop 城市流行 ·
          致敬那个永不褪色的黄金年代
        </p>
      </div>
    </div>
  </footer>
</template>
