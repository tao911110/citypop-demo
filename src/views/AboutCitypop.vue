<script setup lang="ts">
/**
 * AboutCitypop - Citypop 介绍页面
 * 包含流派介绍、特色说明和完整时间线
 */
import { timelineEvents } from '@/data/citypop'

/** 流派特点列表 */
const features = [
  {
    icon: '🎸',
    title: '放克律动',
    description: '受美国放克和 R&B 影响，Citypop 的贝斯线和鼓点充满律动感，让人不自觉跟着节奏摇摆。',
  },
  {
    icon: '🎹',
    title: '合成器音色',
    description: '大量使用 Yamaha DX7、Roland Jupiter-8 等经典合成器，创造出温暖而富有未来感的独特音色。',
  },
  {
    icon: '🎤',
    title: '丝滑人声',
    description: '歌手们以轻柔、流畅的嗓音演绎都市爱情故事，既有爵士的优雅，又有流行的亲和力。',
  },
  {
    icon: '🌴',
    title: '夏日氛围',
    description: '音乐中充满了海岸公路、落日、海风等夏日意象，被称作"永远停留在盛夏的音乐"。',
  },
  {
    icon: '🏙️',
    title: '都市美学',
    description: '歌词和音乐都围绕着都市生活展开——深夜酒吧、高速公路、摩天大楼的霓虹灯光。',
  },
  {
    icon: '🎛️',
    title: '精良制作',
    description: '从编曲到混音都极其考究，大量使用多轨录音和复杂和声编排，音质细腻丰富。',
  },
]
</script>

<template>
  <div class="space-y-0 pb-24">
    <!-- 页面标题 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div class="text-center space-y-6">
        <span class="text-xs text-sunset-400 tracking-widest uppercase font-medium">About Citypop</span>
        <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
          什么是
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 via-rosegold-500 to-purple-400">Citypop</span>
          ？
        </h1>
        <p class="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
          Citypop（シティポップ）是1970年代末至1980年代在日本兴起的一种流行音乐流派，融合了放克、AOR、爵士、灵魂乐等元素，以都市生活为主题，描绘了日本泡沫经济时代繁华而浪漫的都市图景。
        </p>
      </div>
    </section>

    <!-- 详细介绍 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h2 class="font-display text-3xl font-bold text-white">
            霓虹光影中的<span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500">音乐革命</span>
          </h2>
          <div class="space-y-4 text-white/50 leading-relaxed">
            <p>
              Citypop 的诞生与日本经济的腾飞密不可分。1970-80年代，日本经历了前所未有的经济繁荣，城市化进程加速，国民生活水平大幅提高。在这样的背景下，音乐人们开始创作一种全新的、真正"都市化"的流行音乐。
            </p>
            <p>
              与传统的演歌和歌谣曲不同，Citypop 深受西方流行音乐的影响——美国的放克、 AOR、西海岸摇滚，甚至巴西的 bossa nova，都被日本音乐人吸收并转化为具有独特东方韵味的城市之声。
            </p>
            <p>
              虽然 Citypop 在1990年代泡沫经济破裂后逐渐淡出主流视野，但进入2010年代后，通过 YouTube 和 Spotify 等流媒体平台的算法推荐，这种音乐在全世界范围内重新被发现和热爱。尤其是竹内まりや的《Plastic Love》在 YouTube 上获得超过1亿次播放，引发了全球性的 Citypop 复兴热潮。
            </p>
            <p>
              如今，Citypop 不仅是一种音乐流派，更代表了一种对昭和时代日本都市文化的美学向往——那些霓虹闪烁的夜晚、海岸公路的兜风、城市天台上的黄昏——构成了一个永远令人怀念的黄金年代。
            </p>
          </div>
        </div>

        <!-- 视觉装饰 -->
        <div class="relative flex items-center justify-center">
          <div class="w-72 h-72 sm:w-96 sm:h-96 relative">
            <div class="vinyl-record w-full h-full animate-spin-slow">
              <div class="vinyl-grooves" />
            </div>
            <div class="absolute inset-[30%] rounded-full bg-gradient-to-br from-sunset-500/30 via-rosegold-500/30 to-purple-500/30 blur-md animate-float" />
          </div>
        </div>
      </div>
    </section>

    <!-- 流派特点 -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="text-center space-y-4 mb-16">
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
          Citypop 的<span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500">声音特征</span>
        </h2>
        <p class="text-white/40 text-sm max-w-lg mx-auto">是什么让 Citypop 如此独特而令人着迷？</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(feature, index) in features"
          :key="feature.title"
          class="p-6 rounded-2xl bg-vinyl-900/30 border border-white/5 hover:border-sunset-500/20 transition-all duration-500 group"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 inline-block">{{ feature.icon }}</div>
          <h3 class="font-display text-lg font-semibold text-white mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-white/40 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- 完整时间线 -->
    <section class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="text-center space-y-4 mb-16">
        <span class="text-xs text-sunset-400 tracking-widest uppercase font-medium">History</span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
          Citypop <span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-400 to-rosegold-500">编年史</span>
        </h2>
        <p class="text-white/40 text-sm max-w-lg mx-auto">从1973年 Sugar Babe 到全球复兴，一段跨越50年的音乐旅程</p>
      </div>

      <!-- 时间线 -->
      <div class="relative">
        <!-- 中心线 -->
        <div class="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-sunset-500 via-rosegold-500 to-purple-500 opacity-30 hidden sm:block" />

        <div class="space-y-12">
          <div
            v-for="(event, index) in timelineEvents"
            :key="event.year"
            class="relative pl-0 sm:pl-20"
          >
            <!-- 时间线圆点 -->
            <div class="hidden sm:flex absolute left-[26px] top-1 w-[26px] h-[26px] rounded-full bg-vinyl-950 border-2 border-sunset-500 items-center justify-center -translate-x-1/2 z-10">
              <div class="w-2 h-2 rounded-full bg-sunset-500" />
            </div>

            <!-- 卡片 -->
            <div
              class="p-6 rounded-2xl bg-vinyl-900/30 border border-white/5 hover:border-sunset-500/20 transition-all duration-500"
            >
              <div class="flex items-start gap-4">
                <div class="text-2xl hidden sm:block">{{ event.icon }}</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="font-display text-xl font-bold text-sunset-400">{{ event.year }}</span>
                    <span class="text-sm text-white/50">{{ event.title }}</span>
                  </div>
                  <p class="text-sm text-white/40 leading-relaxed">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部CTA -->
    <section class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div class="p-12 rounded-3xl bg-gradient-to-br from-sunset-500/10 via-rosegold-500/5 to-purple-500/10 border border-white/5 space-y-6">
        <h2 class="font-display text-3xl font-bold text-white">开始你的 Citypop 之旅</h2>
        <p class="text-white/50 max-w-md mx-auto">探索那些定义了黄金年代的传奇音乐人和传世经典专辑</p>
        <div class="flex items-center justify-center gap-4">
          <RouterLink
            to="/artists"
            class="px-8 py-3.5 bg-gradient-to-r from-sunset-500 to-rosegold-500 rounded-full text-white font-medium text-sm tracking-wide hover:shadow-lg hover:shadow-sunset-500/25 transition-all duration-300 inline-flex items-center gap-2"
          >
            浏览音乐人
            <span>→</span>
          </RouterLink>
          <RouterLink
            to="/albums"
            class="px-8 py-3.5 rounded-full text-white/60 font-medium text-sm tracking-wide border border-white/10 hover:border-white/20 hover:text-white transition-all duration-300"
          >
            查看专辑
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
