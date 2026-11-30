// arcanum: skill-tree

export type SkillTreeId = 'nature' | 'divine'

export type SkillTreeElement = 'root' | 'fire' | 'wind' | 'divine'

export type SkillTreeNodeKind = 'foundation' | 'core' | 'insight' | 'spell'

export type SkillTreeNode = {
  id: string
  name: string
  kind: SkillTreeNodeKind
  element: SkillTreeElement
  icon: string
  /** 消耗的理解点。根基节点为 0。 */
  cost: number
  reqs: string[]
  effect: string
  /** 树内解锁的法术 id。 */
  spellId?: string
  x: number
  y: number
  size: number
}

/**
 * 理解点经验阈值：累计技能经验达到这些值时，获得第 N 点。
 * 只用于技能树，不改变五档技能面板。
 */
export const INSIGHT_THRESHOLDS = [100, 300, 700, 1400, 2600, 4600, 7800, 12800, 20800, 31700]

/** 自然系试行树：通用主干 + 火系一条。 */
export const NATURE_TREE: SkillTreeNode[] = [
  {
    id: 'sense',
    name: '魔力感知',
    kind: 'foundation',
    element: 'root',
    icon: 'eye',
    cost: 0,
    reqs: [],
    effect: '解锁技能树。',
    x: 50,
    y: 160,
    size: 44,
  },
  {
    id: 'stable',
    name: '法术稳定',
    kind: 'core',
    element: 'root',
    icon: 'ring',
    cost: 1,
    reqs: ['sense'],
    effect: '所有法术魔力消耗 -1。',
    x: 190,
    y: 160,
    size: 44,
  },
  {
    id: 'fireUnderstanding',
    name: '火焰理解',
    kind: 'insight',
    element: 'fire',
    icon: 'fire',
    cost: 1,
    reqs: ['sense'],
    effect: '火系法术伤害 +2。',
    x: 190,
    y: 260,
    size: 42,
  },
  {
    id: 'burnPrinciple',
    name: '灼烧原理',
    kind: 'insight',
    element: 'fire',
    icon: 'fire2',
    cost: 1,
    reqs: ['fireUnderstanding'],
    effect: '火系法术命中时附加 2 层燃烧。',
    x: 290,
    y: 260,
    size: 42,
  },
  {
    id: 'fireAffinity',
    name: '火焰亲和',
    kind: 'insight',
    element: 'fire',
    icon: 'star',
    cost: 1,
    reqs: ['burnPrinciple'],
    effect: '火系法术伤害 +3。',
    x: 390,
    y: 260,
    size: 42,
  },
  {
    id: 'combustion',
    name: '助燃',
    kind: 'insight',
    element: 'fire',
    icon: 'fire2',
    cost: 2,
    reqs: ['fireAffinity'],
    effect: '每层燃烧伤害 +1。',
    x: 490,
    y: 260,
    size: 42,
  },
  {
    id: 'enchant',
    name: '燃刃',
    kind: 'spell',
    element: 'fire',
    icon: 'fire',
    cost: 1,
    reqs: ['burnPrinciple'],
    effect: '12 魔力 · 吟唱 1.2 秒 · 为当前冷兵器附魔 20 秒；命中时 100% 施加 1 层燃烧。',
    spellId: 'flame_blade',
    x: 340,
    y: 340,
    size: 44,
  },
  {
    id: 'windGust',
    name: '风势',
    kind: 'insight',
    element: 'wind',
    icon: 'wind',
    cost: 1,
    reqs: ['sense'],
    effect: '行动条充能 +3%。',
    x: 190,
    y: 260,
    size: 42,
  },
  {
    id: 'windHaste',
    name: '疾风',
    kind: 'spell',
    element: 'wind',
    icon: 'wind',
    cost: 1,
    reqs: ['windGust'],
    effect: '6 魔力 · 吟唱 0.8 秒 · 自身；12 秒内行动条充能 +30%；不需要施法媒介。',
    spellId: 'wind_haste',
    x: 240,
    y: 340,
    size: 44,
  },
  {
    id: 'windPressure',
    name: '风压',
    kind: 'insight',
    element: 'wind',
    icon: 'wind2',
    cost: 1,
    reqs: ['windHaste'],
    effect: '疾风期间，敌方行动条充能 -10%。',
    x: 350,
    y: 340,
    size: 42,
  },
]

/** 神圣系试行树：通用 + 治疗。 */
export const DIVINE_TREE: SkillTreeNode[] = [
  {
    id: 'divineSense',
    name: '神圣感知',
    kind: 'foundation',
    element: 'divine',
    icon: 'star',
    cost: 0,
    reqs: [],
    effect: '解锁神圣系技能树。',
    x: 150,
    y: 170,
    size: 44,
  },
  {
    id: 'healingBoost',
    name: '治疗强化',
    kind: 'insight',
    element: 'divine',
    icon: 'heal',
    cost: 1,
    reqs: ['divineSense'],
    effect: '治疗术治疗量 +3。',
    x: 360,
    y: 310,
    size: 42,
  },
]

export const SKILL_TREES: Record<SkillTreeId, SkillTreeNode[]> = {
  nature: NATURE_TREE,
  divine: DIVINE_TREE,
}

export const SKILL_TREE_ROOT: Record<SkillTreeId, string> = {
  nature: 'sense',
  divine: 'divineSense',
}

export function skillTreeNode(treeId: SkillTreeId, id: string): SkillTreeNode | undefined {
  return SKILL_TREES[treeId].find((node) => node.id === id)
}
