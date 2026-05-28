<script setup lang="ts">
/**
 * AlbumDetailPage - 专辑详情页
 * 展示专辑封面、信息、曲目列表
 */
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { artists } from "@/data/citypop";

const route = useRoute();
const router = useRouter();

/** 根据路由参数查找专辑 */
const album = computed(() => {
  for (const artist of artists) {
    const found = artist.albums.find((a) => a.id === route.params.id);
    if (found) return found;
  }
  return null;
});

/** 关联的艺人 */
const artist = computed(() => {
  if (!album.value) return null;
  return artists.find((a) => a.id === album.value!.artistId);
});

/** 404 状态 */
const notFound = computed(() => !album.value);

/** 模拟播放器的状态 */
const isPlaying = ref(false);

function togglePlay() {
  isPlaying.value = !isPlaying.value;
}

import { ref } from "vue";
</script>

<template>
  <div class="pb-24">
    <!-- 404 状态 -->
    <div
      v-if="notFound"
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 text-center space-y-6"
    >
      <div class="text-6xl mb-4">💿</div>
      <h2 class="font-display text-3xl font-bold text-white">专辑未找到</h2>
      <p class="text-white/50">抱歉，没有找到对应的专辑信息。</p>
      <RouterLink
        to="/albums"
        class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white text-sm font-medium hover:shadow-lg hover:shadow-sunset-500/25 transition-all duration-300"
      >
        ← 返回专辑列表
      </RouterLink>
    </div>

    <template v-if="album && artist">
      <!-- 专辑头部 -->
      <section
        class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12"
      >
        <div
          class="flex flex-col lg:flex-row items-center lg:items-start gap-12"
        >
          <!-- 专辑封面 -->
          <div class="relative flex-shrink-0 group">
            <div
              class="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-black/30"
            >
              <img
                :src="album.coverUrl"
                :alt="album.title"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <!-- 装饰 -->
            <div
              class="absolute -inset-3 rounded-2xl bg-gradient-to-br from-sunset-500/20 via-rosegold-500/10 to-purple-500/10 blur-xl -z-10"
            />
          </div>

          <!-- 专辑信息 -->
          <div class="flex-1 text-center lg:text-left space-y-6">
            <div>
              <h1
                class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3"
              >
                {{ album.title }}
              </h1>
              <p class="text-lg text-white/60">
                {{ album.year }} · {{ album.label }}
              </p>
              <RouterLink
                :to="`/artists/${artist.id}`"
                class="inline-flex items-center gap-2 text-sunset-400 hover:text-sunset-300 transition-colors duration-300 mt-1"
              >
                {{ artist.nameZh }} ({{ artist.name }})
                <span class="text-sm">→</span>
              </RouterLink>
            </div>

            <p class="text-base text-white/50 leading-relaxed max-w-xl">
              {{ album.description }}
            </p>

            <!-- 歌曲数等元信息 -->
            <div
              class="flex items-center gap-6 justify-center lg:justify-start text-sm text-white/40"
            >
              <span class="flex items-center gap-2">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
                {{ album.songs.length }} 首曲目
              </span>
              <span class="w-1 h-1 rounded-full bg-white/20" />
              <span
                >{{
                  album.songs.filter((s) => !s.isInstrumental).length
                }}
                首演唱 ·
                {{
                  album.songs.filter((s) => s.isInstrumental).length
                }}
                首纯音乐</span
              >
            </div>

            <!-- 模拟播放按钮 -->
            <button
              @click="togglePlay"
              class="group relative px-8 py-3.5 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white font-medium text-sm tracking-wide overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sunset-500/25 inline-flex items-center gap-2"
            >
              <span class="relative z-10 flex items-center gap-2">
                <svg
                  v-if="!isPlaying"
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
                {{ isPlaying ? "暂停" : "播放全部" }}
              </span>
              <span
                class="absolute inset-0 bg-gradient-to-r from-sunset-600 to-rosegold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </button>
          </div>
        </div>
      </section>

      <!-- 分隔线 -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
      </div>

      <!-- 曲目列表 -->
      <section
        class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div class="space-y-2 mb-8">
          <span
            class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
            >Tracklist</span
          >
          <h2 class="font-display text-2xl font-bold text-white">曲目列表</h2>
        </div>

        <div class="max-w-2xl space-y-1">
          <div
            v-for="(song, index) in album.songs"
            :key="song.id"
            class="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors duration-300 group cursor-pointer"
          >
            <div class="flex items-center gap-4 min-w-0">
              <span class="text-sm text-white/20 w-6 text-right font-mono">{{
                String(index + 1).padStart(2, "0")
              }}</span>
              <div class="min-w-0">
                <p
                  class="text-sm text-white/80 group-hover:text-sunset-400 transition-colors duration-300 truncate"
                >
                  {{ song.title }}
                  <span v-if="song.titleZh" class="text-white/30 text-xs ml-2"
                    >({{ song.titleZh }})</span
                  >
                </p>
                <p
                  v-if="song.isInstrumental"
                  class="text-xs text-white/20 mt-0.5"
                >
                  纯音乐
                </p>
              </div>
            </div>
            <span class="text-sm text-white/30 font-mono flex-shrink-0">{{
              song.duration
            }}</span>
          </div>
        </div>
      </section>

      <!-- 模拟音乐播放器底栏 -->
      <div
        v-if="isPlaying"
        class="fixed bottom-0 left-0 right-0 z-50 bg-vinyl-900/95 backdrop-blur-xl border-t border-white/5 transition-all duration-500"
      >
        <div
          class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <img
                :src="album.coverUrl"
                alt=""
                class="w-full h-full object-cover"
              />
            </div>
            <div class="min-w-0">
              <p class="text-sm text-white font-medium truncate">
                {{ album.title }}
              </p>
              <p class="text-xs text-white/40 truncate">{{ artist.nameZh }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <button class="text-white/40 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>
            <button
              @click="togglePlay"
              class="text-white hover:text-sunset-400 transition-colors"
            >
              <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            </button>
            <button class="text-white/40 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 18l-8.5-6L18 6z" />
              </svg>
            </button>
          </div>
        </div>
        <!-- 进度条 -->
        <div class="h-0.5 bg-white/5">
          <div
            class="h-full w-1/3 bg-gradient-to-r from-sunset-500 to-rosegold-500 transition-all duration-1000"
          />
        </div>
      </div>

      <!-- 返回导航 -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-4">
          <RouterLink
            to="/albums"
            class="inline-flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300"
          >
            ← 返回专辑列表
          </RouterLink>
          <span class="text-white/10">|</span>
          <RouterLink
            :to="`/artists/${artist.id}`"
            class="inline-flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300"
          >
            ← {{ artist.nameZh }} 的主页
          </RouterLink>
        </div>
      </div>
    </template>
  </div>
</template>
