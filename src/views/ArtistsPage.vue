<script setup lang="ts">
/**
 * ArtistsPage - 音乐人列表页面
 * 展示所有 Citypop 音乐人
 */
import { artists } from "@/data/citypop";
import ArtistCard from "@/components/ArtistCard.vue";
</script>

<template>
  <div class="pb-24">
    <!-- 页面标题 -->
    <section
      class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12"
    >
      <div class="text-center space-y-6">
        <span
          class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
          >Artists</span
        >
        <h1
          class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white"
        >
          Citypop
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 via-rosegold-500 to-purple-400"
            >音乐人</span
          >
        </h1>
        <p class="text-lg text-white/50 max-w-xl mx-auto">
          这些音乐人共同定义了 Citypop
          的声音与美学，每一位都在这个流派中留下了不可磨灭的印记。
        </p>
      </div>
    </section>

    <!-- 音乐人网格 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8">
        <div v-for="artist in artists" :key="artist.id">
          <ArtistCard :artist="artist" />
        </div>
      </div>
    </section>
  </div>
</template>
