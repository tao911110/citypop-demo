<script setup lang="ts">
/**
 * App 根组件 - 包含全局布局、背景装饰和路由视图
 */
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
</script>

<template>
  <div class="grain-overlay">
    <!-- 背景装饰光晕 -->
    <div
      class="bg-deco-circle"
      style="
        top: -20%;
        left: -10%;
        width: 600px;
        height: 600px;
        background: #ff6b2b;
        opacity: 0.08;
      "
    />
    <div
      class="bg-deco-circle"
      style="
        top: 30%;
        right: -15%;
        width: 500px;
        height: 500px;
        background: #e8889e;
        opacity: 0.06;
      "
    />
    <div
      class="bg-deco-circle"
      style="
        bottom: -10%;
        left: 30%;
        width: 400px;
        height: 400px;
        background: #7c3aed;
        opacity: 0.05;
      "
    />

    <!-- 顶部导航 -->
    <AppHeader />

    <!-- 主内容区域 -->
    <main class="relative z-10 min-h-screen pt-20">
      <router-view v-slot="{ Component, route }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- 页脚 -->
    <AppFooter />
  </div>
</template>
