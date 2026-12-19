// 衛教文章清單：首頁「衛教文章」與 /articles/ 會自動列出
// 新文章：在 src/pages/articles/ 新增一個 .astro 檔，再到這裡最上面加一筆
export type Article = {
  href: string;
  topic: '腦下垂體' | '脊椎' | '外傷' | '手術與住院' | '門診';
  title: string;
  summary: string;
  date: string;
  isNew?: boolean;
};

export const ARTICLES: Article[] = [
  { href: '/faq/#incidentaloma', topic: '腦下垂體', date: '2026-10',
    title: '健檢 MRI 說腦下垂體有個小東西，我需要開刀嗎？',
    summary: '大小、荷爾蒙、視野，三個數字決定下一步。' },
  { href: '/faq/#prolactin', topic: '腦下垂體', date: '2026-10',
    title: '泌乳激素偏高，一定是腫瘤嗎？',
    summary: '藥物、壓力、甲狀腺都可能讓數字升高。' },
  { href: '/faq/#nose-smell', topic: '手術與住院', date: '2026-10',
    title: '經鼻內視鏡手術後，鼻子會變形嗎？嗅覺會不見嗎？',
    summary: '術後恢復期間會發生什麼，一次說清楚。' },
];
