<script setup lang="ts">
/**
 * AppHeader - 顶部导航栏
 * 包含 Logo、导航链接和移动端菜单
 */
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const isMenuOpen = ref(false);

/** 导航链接列表 */
const navLinks = [
  { path: "/", label: "首页" },
  { path: "/about", label: "关于 Citypop" },
  { path: "/artists", label: "音乐人" },
  { path: "/albums", label: "专辑" },
];

/** 判断当前路由是否高亮 */
const isActive = (path: string) => {
  if (path === "/") return route.path === "/";
  return route.path.startsWith(path);
};

/** 导航栏滚动状态 */
const isScrolled = ref(false);
if (typeof window !== "undefined") {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 50;
  };
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", handleScroll);
  }
}

// 切换路由时关闭移动端菜单
watch(
  () => route.path,
  () => {
    isMenuOpen.value = false;
  },
);

/** 导航点击处理 */
function navigateTo(path: string) {
  router.push(path);
  isMenuOpen.value = false;
}
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="[
      isScrolled
        ? 'bg-vinyl-950/90 backdrop-blur-lg shadow-lg shadow-black/20'
        : 'bg-transparent',
    ]"
  >
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <button
          @click="navigateTo('/')"
          class="flex items-center gap-3 group cursor-pointer"
        >
          <div
            class="w-10 h-10 rounded-full bg-gradient-to-br from-sunset-500 via-rosegold-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-sunset-500/20 group-hover:shadow-sunset-500/40 transition-shadow duration-300"
          >
            ♪
          </div>
          <div class="hidden sm:block">
            <h1
              class="font-display text-lg font-semibold text-white tracking-wide"
            >
              Citypop
            </h1>
            <p class="text-xs text-white/40 -mt-1">城市流行 · 霓虹回响</p>
          </div>
        </button>

        <!-- 桌面端导航链接 -->
        <div class="hidden md:flex items-center gap-1">
          <button
            v-for="link in navLinks"
            :key="link.path"
            @click="navigateTo(link.path)"
            class="relative px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full"
            :class="
              isActive(link.path)
                ? 'text-white bg-white/10'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            "
          >
            {{ link.label }}
            <span
              v-if="isActive(link.path)"
              class="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sunset-500"
            />
          </button>
        </div>

        <!-- 移动端菜单按钮 -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden relative w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          <div class="flex flex-col gap-1.5">
            <span
              class="block w-6 h-[2px] bg-current transition-all duration-300 origin-center"
              :class="isMenuOpen ? 'rotate-45 translate-y-[3.5px]' : ''"
            />
            <span
              class="block w-6 h-[2px] bg-current transition-all duration-300"
              :class="isMenuOpen ? 'opacity-0 scale-x-0' : ''"
            />
            <span
              class="block w-6 h-[2px] bg-current transition-all duration-300 origin-center"
              :class="isMenuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''"
            />
          </div>
        </button>
      </div>
    </nav>

    <!-- 移动端下拉菜单 -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      leave-active-class="transition-all duration-200 ease-in"
      enter-from-class="opacity-0 -translate-y-4"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden bg-vinyl-950/95 backdrop-blur-xl border-t border-white/5"
      >
        <div class="px-4 py-4 space-y-1">
          <button
            v-for="link in navLinks"
            :key="link.path"
            @click="navigateTo(link.path)"
            class="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
            :class="
              isActive(link.path)
                ? 'text-white bg-gradient-to-r from-sunset-500/20 to-rosegold-500/10 border-l-2 border-sunset-500'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            "
          >
            {{ link.label }}
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>
