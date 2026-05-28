/**
 * Citypop 数据类型定义
 */

/** 音乐人 */
export interface Artist {
  id: string;
  name: string; // 英文名
  nameZh: string; // 中文名
  bio: string; // 简介
  era: string; // 活跃年代
  imageUrl: string; // 图片地址
  genre: string; // 风格标签
  albums: Album[];
}

/** 专辑 */
export interface Album {
  id: string;
  title: string;
  year: number;
  coverUrl: string;
  artistId: string;
  artistName: string;
  artistNameZh: string;
  songs: Song[];
  description: string; // 简介
  label: string; // 唱片公司
}

/** 歌曲 */
export interface Song {
  id: string;
  title: string;
  titleZh?: string; // 中文译名（可选）
  duration: string; // 时长
  isInstrumental: boolean;
}

/** 时间线事件 */
export interface TimelineEvent {
  year: number | string;
  title: string;
  description: string;
  icon: string;
}
