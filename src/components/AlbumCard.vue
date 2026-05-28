<script setup lang="ts">
/**
 * AlbumCard - 专辑卡片组件
 * 展示专辑封面、标题、年份和艺人信息
 */
import type { Album } from "@/types";
import { useRouter } from "vue-router";

const props = defineProps<{
  album: Album;
  showArtist?: boolean; // 是否显示艺人名称
  variant?: "default" | "compact"; // 卡片变体
}>();

const router = useRouter();
const showArtistInfo = props.showArtist ?? true;
const isCompact = props.variant === "compact";
</script>

<template>
  <div
    class="group cursor-pointer card-hover"
    @click="router.push(`/albums/${album.id}`)"
  >
    <div
      class="relative overflow-hidden rounded-2xl bg-vinyl-900/50 border border-white/5 transition-all duration-500 group-hover:border-sunset-500/30"
    >
      <!-- 封面图 -->
      <div
        class="relative overflow-hidden"
        :class="isCompact ? 'aspect-square' : 'aspect-[4/5]'"
      >
        <img
          :src="album.coverUrl"
          :alt="album.title"
          class="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          loading="lazy"
        />

        <!-- 遮罩 -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-vinyl-950/90 via-vinyl-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"
        />

        <!-- 年份标 -->
        <div
          class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-xs text-white/70 font-medium"
        >
          {{ album.year }}
        </div>

        <!-- 播放按钮(悬停显示) -->
        <div
          class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          <div
            class="w-14 h-14 rounded-full bg-sunset-500/90 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-sunset-500/30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
          >
            <svg
              class="w-6 h-6 text-white ml-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- 文字信息 -->
      <div class="p-4 space-y-1.5">
        <h3
          class="font-display font-semibold text-white text-base truncate group-hover:text-sunset-400 transition-colors duration-300"
        >
          {{ album.title }}
        </h3>
        <p v-if="showArtistInfo" class="text-sm text-white/40 truncate">
          {{ album.artistNameZh }} · {{ album.artistName }}
        </p>
        <p class="text-xs text-white/30 flex items-center gap-2">
          <span>{{ album.label }}</span>
          <span>·</span>
          <span>{{ album.songs.length }} 首曲目</span>
        </p>
      </div>
    </div>
  </div>
</template>
