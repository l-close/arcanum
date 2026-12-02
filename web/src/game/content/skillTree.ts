// arcanum: skill-tree

export type SkillTreeId = 'nature' | 'divine' | 'sword'

export type SkillTreeElement = 'root' | 'fire' | 'wind' | 'divine' | 'sword'

export type SwordBranch = 'common' | 'knight' | 'tribunal' | 'church' | 'other'

export type SkillTreeNodeKind = 'foundation' | 'core' | 'insight' | 'spell' | 'basic'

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
  /** 剑术树：所在分支。 */
  branch?: SwordBranch
  /** 剑术树：要求的剑术档位（0 起）。 */
  tierReq?: number
  /** 剑术树：基础动作随剑术五档变化的说明。 */
  levels?: string[]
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

/** 剑术树分支。三方流派本版只做占位。 */
export const SWORD_BRANCHES: Array<{
  id: SwordBranch
  name: string
  locked: boolean
  lockedText: string
  /** 流派名（暂定，仅作展示）。 */
  style?: string
}> = [
  { id: 'common', name: '通用', locked: false, lockedText: '' },
  {
    id: 'knight',
    name: '骑士团',
    style: '守势',
    locked: true,
    lockedText: '需要高阶剑术课或骑士团训练。',
  },
  {
    id: 'tribunal',
    name: '审判庭',
    style: '断罪',
    locked: true,
    lockedText: '需要审判庭见习或许可。',
  },
  {
    id: 'church',
    name: '教会',
    style: '迅捷',
    locked: true,
    lockedText: '需要教堂服务或修女训练。',
  },
  { id: 'other', name: '其它', locked: false, lockedText: '' },
]

/** 剑术树：剑势居中，通用向左展开，流派单独成页。 */
export const SWORD_TREE: SkillTreeNode[] = [
  {
    id: 'swordStance',
    name: '剑势',
    kind: 'foundation',
    element: 'sword',
    branch: 'common',
    icon: 'blade',
    cost: 0,
    reqs: [],
    effect: '解锁剑术树。',
    x: 70,
    y: 220,
    size: 46,
  },
  {
    id: 'swordSlash',
    name: '斩',
    kind: 'basic',
    element: 'sword',
    branch: 'common',
    icon: 'slash',
    cost: 0,
    reqs: ['swordStance'],
    effect: '随剑术等级提升。',
    levels: [
      '剑击伤害 +2。',
      '剑击伤害 +3。',
      '剑击伤害 +4。',
      '剑击伤害 +5。',
      '剑击伤害 +6。',
    ],
    x: 200,
    y: 70,
    size: 42,
  },
  {
    id: 'swordCombo',
    name: '连斩',
    kind: 'insight',
    element: 'sword',
    branch: 'common',
    icon: 'slash2',
    cost: 1,
    tierReq: 2,
    reqs: ['swordSlash'],
    effect: '每第 3 次剑击伤害 +3。',
    x: 330,
    y: 70,
    size: 42,
  },
  {
    id: 'swordChop',
    name: '劈',
    kind: 'basic',
    element: 'sword',
    branch: 'common',
    icon: 'chop',
    cost: 0,
    reqs: ['swordStance'],
    effect: '随剑术等级提升。',
    levels: [
      '剑击无视 2 点防御。',
      '剑击无视 4 点防御。',
      '剑击无视 6 点防御。',
      '剑击无视 8 点防御。',
      '剑击无视 10 点防御。',
    ],
    x: 200,
    y: 170,
    size: 42,
  },
  {
    id: 'swordBreaker',
    name: '破甲',
    kind: 'insight',
    element: 'sword',
    branch: 'common',
    icon: 'armor',
    cost: 1,
    tierReq: 2,
    reqs: ['swordChop'],
    effect: '劈的破防 +4。',
    x: 330,
    y: 170,
    size: 42,
  },
  {
    id: 'swordThrust',
    name: '刺',
    kind: 'basic',
    element: 'sword',
    branch: 'common',
    icon: 'thrust',
    cost: 0,
    reqs: ['swordStance'],
    effect: '随剑术等级提升。',
    levels: [
      '剑击 20% 概率施加 1 层易损。',
      '剑击 30% 概率施加 1 层易损。',
      '剑击 40% 概率施加 1 层易损。',
      '剑击 50% 概率施加 1 层易损。',
      '剑击 60% 概率施加 1 层易损。',
    ],
    x: 200,
    y: 270,
    size: 42,
  },
  {
    id: 'swordGap',
    name: '穿隙',
    kind: 'insight',
    element: 'sword',
    branch: 'common',
    icon: 'gap',
    cost: 1,
    tierReq: 2,
    reqs: ['swordThrust'],
    effect: '敌人行动条低于 30% 时，剑击伤害 +3。',
    x: 330,
    y: 270,
    size: 42,
  },
  {
    id: 'swordGuard',
    name: '格',
    kind: 'basic',
    element: 'sword',
    branch: 'common',
    icon: 'guard',
    cost: 0,
    reqs: ['swordStance'],
    effect: '随剑术等级提升。',
    levels: [
      '持剑时物理受伤 -1。',
      '持剑时物理受伤 -1。',
      '持剑时物理受伤 -2。',
      '持剑时物理受伤 -3，法术受伤 -1。',
      '持剑时物理受伤 -4，法术受伤 -1。',
    ],
    x: 200,
    y: 370,
    size: 42,
  },
  {
    id: 'swordCleave',
    name: '割裂',
    kind: 'insight',
    element: 'sword',
    branch: 'other',
    icon: 'slash',
    cost: 1,
    reqs: ['swordStance'],
    effect: '剑击 20% 概率施加 2 层流血。',
    x: 240,
    y: 220,
    size: 42,
  },
  {
    id: 'swordExploit',
    name: '乘隙',
    kind: 'insight',
    element: 'sword',
    branch: 'other',
    icon: 'gap',
    cost: 1,
    reqs: ['swordCleave'],
    effect: '对流血敌人，剑击伤害 +2。',
    x: 370,
    y: 220,
    size: 42,
  },
  {
    id: 'swordKnight1',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'knight',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordStance'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 240,
    y: 220,
    size: 42,
  },
  {
    id: 'swordKnight2',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'knight',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordKnight1'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 370,
    y: 220,
    size: 42,
  },
  {
    id: 'swordTribunal1',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'tribunal',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordStance'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 240,
    y: 220,
    size: 42,
  },
  {
    id: 'swordTribunal2',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'tribunal',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordTribunal1'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 370,
    y: 220,
    size: 42,
  },
  {
    id: 'swordChurch1',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'church',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordStance'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 240,
    y: 220,
    size: 42,
  },
  {
    id: 'swordChurch2',
    name: '待定',
    kind: 'insight',
    element: 'sword',
    branch: 'church',
    icon: 'unknown',
    cost: 1,
    reqs: ['swordChurch1'],
    effect: '师承解锁后开放，节点效果待定。',
    x: 370,
    y: 220,
    size: 42,
  },
]

export const SKILL_TREES: Record<SkillTreeId, SkillTreeNode[]> = {
  nature: NATURE_TREE,
  divine: DIVINE_TREE,
  sword: SWORD_TREE,
}

export const SKILL_TREE_ROOT: Record<SkillTreeId, string> = {
  nature: 'sense',
  divine: 'divineSense',
  sword: 'swordStance',
}

export function skillTreeNode(treeId: SkillTreeId, id: string): SkillTreeNode | undefined {
  return SKILL_TREES[treeId].find((node) => node.id === id)
}
