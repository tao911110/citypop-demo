<script setup lang="ts">
/**
 * AlbumsPage - 专辑列表页面
 * 展示所有 Citypop 经典专辑
 */
import { artists } from "@/data/citypop";
import AlbumCard from "@/components/AlbumCard.vue";

/** 收集所有专辑并展平 */
const allAlbums = artists.flatMap((artist) => artist.albums);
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
          >Albums</span
        >
        <h1
          class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white"
        >
          经典<span
            class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 via-rosegold-500 to-purple-400"
            >专辑</span
          >
        </h1>
        <p class="text-lg text-white/50 max-w-xl mx-auto">
          每一张专辑都是一个时代的缩影，承载着 Citypop 黄金年代的记忆与情感。
        </p>
      </div>
    </section>

    <!-- 专辑网格 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div v-for="album in allAlbums" :key="album.id">
          <AlbumCard :album="album" />
        </div>
      </div>
    </section>
  </div>
</template>
