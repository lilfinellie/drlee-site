// 活動與演講：新增一筆就在最上面加（最新的放最前面）
// kind：演講 / 年會 / 衛教講座 / 工作坊
export type Event = {
  date: string;        // 2026-12-20 或 2026-12
  kind: '演講' | '年會' | '衛教講座' | '工作坊';
  title: string;       // 演講題目或活動名稱
  event: string;       // 主辦單位／會議名稱
  place: string;       // 地點
  note?: string;       // 一兩句說明，寫給病人看得懂的版本
  link?: string;       // 心得文章、投影片、新聞或活動頁
  linkLabel?: string;
  image?: string;      // 列表縮圖
};

export const EVENTS: Event[] = [
  {
    date: '2026-12', kind: '年會',
    title: '2026 台灣神經外科醫學會年會：腦腫瘤、脊椎新知與女性神經外科醫師座談',
    event: '社團法人台灣神經外科醫學會 第十七屆第二次會員大會暨國際學術研討會',
    place: '高雄',
    note: '參加腦腫瘤與脊椎議程，也參與了女性神經外科醫師座談（TWINS）。',
    link: '/events/2026-tns-annual-meeting/', linkLabel: '閱讀年會心得',
    image: '/images/events/2026-tns-annual-meeting.jpg',
  },
];
