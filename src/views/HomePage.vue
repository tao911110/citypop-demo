<script setup lang="ts">
/**
 * HomePage - 网站首页
 * 包含 Hero 视觉区、精选音乐人、热门专辑和 Citypop 时间线预览
 */
import { useRouter } from "vue-router";
import HeroSection from "@/components/HeroSection.vue";
import AlbumCard from "@/components/AlbumCard.vue";
import ArtistCard from "@/components/ArtistCard.vue";
import { artists } from "@/data/citypop";

const router = useRouter();

/** 首页展示的前4位音乐人 */
const featuredArtists = artists.slice(0, 4);

/** 首页展示的精选专辑（每位音乐人取第一张） */
const featuredAlbums = artists
  .filter((a) => a.albums.length > 0)
  .map((a) => a.albums[0])
  .slice(0, 6);
</script>

<template>
  <div class="space-y-0">
    <!-- Hero 主视觉区 -->
    <HeroSection />

    <!-- 精选音乐人 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div class="flex items-end justify-between mb-12">
        <div class="space-y-2">
          <span
            class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
            >Featured Artists</span
          >
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
            代表<span
              class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500"
              >音乐人</span
            >
          </h2>
          <p class="text-white/40 text-sm max-w-md">
            认识那些定义了 Citypop 声音的传奇音乐人
          </p>
        </div>
        <button
          @click="router.push('/artists')"
          class="hidden sm:flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300 group"
        >
          查看全部
          <span
            class="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >→</span
          >
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div v-for="artist in featuredArtists" :key="artist.id">
          <ArtistCard :artist="artist" />
        </div>
      </div>

      <div class="text-center mt-8 sm:hidden">
        <button
          @click="router.push('/artists')"
          class="inline-flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300"
        >
          查看全部音乐人 →
        </button>
      </div>
    </section>

    <!-- 精选专辑 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div class="flex items-end justify-between mb-12">
        <div class="space-y-2">
          <span
            class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
            >Classic Albums</span
          >
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
            经典<span
              class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500"
              >专辑</span
            >
          </h2>
          <p class="text-white/40 text-sm max-w-md">
            每一张都是 Citypop 黄金年代的时光胶囊
          </p>
        </div>
        <button
          @click="router.push('/albums')"
          class="hidden sm:flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300 group"
        >
          查看全部
          <span
            class="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >→</span
          >
        </button>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div v-for="album in featuredAlbums" :key="album.id">
          <AlbumCard :album="album" variant="compact" />
        </div>
      </div>

      <div class="text-center mt-8 sm:hidden">
        <button
          @click="router.push('/albums')"
          class="inline-flex items-center gap-2 text-sm text-white/40 hover:text-sunset-400 transition-colors duration-300"
        >
          查看全部专辑 →
        </button>
      </div>
    </section>

    <!-- Citypop 语录区 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div
        class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-sunset-500/10 via-rosegold-500/5 to-purple-500/10 border border-white/5"
      >
        <div
          class="absolute top-0 right-0 w-64 h-64 bg-sunset-500/10 rounded-full blur-3xl"
        />
        <div
          class="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"
        />

        <div class="relative z-10 p-10 sm:p-16 lg:p-20 text-center space-y-8">
          <div class="text-5xl text-sunset-500/30 font-display leading-none">
            "
          </div>
          <blockquote
            class="font-display text-2xl sm:text-3xl lg:text-4xl text-white/80 italic max-w-3xl mx-auto leading-relaxed"
          >
            Citypop
            不只是音乐，它是那个年代日本都市生活的全部——霓虹灯下的夜街，海岸公路的微风，和永远停留在盛夏的恋情。
          </blockquote>
          <div class="text-sm text-white/30">— 城市流行 · 霓虹回响</div>
        </div>
      </div>
    </section>

    <!-- 时间线预览 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div class="text-center space-y-4 mb-16">
        <span
          class="text-xs text-sunset-400 tracking-widest uppercase font-medium"
          >Timeline</span
        >
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
          Citypop
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500"
            >编年史</span
          >
        </h2>
        <p class="text-white/40 text-sm max-w-lg mx-auto">
          从1970年代的萌芽到2020年代的全球复兴，见证 Citypop 跨越半个世纪的旅程
        </p>
      </div>

      <div class="text-center">
        <button
          @click="router.push('/about')"
          class="group relative px-8 py-3.5 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white font-medium text-sm tracking-wide overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sunset-500/25 inline-flex items-center gap-2"
        >
          <span class="relative z-10">查看完整时间线</span>
          <span
            class="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-1"
            >→</span
          >
          <span
            class="absolute inset-0 bg-gradient-to-r from-sunset-600 to-rosegold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </button>
      </div>
    </section>
  </div>
</template>
