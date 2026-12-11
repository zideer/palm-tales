export const categories = [
  {
    slug: 'forest',
    name: '森林秘密',
    en: 'Forest Secrets',
    tagline: '树影、蘑菇与悄悄话',
    description:
      '树影底下，蘑菇伞下，藏着许多轻轻的小秘密：一片不肯落的叶子，一朵不肯开的花，一弯借出去的月亮。适合在安静的午后，和孩子慢慢读。',
    cover: 'decorations/cat-forest.webp',
    coverAlt: '森林深处一扇长满青苔的树洞门，门前点着灯，旁边有一朵红蘑菇'
  },
  {
    slug: 'animals',
    name: '动物朋友',
    en: 'Animal Friends',
    tagline: '每个小动物都有一件心事',
    description:
      '小鸭怕雨，狐狸不会说谢谢，小象想藏起耳朵，小月熊不肯睡觉……每个小动物都有一件不大不小的心事。读着读着，孩子会认出自己。',
    cover: 'decorations/cat-animals.webp',
    coverAlt: '草地上铺着格子野餐布，小鸭、狐狸、小兔和小象围坐在一起'
  },
  {
    slug: 'sky',
    name: '天空与梦想',
    en: 'Sky & Dreams',
    tagline: '云、月亮、风筝和星星',
    description:
      '云朵拎着旅行箱，风筝挂在树上，星星邮局整夜不打烊。天空很大，刚好装得下所有天马行空的想象，也装得下一点点想念。',
    cover: 'decorations/cat-sky.webp',
    coverAlt: '深蓝夜空里，云朵小人拎着旅行箱飞过屋顶，旁边飘着一只风筝和一弯月亮'
  },
  {
    slug: 'daily',
    name: '温暖日常',
    en: 'Daily Warmth',
    tagline: '旧伞、糖水与风铃',
    description:
      '一把补了又补的旧伞，一碗不太甜的糖水，一串从乡下带来的风铃。温柔常常很小，小到藏在日常的缝隙里，要和孩子一起才看得见。',
    cover: 'decorations/cat-daily.webp',
    coverAlt: '老屋窗边，桌上放着一碗热汤，墙边靠着旧雨伞，窗上挂着风铃'
  },
  {
    slug: 'growth',
    name: '成长时光',
    en: 'Growing Up',
    tagline: '一点点告别，一点点长大',
    description:
      '蒲公英去远方，旧玩具换了新家，最后一场雪慢慢融化。长大不总是一帆风顺，但总有什么在悄悄发芽，等我们明天再看一眼。',
    cover: 'decorations/cat-growth.webp',
    coverAlt: '圆形的画框里，一只旧小熊坐在纸箱旁，蒲公英种子飞起，蓝色小花开放'
  }
];

export const categoryMap = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug) {
  return categoryMap.get(slug);
}
