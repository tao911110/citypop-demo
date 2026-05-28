<script setup lang="ts">
/**
 * ArtistDetailPage - 音乐人详情页
 * 展示音乐人的详细信息、照片、简介和所有专辑
 */
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { artists } from "@/data/citypop";
import AlbumCard from "@/components/AlbumCard.vue";

const route = useRoute();
const router = useRouter();

/** 根据路由参数查找音乐人 */
const artist = computed(() => {
  return artists.find((a) => a.id === route.params.id);
});

/** 当页面刷新后找不到数据时显示状态 */
const notFound = computed(() => !artist.value);
</script>

<template>
  <div class="pb-24">
    <!-- 加载/错误状态 -->
    <div
      v-if="notFound"
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 text-center space-y-6"
    >
      <div class="text-6xl mb-4">🎵</div>
      <h2 class="font-display text-3xl font-bold text-white">音乐人未找到</h2>
      <p class="text-white/50">抱歉，没有找到对应的音乐人信息。</p>
      <RouterLink
        to="/artists"
        class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white text-sm font-medium hover:shadow-lg hover:shadow-sunset-500/25 transition-all duration-300"
      >
        ← 返回音乐人列表
      </RouterLink>
    </div>

    <template v-if="artist">
      <!-- Hero 区 -->
      <section
        class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12"
      >
        <div
          class="flex flex-col lg:flex-row items-center lg:items-start gap-12"
        >
          <!-- 大图 -->
          <div class="relative flex-shrink-0">
            <div
              class="w-48 h-48 sm:w-64 sm:h-64 rounded-3xl overflow-hidden ring-2 ring-white/10 shadow-2xl"
            >
              <img
                :src="artist.imageUrl"
                :alt="artist.nameZh"
                class="w-full h-full object-cover"
              />
            </div>
            <!-- 装饰光环 -->
            <div
              class="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sunset-500/20 via-rosegold-500/10 to-purple-500/10 blur-xl -z-10"
            />
          </div>

          <!-- 文字信息 -->
          <div class="flex-1 text-center lg:text-left space-y-6">
            <div>
              <h1
                class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2"
              >
                {{ artist.nameZh }}
              </h1>
              <p class="text-xl text-white/60 font-medium">{{ artist.name }}</p>
            </div>
            <div
              class="flex flex-wrap items-center gap-3 justify-center lg:justify-start"
            >
              <span
                class="px-4 py-1.5 rounded-full bg-white/5 text-sm text-white/50 border border-white/5"
              >
                {{ artist.genre }}
              </span>
              <span
                class="px-4 py-1.5 rounded-full bg-white/5 text-sm text-white/50 border border-white/5"
              >
                {{ artist.era }}
              </span>
            </div>
            <p class="text-base text-white/50 leading-relaxed max-w-2xl">
              {{ artist.bio }}
            </p>
          </div>
        </div>
      </section>

      <!-- 分隔线 -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
      </div>

      <!-- 专辑区 -->
      <section
        class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div class="space-y-2 mb-12">
          <span
            class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
            >Discography</span
          >
          <h2 class="font-display text-3xl font-bold text-white">
            {{ artist.nameZh }} 的专辑
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="album in artist.albums" :key="album.id">
            <AlbumCard :album="album" />
          </div>
        </div>
      </section>

      <!-- 返回导航 -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RouterLink
          to="/artists"
          class="inline-flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300"
        >
          ← 返回音乐人列表
        </RouterLink>
      </div>
    </template>
  </div>
</template>
