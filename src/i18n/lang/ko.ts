import type { UIStrings } from "../types";

export default {
  nav: {
    home: "홈",
    posts: "글",
    tags: "태그",
    about: "소개",
    career: "경력",
    resume: "이력서",
    archives: "연도별 글",
    search: "검색",
  },
  post: {
    publishedAt: "작성",
    updatedAt: "수정",
    sharePostIntro: "이 글 공유하기:",
    sharePostOn: "{{platform}}에 이 글 공유하기",
    sharePostViaEmail: "이메일로 이 글 공유하기",
    tagLabel: "태그",
    backToTop: "맨 위로",
    goBack: "뒤로",
    editPage: "페이지 수정",
    previousPost: "이전 글",
    nextPost: "다음 글",
  },
  pagination: {
    prev: "이전",
    next: "다음",
    page: "페이지",
  },
  home: {
    socialLinks: "링크",
    featured: "추천 글",
    recentPosts: "최근 글",
    allPosts: "글 전체 보기",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "태그",
    tagDesc: "이 태그가 붙은 글",

    tagsTitle: "태그",
    tagsDesc: "글에 쓴 태그를 모았습니다.",

    postsTitle: "글",
    postsDesc: "일하면서 배운 것과 문제를 푼 기록입니다.",

    archivesTitle: "연도별 글",
    archivesDesc: "쓴 글을 연도와 월로 모았습니다.",

    searchTitle: "검색",
    searchDesc: "글을 검색합니다.",
  },
  a11y: {
    skipToContent: "본문으로 건너뛰기",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    toggleTheme: "밝은 화면, 어두운 화면 전환",
    searchPlaceholder: "글 검색",
    noResults: "검색 결과가 없습니다",
    goToPreviousPage: "이전 쪽으로",
    goToNextPage: "다음 쪽으로",
  },
  notFound: {
    title: "404",
    message: "페이지를 찾을 수 없습니다",
    goHome: "홈으로",
  },
} satisfies UIStrings;
