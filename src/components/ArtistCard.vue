<script setup lang="ts">
/**
 * ArtistCard - 音乐人卡片组件
 * 展示头像、姓名、简介和代表专辑
 */
import type { Artist } from "@/types";
import { useRouter } from "vue-router";
import AlbumCard from "@/components/AlbumCard.vue";

const props = defineProps<{
  artist: Artist;
}>();

const router = useRouter();
</script>

<template>
  <div
    class="group cursor-pointer"
    @click="router.push(`/artists/${artist.id}`)"
  >
    <div
      class="relative overflow-hidden rounded-3xl bg-vinyl-900/30 border border-white/5 transition-all duration-500 hover:border-sunset-500/30 hover:shadow-xl hover:shadow-sunset-500/5"
    >
      <!-- 顶部区域: 头像 + 基本信息 -->
      <div
        class="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6"
      >
        <!-- 头像（圆形） -->
        <div class="relative flex-shrink-0">
          <div
            class="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-sunset-500/40 transition-all duration-500"
          >
            <img
              :src="artist.imageUrl"
              :alt="artist.nameZh"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <!-- 装饰光环 -->
          <div
            class="absolute -inset-2 rounded-full bg-gradient-to-br from-sunset-500/20 via-rosegold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
          />
        </div>

        <!-- 文字信息 -->
        <div class="flex-1 text-center sm:text-left space-y-2">
          <h3
            class="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-sunset-400 transition-colors duration-300"
          >
            {{ artist.nameZh }}
          </h3>
          <p class="text-base text-white/60 font-medium">
            {{ artist.name }}
          </p>
          <div
            class="flex flex-wrap items-center gap-2 justify-center sm:justify-start"
          >
            <span
              class="px-3 py-1 rounded-full bg-white/5 text-xs text-white/50 border border-white/5"
            >
              {{ artist.genre }}
            </span>
            <span
              class="px-3 py-1 rounded-full bg-white/5 text-xs text-white/50 border border-white/5"
            >
              {{ artist.era }}
            </span>
          </div>
          <p class="text-sm text-white/40 leading-relaxed line-clamp-3 mt-2">
            {{ artist.bio }}
          </p>
        </div>
      </div>

      <!-- 分隔线 -->
      <div
        class="mx-6 sm:mx-8 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"
      />

      <!-- 代表作区域 -->
      <div class="p-6 sm:p-8">
        <p
          class="text-xs text-white/30 tracking-wider uppercase mb-4 font-medium"
        >
          代表专辑
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="album in artist.albums.slice(0, 3)"
            :key="album.id"
            @click.stop="router.push(`/albums/${album.id}`)"
          >
            <AlbumCard :album="album" variant="compact" :show-artist="false" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
