/**
 * Vue Router 路由配置
 * 多级页面目录结构：
 *   /              → 首页
 *   /about         → Citypop 介绍
 *   /artists       → 音乐人列表
 *   /artists/:id   → 音乐人详情
 *   /albums        → 专辑列表
 *   /albums/:id    → 专辑详情
 */

import { createRouter, createWebHistory } from "vue-router";
import HomePage from "@/views/HomePage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
      meta: { title: "Citypop 城市流行 | 首页" },
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/views/AboutCitypop.vue"),
      meta: { title: "关于 Citypop | 霓虹光影中的80年代" },
    },
    {
      path: "/artists",
      name: "artists",
      component: () => import("@/views/ArtistsPage.vue"),
      meta: { title: "音乐人 | Citypop 艺术家" },
    },
    {
      path: "/artists/:id",
      name: "artist-detail",
      component: () => import("@/views/ArtistDetailPage.vue"),
      meta: { title: "音乐人详情" },
    },
    {
      path: "/albums",
      name: "albums",
      component: () => import("@/views/AlbumsPage.vue"),
      meta: { title: "专辑 | Citypop 经典专辑" },
    },
    {
      path: "/albums/:id",
      name: "album-detail",
      component: () => import("@/views/AlbumDetailPage.vue"),
      meta: { title: "专辑详情" },
    },
    {
      // 404 重定向到首页
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

// 动态页面标题
router.afterEach((to) => {
  document.title = (to.meta.title as string) || "Citypop 城市流行";
});

export default router;
