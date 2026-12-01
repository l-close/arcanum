// arcanum: sword
// 剑术树的数值与效果入口。基础动作随剑术五档自动分级，不花理解点。

import type { GameData } from '../types'

/** 基础动作最高等级：跟随剑术五档。 */
export const SWORD_BASIC_MAX_LEVEL = 5

/** 连斩：每第 N 次剑击额外伤害。 */
export const SWORD_COMBO_EVERY = 3
export const SWORD_COMBO_BONUS = 3

/** 穿隙：敌人行动条低于该值时增伤。 */
export const SWORD_GAP_THRESHOLD = 30
export const SWORD_GAP_BONUS = 3

/** 割裂：剑击施加流血的概率与层数。 */
export const SWORD_CLEAVE_CHANCE = 0.2
export const SWORD_CLEAVE_STACKS = 2

/** 乘隙：对流血敌人的增伤。 */
export const SWORD_EXPLOIT_BONUS = 2

/** 易损上限。 */
export const VULNERABLE_MAX_STACKS = 3

/** 剑术等级对应的基础动作等级（1 起）。 */
export function swordBasicLevel(data: GameData): number {
  return Math.min(SWORD_BASIC_MAX_LEVEL, data.skills.sword.tier + 1)
}

/** 剑术树节点是否已掌握。基础动作与根基视为常驻。 */
export function swordNodeActive(data: GameData, id: string): boolean {
  if (id === 'swordStance') return true
  if (
    id === 'swordSlash' ||
    id === 'swordChop' ||
    id === 'swordThrust' ||
    id === 'swordGuard'
  ) {
    return true
  }
  return (data.skillTrees?.sword ?? []).includes(id)
}

/** 斩：每次剑击的固定增伤。 */
export function swordSlashBonus(data: GameData): number {
  return [2, 3, 4, 5, 6][swordBasicLevel(data) - 1]
}

/** 劈：无视的防御点数，含破甲。 */
export function swordPierce(data: GameData): number {
  const base = [2, 4, 6, 8, 10][swordBasicLevel(data) - 1]
  return base + (swordNodeActive(data, 'swordBreaker') ? 4 : 0)
}

/** 刺：施加易损的概率。 */
export function swordVulnerableChance(data: GameData): number {
  return [0.2, 0.3, 0.4, 0.5, 0.6][swordBasicLevel(data) - 1]
}

/** 格：持剑时的减伤。 */
export function swordGuardReduction(data: GameData): {
  physical: number
  spell: number
} {
  const level = swordBasicLevel(data)
  return {
    physical: [1, 1, 2, 3, 4][level - 1],
    spell: level >= 4 ? 1 : 0,
  }
}

/** 劈的破防把敌方防御压到多低。 */
export function swordEffectiveDefense(data: GameData, defense: number): number {
  return Math.max(0, defense - swordPierce(data))
}
