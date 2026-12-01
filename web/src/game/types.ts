export type Gender = 'male' | 'female'

export type SkillKey =
  | 'physique'
  | 'knowledge'
  | 'will'
  | 'brawl'
  | 'sword'
  | 'nature'
  | 'divine'
  | 'cultivation'
  | 'alchemy'

export type Skill = { tier: number; exp: number }

export type WeatherKind = 'sunny' | 'cloudy' | 'overcast' | 'rain' | 'snow'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type SeasonSceneTable = Record<Season, Partial<Record<WeatherKind, string>>>

export type EquipmentSlot = 'mainHand' | 'offHand' | 'armor' | 'accessory' | 'feet'

export type Equipment = Record<EquipmentSlot, string | null>

export type WestProjectKey = 'wall' | 'ditch' | 'lamp'

export type WestState = {
  stage: 0 | 1
  construction: number
  projects: Record<WestProjectKey, number>
  points: number
  period: string | null
  setIndex: number
  accepted: string[]
  done: string[]
}

export type GuildEscortState = {
  destination: string
  segment: number
  totalSegments: number
  goodsDamaged: boolean
}

export type GuildState = {
  week: number
  accepted: string[]
  done: string[]
  escort: GuildEscortState | null
}

export type CombatBuffKey = 'sharp' | 'stone' | 'swift'

export type CombatBuffs = {
  sharpUntil: number
  stoneUntil: number
  swiftUntil: number
}

export type WorkshopState = {
  brewKitUntilDay: number
  lessonDay: number
}

export type GreenhouseState = {
  day: number
  visited: boolean
}

export type RuneShopState = {
  day: number
  looked: boolean
}

export type StarWatchState = {
  night: number
  watched: boolean
}

export type CommissionSource = 'guild' | 'workshop' | 'tavern'

export type AcceptedCommission = {
  id: string
  acceptedDay: number
  expiresDay: number
  lastHuntDay?: number
}

export type CommissionState = {
  week: number
  board: string[]
  accepted: AcceptedCommission[]
  done: string[]
  abandoned: Record<string, number>
}

export type ExamResult = 'pass' | 'fail' | 'absent'

export type ExamPackage = {
  id: string
  kind: 'monthly' | 'semester'
  day: number
  availableAt: number
  results: Record<string, ExamResult>
  year?: number
  semester?: 1 | 2
  received: boolean
  opened: boolean
}

export type BookState = {
  progress: number
  completed: boolean
  /** 一次性完成奖励是否已领取（可重复的知识书使用）。 */
  bonusClaimed?: boolean
}

export type ChangmingRole =
  | 'lantern'
  | 'keeper'
  | 'storyteller'
  | 'watch'
  | 'singer'
  | 'logistics'

export type ChangmingState = {
  scene: string | null
  role: ChangmingRole | null
  prep: 0 | 1 | 2
  choice: string | null
  incident: string | null
  freeVisits: string[]
  done: boolean
}

export type GardenCropId = 'cabbage' | 'lanfruit' | 'bitterleaf'

export type GardenPlot = {
  crop: GardenCropId | null
  growth: number
  plantedDay: number
  lastGrowDay: number
  fertilizedDay: number
}

export type GameData = {
  version: number
  day: number
  minutes: number
  location: string
  money: number
  stamina: number
  spirit: number
  mood: number
  mana: number
  hp: number
  spells: string[]
  skills: Record<SkillKey, Skill>
  /** 已学会的技能树节点，按系分组。当前只有自然系。 */
  skillTrees: Record<string, string[]>
  /** 单个法术的精通等级与经验（试行占位，不加效果）。 */
  spellMastery: Record<string, { level: number; exp: number }>
  affinity: Record<string, number>
  familiarity: Record<string, number>
  flags: Record<string, boolean>
  /** 孤儿院把捡到主角的那天当作生日；这里只记过了哪一年。 */
  birthday: { celebratedYear: number }
  weekly: { week: number; backyard: number }
  backyard: { day: number; count: number }
  garden: { plots: GardenPlot[] }
  forest: { depth: number; campFound: boolean; campLooted: boolean }
  rite: { day: number; phases: string[] }
  vacation: { day: number; kids: boolean; help: boolean; tutor: boolean; noticeDay: number }
  training: { week: number; skills: SkillKey[] }
  social: { day: number; counts: Record<string, number> }
  courseMastery: Record<string, number>
  classBonus: string | null
  inventory: Record<string, number>
  equipment: Equipment
  shop: { day: number; sold: Record<string, number> }
  books: Record<string, BookState>
  bookshelf: string[]
  west: WestState
  guild: GuildState
  prayers: { day: number; count: number }
  plaza: { day: number; fed: boolean }
  meals: { day: number; breakfast: boolean; lunch: boolean; dinner: boolean }
  relief: { day: number; cared: boolean; treated: boolean; volunteered: boolean }
  cemetery: { lastReadDay: number }
  workshop: WorkshopState
  greenhouse: GreenhouseState
  runeShop: RuneShopState
  engravings: Record<string, string[]>
  starChart: string[]
  starWatch: StarWatchState
  reputation: number
  commissions: CommissionState
  bestiarySeen: string[]
  combatBuffs: CombatBuffs
  events: {
    day: number
    count: number
    today: string[]
    lastSeen: Record<string, number>
    lastAt: number
    seen: string[]
  }
  examPackages: ExamPackage[]
  examStartDay: number
  notice: string
  log: string[]
  prologueSeen: boolean
  storyStep: number
  storyDone: boolean
  changming: ChangmingState
}

export type Player = { name: string; gender: Gender }

export type SaveData = {
  ts: number
  player: Player
  data: GameData
  battle?: { state: BattleState; bonusCopper: number }
}

export type BattlePhase = 'filling' | 'casting' | 'player' | 'submenu' | 'victory' | 'defeat'

export type BattleSubmenu = 'attack' | 'spell' | 'item' | 'weapon' | null

export type BattleCasting = {
  spellId: string
  progress: number
  manaDrained: number
}

export type BattleState = {
  kind: 'spar' | 'wild'
  enemyId: string
  enemyHp: number
  playerHp: number
  playerGauge: number
  enemyGauge: number
  elapsedTicks: number
  casting: BattleCasting | null
  actions: number
  log: string[]
  phase: BattlePhase
  submenu: BattleSubmenu
  result: string
  usedSkills: SkillKey[]
  enemyBurn?: { stacks: number } | null
  /** 敌人身上的流血层数。 */
  enemyBleed?: { stacks: number } | null
  /** 敌人身上的易损层数：受到剑击伤害 +层数。 */
  enemyVulnerable?: { stacks: number } | null
  /** 本场剑击次数，用于连斩。 */
  swordHits?: number
  /** 燃刃附魔：只对施法时的那把冷兵器生效。 */
  weaponEnchant?: { spellId: string; weaponId: string; ticksLeft: number } | null
  /** 玩家身上的持续状态，只在战斗内存在。 */
  playerPoison?: { stacks: number; ticksLeft: number } | null
  playerBleed?: { stacks: number } | null
  playerRegen?: { stacks: number } | null
  /** 疾风等自身加速增益。 */
  playerHaste?: { pct: number; ticksLeft: number } | null
  /** 敌人身上的再生层数。 */
  enemyRegen?: { stacks: number } | null
  /** 是否已经完成过形态转换。 */
  transformed?: boolean
  /** 是否由讨伐追踪进入的战斗。 */
  tracking?: boolean
}

export type Screen = 'title' | 'create' | 'game'
