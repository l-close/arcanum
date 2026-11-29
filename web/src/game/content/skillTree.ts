// arcanum: skill-tree

export type SkillTreeElement = 'root' | 'fire'

export type SkillTreeNodeKind = 'foundation' | 'core' | 'insight' | 'spell'

export type SkillTreeNode = {
  id: string
  name: string
  kind: SkillTreeNodeKind
  element: SkillTreeElement
  icon: string
  /** 需要的自然系等级（沿用现有 0–4 级）。 */
  minTier: number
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
 * 自然系试行树：通用主干 + 火系一条。
 * 火焰理解从魔力感知分出，不依赖法术稳定。
 */
export const NATURE_TREE: SkillTreeNode[] = [
  {
    id: 'sense',
    name: '魔力感知',
    kind: 'foundation',
    element: 'root',
    icon: 'eye',
    minTier: 0,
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
    minTier: 1,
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
    minTier: 1,
    cost: 1,
    reqs: ['sense'],
    effect: '火系法术伤害 +1。',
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
    minTier: 2,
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
    minTier: 2,
    cost: 1,
    reqs: ['burnPrinciple'],
    effect: '火系法术伤害 +2。',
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
    minTier: 3,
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
    minTier: 2,
    cost: 1,
    reqs: ['burnPrinciple'],
    effect: '12 魔力 · 吟唱 1.2 秒 · 为当前冷兵器附魔 20 秒；命中时 100% 施加 1 层燃烧。',
    spellId: 'flame_blade',
    x: 340,
    y: 340,
    size: 44,
  },
]

export const NATURE_TREE_ROOT = 'sense'

export function natureTreeNode(id: string): SkillTreeNode | undefined {
  return NATURE_TREE.find((node) => node.id === id)
}

export function natureTreeNodesForSpell(spellId: string): SkillTreeNode[] {
  return NATURE_TREE.filter((node) => node.spellId === spellId)
}
