import { createContext, useContext } from 'react'

export type Locale = 'en' | 'zh'

/** A string with an English and a separately written Chinese version. */
export type Localized = { en: string; zh: string }

export const LocaleContext = createContext<Locale>('en')

export function useLocale(): Locale {
  return useContext(LocaleContext)
}

/** UI strings that don't belong to any data entry. */
export const ui = {
  role: { en: 'Robotics & AI Engineer', zh: '机器人与人工智能工程师' },
  news: { en: 'News', zh: '近况' },
  projects: { en: 'Projects', zh: '项目' },
  gallery: { en: 'Gallery', zh: '相册' },
  galleryIntro: {
    en: 'Photographs I take when I am away from the screen.',
    zh: '离开屏幕之后随手拍的照片。',
  },
  galleryView: { en: 'Gallery view', zh: '相册视图' },
  byLocation: { en: 'Location', zh: '地点' },
  byTime: { en: 'Time', zh: '时间' },
  lightboxLabel: { en: 'Photo viewer', zh: '照片查看' },
  /** Between a photo's caption and its place, punctuated per language. */
  captionJoin: { en: ', ', zh: '，' },
  close: { en: 'Close', zh: '关闭' },
  previous: { en: 'Previous photo', zh: '上一张' },
  next: { en: 'Next photo', zh: '下一张' },
  stack: { en: 'Stack', zh: '技术栈' },
  abstract: { en: 'Abstract', zh: '查看摘要' },
  hideAbstract: { en: 'Hide abstract', zh: '收起摘要' },
  email: { en: 'Email', zh: '邮箱' },
  video: { en: 'Demo video', zh: '演示视频' },
  toggleLabel: { en: '中文', zh: 'English' },
  footerDesign: { en: 'Design inspired by', zh: '网页设计参考' },
  footerSite: { en: 'Jon Barron', zh: 'Jon Barron 的主页' },
  footerUpdated: { en: 'Last updated', zh: '最后更新' },
} satisfies Record<string, Localized>

/** UI strings with a number spliced in, kept apart from the flat `ui` above. */
export const count = {
  photos: {
    en: (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'}`,
    zh: (n: number) => `${n} 张`,
  },
  showMore: {
    en: (batch: number, left: number) => `Show ${batch} more (${left} remaining)`,
    zh: (batch: number, left: number) => `再看 ${batch} 张（还剩 ${left} 张）`,
  },
  showAllPhotos: {
    en: (n: number) => `Show all ${n} photos`,
    zh: (n: number) => `显示全部 ${n} 张`,
  },
  showAllPlaces: {
    en: (n: number) => `Show all ${n} places`,
    zh: (n: number) => `显示全部 ${n} 个地点`,
  },
}
