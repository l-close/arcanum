import { useEffect, useMemo, useRef, useState } from 'react'
import {
  getStatus,
  healAmount,
  insightProgress,
  SPELL_MASTERY_REQ,
  spellHasteTicks,
  spellMasteryDamageBonus,
  spellMasteryEnchantTicks,
  spellMasteryLevel,
  spellManaCost,
  treeLearned,
  treeNodeState,
  treeSpellBonus,
  useGame,
} from './game/store'
import {
  swordBasicLevel,
  swordGuardReduction,
  swordPierce,
  swordSlashBonus,
  swordVulnerableChance,
} from './game/content/sword'
import type { SwordBranch } from './game/content/skillTree'
import type { ContentIssue } from './game/content/validate'
import {
  BELL_TOWER_MINUTES,
  BELL_TOWER_OPEN_END,
  BELL_TOWER_OPEN_START,
  BELL_TOWER_STAMINA,
  BOOKS,
  BOOK_CATEGORY_LABEL,
  BOOK_CATEGORY_ORDER,
  BOOKSHELF_SIZE,
  BESTIARY_GROUPS,
  BESTIARY_TOTAL,
  ACADEMY_MEAL_FEE,
  CEMETERY_SWEEP_MINUTES,
  CEMETERY_SWEEP_MOOD,
  CEMETERY_SWEEP_STAMINA,
  DRINKS,
  ENEMIES,
  EQUIPMENT_SLOTS,
  GREENHOUSE_OPEN_END,
  GREENHOUSE_OPEN_START,
  RUNE_SHOP_OPEN_END,
  RUNE_SHOP_OPEN_START,
  RUNES,
  runeApplicable,
  CRAFT_RECIPES,
  GROCERY_OPEN_END,
  GROCERY_OPEN_START,
  BOOKSHOP_OPEN_END,
  BOOKSHOP_OPEN_START,
  WEAPON_SHOP_OPEN_END,
  WEAPON_SHOP_OPEN_START,
  weaponShopOpenAt,
  MAX_ACTIVE_COMMISSIONS,
  commissionById,
  commissionPay,
  reputationText,
  observatoryOpenAt,
  OBSERVATORY_OPEN_END,
  OBSERVATORY_OPEN_START,
  CONSTELLATIONS,
  SEASON_LABEL,
  calendarInfo,
  FOREST_MOVE_MINUTES,
  FOREST_EXPLORE_MINUTES,
  FOREST_EXPLORE_STAMINA,
  FOREST_DEEP_EXPLORE_MINUTES,
  FOREST_DEEP_EXPLORE_STAMINA,
  FOREST_CAMP_REST_MINUTES,
  FOREST_CAMP_REST_STAMINA,
  FOREST_CAMP_LOOT_MINUTES,
  FOREST_CAMP_SEARCH_MINUTES,
  FOREST_CAMP_HINT,
  GARDEN_CROPS,
  GARDEN_CROP_ORDER,
  LANFRUIT_ID,
  LANFRUIT_JAM_ID,
  JAM_MINUTES,
  JAM_STAMINA,
  ITEMS,
  LOCATIONS,
  NPCS,
  QUALITY,
  WEST_COMMISSIONS,
  WEST_GENERICS,
  WEST_CONSTRUCTION_MAX,
  WEST_PROJECT_MAX,
  WEST_GENERIC_MINUTES,
  WEST_GENERIC_STAMINA,
  WEST_GENERIC_CONSTRUCTION,
  WEST_GENERIC_POINTS,
  GUILD_JOB_DEFS,
  GUILD_ESCORTS,
  guildJobsForDay,
  guildEscortForDay,
  supportPeriodAt,
  nextSupportPeriod,
  isConstructionWeek,
  shopPriceAt,
  sellPriceAt,
  RELIEF_CARE_MINUTES,
  RELIEF_CARE_STAMINA,
  RELIEF_OPEN_END,
  RELIEF_OPEN_START,
  RELIEF_TIDY_MINUTES,
  RELIEF_TIDY_STAMINA,
  RELIEF_TREAT_COST,
  RELIEF_TREAT_HP,
  RELIEF_TREAT_MINUTES,
  RELIEF_VOLUNTEER_END,
  RELIEF_VOLUNTEER_MINUTES,
  RELIEF_VOLUNTEER_PAY,
  RELIEF_VOLUNTEER_START,
  RELIEF_VOLUNTEER_STAMINA,
  REST_THRESHOLD,
  SKILL_LABEL,
  SKILL_ORDER,
  SLEEP_MAX_MINUTES,
  SLEEP_MIN_MINUTES,
  SLEEP_MIN_RECOVERY_MINUTES,
  SPELLS,
  BURN_STATUS_DESC,
  SKILL_TREES,
  skillTreeNode,
  SWORD_BRANCHES,
  SWORD_TREE,
  TAVERN_DRINK_END,
  TAVERN_OPEN_END,
  TAVERN_OPEN_START,
  TAVERN_TALK_END,
  TAVERN_TALK_START,
  TAVERN_WORK_END,
  TAVERN_WORK_START,
  attackDamageRange,
  areaNeighbors,
  classSegmentAt,
  classSlotsForDay,
  courseById,
  courseExamLocationOn,
  courseLocationOn,
  coursesForYear,
  COMBAT_BUFF_EFFECT,
  COMBAT_BUFF_LABEL,
  combatBuffUntilKey,
  absoluteMinutes,
  canSellAt,
  CABBAGE_ID,
  CABBAGE_SOUP_ID,
  FERTILIZER_ID,
  FERTILIZE_MINUTES,
  FERTILIZE_STAMINA,
  GARDEN_PLOTS,
  HARVEST_MINUTES,
  HARVEST_STAMINA,
  PLANT_MINUTES,
  PLANT_STAMINA,
  WATER_MINUTES,
  WATER_STAMINA,
  COOK_MINUTES,
  COOK_STAMINA,
  COOK_OPEN_START,
  COOK_OPEN_END,
  WORKSHOP_OPEN_START,
  WORKSHOP_OPEN_END,
  WORKSHOP_WORK_MINUTES,
  WORKSHOP_WORK_STAMINA,
  WORKSHOP_WORK_SPIRIT,
  WORKSHOP_RENT_COST,
  WORKSHOP_RENT_DAYS,
  WORKSHOP_LESSON_COST,
  WORKSHOP_LESSON_MINUTES,
  WORKSHOP_LESSON_SPIRIT,
  WORKSHOP_LESSON_EXP,
  workshopPayForTier,
  RECIPES,
  recipeUnlocked,
  brewSuccessChance,
  brewFineChance,
  currentMeal,
  mealWindowHint,
  currentYear,
  dayInYear,
  ageOf,
  daysUntil,
  examThresholdForDay,
  examCoursesForYear,
  isExamDay,
  isClassDay,
  semesterEndDay,
  semesterLastExamDay,
  exitsOf,
  formatDate,
  formatMonthDay,
  formatMoney,
  formatPercent,
  formatTime,
  closedHint,
  formatHours,
  notOpenHint,
  getLocation,
  heartsText,
  isGateOpen,
  GATE_OPEN_END,
  GATE_OPEN_START,
  isCityArea,
  isLocationOpen,
  isVacation,
  isTimeWindow,
  lecturePreviewPlan,
  locationDesc,
  maxHp,
  maxSpirit,
  maxStamina,
  mealKeyFor,
  nextClassStart,
  nextExamTotal,
  nextExamThreshold,
  nextRentTotal,
  npcById,
  npcsAt,
  plazaNotices,
  reliefHasPatients,
  ritePhaseAt,
  ritePhaseDone,
  ritePrepAt,
  semesterLabel,
  semesterState,
  SEMESTER_DAYS,
  HOLIDAY_DAYS,
  shopStockAt,
  socialTier,
  skillPercent,
  spellDamageRange,
  spiritCost,
  TELEPORT_YEAR,
  tierName,
  yearLabel,
  weatherOf,
  weatherScene,
  WEATHER_LABEL,
} from './game/content'
import { formatSaveTime, listSaves, loadGame, SLOT_COUNT, getLastExport, markExported } from './game/save'
import {
  buildAllBundle,
  buildCurrentBundle,
  downloadText,
  encodeBundle,
  importAllSlots,
  importCurrentToSlot,
  isAndroidRuntime,
  parseBundleText,
  planAllImport,
  stampForFile,
} from './game/save'
import type { SaveBundle } from './game/save'
import { EVENTS, choiceBlockedReason, eventById, eventEffectSummary } from './game/events'
import { STORY } from './game/story'
import type { ChangmingRole, ExamPackage, GameData, Gender, SkillKey } from './game/types'
import {
  CHANGMING_DAY,
  CHANGMING_END_MINUTES,
  CHANGMING_PREP_DEADLINE,
  CHANGMING_ROLE_DESC,
  CHANGMING_ROLE_LABEL,
  CHANGMING_ROLE_ROOM,
  CHANGMING_ROLE_ROOM_LABEL,
  CHANGMING_ROLES,
  CHANGMING_SCENES,
  CHANGMING_START_MINUTES,
  canPrepChangming,
} from './game/changming'
import type { Location } from './game/content'
import { ItemIcon } from './ui/icons'
import { APP_VERSION } from './version'

const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

export default function App() {
  const screen = useGame((s) => s.screen)

  useEffect(() => setupAndroidBackButton(), [])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') useGame.getState().autosave()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  if (screen === 'title') return <TitleScreen />
  if (screen === 'create') return <CreateScreen />
  return <GameScreen />
}

function setupAndroidBackButton(): () => void {
  let disposed = false
  let remove: (() => void) | null = null
  void (async () => {
    try {
      const { Capacitor } = await import('@capacitor/core')
      if (!Capacitor.isNativePlatform()) return
      const { App: NativeApp } = await import('@capacitor/app')
      const handleBack = () => {
        const state = useGame.getState()
        if (state.screen === 'title') {
          if (state.titlePanel) {
            state.setTitlePanel(null)
            return
          }
          void NativeApp.exitApp()
          return
        }
        if (state.screen !== 'game') {
          void NativeApp.minimizeApp()
          return
        }
        if (state.modal) {
          state.setModal(null)
          return
        }
        if (state.battle) {
          useGame.setState({ message: '战斗中无法离开。' })
          return
        }
        void NativeApp.minimizeApp()
      }
      const backListener = await NativeApp.addListener('backButton', handleBack)
      const stateListener = await NativeApp.addListener('appStateChange', ({ isActive }) => {
        if (!isActive) useGame.getState().autosave()
      })
      remove = () => {
        void backListener.remove()
        void stateListener.remove()
      }
      if (disposed) remove()
    } catch {
      // 非安卓环境或插件不可用
    }
  })()
  return () => {
    disposed = true
    remove?.()
  }
}

function TitleScreen() {
  const setScreen = useGame((s) => s.setScreen)
  const continueGame = useGame((s) => s.continueGame)
  const savesRev = useGame((s) => s.savesRev)
  const titlePanel = useGame((s) => s.titlePanel)
  const setTitlePanel = useGame((s) => s.setTitlePanel)
  const [msg, setMsg] = useState('')
  const saves = useMemo(() => listSaves(), [savesRev])
  const auto = useMemo(() => loadGame('auto'), [savesRev])
  const hasAuto = auto !== null
  const hasAny = saves.some((s) => s !== null)

  return (
    <div className="title-screen">
      <div className="title-mark">ARCANUM</div>
      <div className="title-sub">长明学院 · 银月城</div>
      <div className="title-actions">
        <button className="menu-btn" onClick={() => setScreen('create')}>开始新游戏</button>
        <button
          className={`menu-btn${hasAuto ? ' highlight' : ''}`}
          disabled={!hasAuto}
          onClick={() => {
            if (!continueGame()) setMsg('没有可用的自动存档。')
          }}
        >
          继续
        </button>
        <button className="menu-btn" disabled={!hasAny} onClick={() => setTitlePanel('saves')}>
          读取存档
        </button>
      </div>
      {auto && (
        <div className="title-save-hint">
          上次存档：{formatMonthDay(auto.data.day)} · {semesterLabel(auto.data.day)} · {formatTime(auto.data.minutes)}
        </div>
      )}
      {msg && <div className="title-msg">{msg}</div>}
      <div className="title-foot">文字驱动的沙盒生活模拟 · v{APP_VERSION}</div>

      {titlePanel === 'saves' && (
        <ModalShell title="读取存档" onClose={() => setTitlePanel(null)}>
          <SaveSlots mode="title" onTransfer={(kind) => setTitlePanel(kind)} />
        </ModalShell>
      )}
      {titlePanel === 'export' && (
        <ModalShell title="导出存档" onClose={() => setTitlePanel('saves')}>
          <ExportPanel mode="title" />
        </ModalShell>
      )}
      {titlePanel === 'import' && (
        <ModalShell title="导入存档" onClose={() => setTitlePanel('saves')}>
          <ImportPanel mode="title" />
        </ModalShell>
      )}
    </div>
  )
}

function CreateScreen() {
  const startNewGame = useGame((s) => s.startNewGame)
  const [name, setName] = useState('')
  const [gender, setGender] = useState<Gender>('male')

  return (
    <div className="create-screen">
      <div className="panel create-panel">
        <h1>入学登记</h1>
        <p className="muted">十岁那年的事，你已经不记得了。你只知道，是诺拉修女在城外的雾里发现了你。</p>
        <label className="field">
          <span>姓名</span>
          <input
            value={name}
            maxLength={12}
            placeholder="输入你的名字"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <div className="field">
          <span>性别</span>
          <div className="seg">
            <button className={gender === 'male' ? 'seg-btn on' : 'seg-btn'} onClick={() => setGender('male')}>
              男
            </button>
            <button className={gender === 'female' ? 'seg-btn on' : 'seg-btn'} onClick={() => setGender('female')}>
              女
            </button>
          </div>
        </div>
        <button className="primary-btn" onClick={() => startNewGame(name, gender)}>
          进入长明学院
        </button>
      </div>
    </div>
  )
}

function GameScreen() {
  const data = useGame((s) => s.data)
  const sidebarOpen = useGame((s) => s.sidebarOpen)
  const modal = useGame((s) => s.modal)
  const skillTreeOpen = useGame((s) => s.skillTreeOpen)
  const message = useGame((s) => s.message)
  const toggleSidebar = useGame((s) => s.toggleSidebar)
  const playerName = useGame((s) => s.player.name)
  const storyTarget = useGame((s) => s.storyTarget)
  const storyRoute = useGame((s) => s.storyRoute)
  const pendingEvent = useGame((s) => s.pendingEvent)
  const pendingEncounter = useGame((s) => s.pendingEncounter)
  const battle = useGame((s) => s.battle)
  const clearNotice = useGame((s) => s.clearNotice)
  const clearMessage = useGame((s) => s.clearMessage)
  const checkExamPackages = useGame((s) => s.checkExamPackages)
  const checkChangming = useGame((s) => s.checkChangming)
  const checkBirthday = useGame((s) => s.checkBirthday)
  const checkVacation = useGame((s) => s.checkVacation)
  const checkGarden = useGame((s) => s.checkGarden)
  const [npcId, setNpcId] = useState<string | null>(null)

  useEffect(() => {
    setNpcId(null)
  }, [data.location])

  useEffect(() => {
    checkExamPackages()
  }, [data.location, data.day, data.minutes, modal, pendingEvent, battle, checkExamPackages])

  useEffect(() => {
    checkChangming()
  }, [
    data.location,
    data.day,
    data.minutes,
    data.storyStep,
    data.changming.scene,
    data.changming.done,
    modal,
    pendingEvent,
    battle,
    checkChangming,
  ])

  useEffect(() => {
    checkBirthday()
  }, [
    data.location,
    data.day,
    data.minutes,
    data.storyDone,
    data.storyStep,
    data.birthday.celebratedYear,
    data.changming.scene,
    modal,
    pendingEvent,
    battle,
    checkBirthday,
  ])

  useEffect(() => {
    checkVacation()
  }, [data.day, checkVacation])

  useEffect(() => {
    checkGarden()
  }, [data.day, checkGarden])

  const loc = getLocation(data.location)
  const inForestRoute =
    data.location === 'forestDeep' || (data.location === 'forest' && data.forest.depth > 0)
  const weather = weatherOf(data.day)
  const weatherText = weatherScene(data.location, data.day)
  const npcsHere = npcsAt(data.location, data.day, data.minutes)
  const segment = classSegmentAt(data.location, data.minutes, data.day)
  const meal = currentMeal(data.minutes)
  const auto = listSaves()
  const autoSave = auto[auto.length - 1]
  const rentDays = daysUntil(nextRentTotal(data.day, data.minutes), data.day, data.minutes)
  const examTotal = nextExamTotal(data.day, data.minutes)
  const examDays = examTotal === null ? null : daysUntil(examTotal, data.day, data.minutes)
  const semState = semesterState(data.day)
  const vacationDay =
    semState === 'summer'
      ? dayInYear(data.day) - SEMESTER_DAYS + 1
      : semState === 'winter'
        ? dayInYear(data.day) - (SEMESTER_DAYS * 2 + HOLIDAY_DAYS) + 1
        : null
  const supportPeriod = supportPeriodAt(data.day)
  const inScene = data.storyStep >= 0 && data.storyStep < STORY.length && storyTarget === null
  const inTransition = storyTarget !== null
  const nextLeg = storyRoute[0] ? getLocation(storyRoute[0]) : null
  const targetScene = storyTarget !== null ? STORY[storyTarget] : null
  const objective = inTransition
    ? nextLeg
      ? `目标：前往${nextLeg.name}`
      : targetScene
        ? `目标：等到 ${formatTime(targetScene.time)}`
        : ''
    : ''
  const classSlots = classSlotsForDay(data.day)
  const currentClassSlot = classSlots.find(
    (slot) => data.minutes >= slot.start && data.minutes < slot.end,
  )
  const nextClassSlot = classSlots.find((slot) => data.minutes < slot.start)
  const classStripText = currentClassSlot
    ? `${data.location === currentClassSlot.location ? '正在上课' : '现在有课'}：${currentClassSlot.subject} ${formatTime(currentClassSlot.start)}–${formatTime(currentClassSlot.end)}`
    : nextClassSlot
      ? `下一节 ${formatTime(nextClassSlot.start)} ${nextClassSlot.subject} · 还有 ${nextClassSlot.start - data.minutes} 分钟`
      : classSlots.length > 0
        ? '今天没有课了'
        : isExamDay(data.day)
          ? '今天有考试'
          : '今天没有课'

  return (
    <div className="game-shell">
      <header className="topbar">
        <div className="top-item">
          <span className="top-label">金钱</span>
          <span className={`top-value${data.money < 0 ? ' debt' : ''}`}>{formatMoney(data.money)}</span>
          {data.money < 0 && <span className="debt-tag">欠款</span>}
        </div>
        <div className="top-item">
          <span className="top-label">时间</span>
          <span className="top-value">{formatTime(data.minutes)}</span>
        </div>
        <div className="top-item">
          <span className="top-label">日期</span>
          <span className="top-value">{formatDate(data.day)} · {WEATHER_LABEL[weather]}</span>
        </div>
        <div className="top-spacer" />
        <div className="top-auto">{autoSave ? '自动存档可用' : '尚无存档'}</div>
      </header>

      <div className="class-strip">{classStripText}</div>

      <div className="game-body">
        {sidebarOpen && <div className="sidebar-backdrop" onClick={toggleSidebar} />}
        {sidebarOpen && <StatusRail />}
        <main className="main-panel">
          {battle ? (
            <BattleView />
          ) : data.guild.escort ? (
            <EscortView />
          ) : data.changming.scene ? (
            <ChangmingView />
          ) : (
            <>
              <div className="countdown">
                <span>{semesterLabel(data.day)}</span>
                <span>距离还款：{rentDays === 0 ? '今天' : `${rentDays} 天`}</span>
                <span>
                  {semState === 'summer' || semState === 'winter'
                    ? `${semState === 'summer' ? '暑假' : '寒假'}第 ${vacationDay} 天 · ${
                        (vacationDay ?? 0) >= HOLIDAY_DAYS
                          ? '最后一天'
                          : `还剩 ${HOLIDAY_DAYS - (vacationDay ?? 0)} 天`
                      }`
                    : semState === 'after'
                      ? '本学年已结束'
                      : `距离下一次考试：${examDays === null ? '本学期已结束' : examDays === 0 ? '今天' : `${examDays} 天`}`}
                </span>
                {supportPeriod && (
                  <span>{supportPeriod.kind === 'holiday' ? '本月' : '本周'}：边区支援</span>
                )}
              </div>
              <div className="loc-line">
                <span className="loc-name">{loc.name}</span>
              </div>
              {data.notice && (
                <div className="notice">
                  <span>{data.notice}</span>
                  <button className="mini-btn" onClick={clearNotice}>知道了</button>
                </div>
              )}
              {pendingEncounter ? (
                <>
                  <div className="narration">
                    {locationDesc(loc, data.minutes, data.day, data.west)}
                    {weatherText && <span className="weather-line">{weatherText}</span>}
                  </div>
                  <EncounterView />
                </>
              ) : pendingEvent ? (
                <>
                  <div className="narration">
                    {locationDesc(loc, data.minutes, data.day, data.west)}
                    {weatherText && <span className="weather-line">{weatherText}</span>}
                  </div>
                  <EventView />
                </>
              ) : inScene ? (
                <StorySceneView />
              ) : npcId ? (
                <NpcView
                  npcId={npcId}
                  onLeave={() => {
                    setNpcId(null)
                  }}
                />
              ) : (
                <>
                  <div className="narration">
                    {locationDesc(loc, data.minutes, data.day, data.west)}
                    {weatherText && <span className="weather-line">{weatherText}</span>}
                  </div>
                  {npcsHere.length > 0 && (
                    <div className="loc-npcs">现在在这里：{npcsHere.map((n) => n.short).join('、')}</div>
                  )}
                  {objective && <div className="objective">{objective}</div>}
                  {message && <div className="message">{message}</div>}
                  <Actions
                    segment={segment}
                    meal={meal}
                    onPickNpc={(id) => {
                      setNpcId(id)
                      clearMessage()
                    }}
                  />
                  {!inForestRoute && (!inTransition || storyRoute.length > 0) && (
                    <>
                      <div className="divider" />
                      <div className="section-title">去别处</div>
                      <MoveList restrictedTarget={inTransition ? storyRoute[0] ?? null : null} />
                    </>
                  )}
                  {!inForestRoute && <CityMap location={data.location} />}
                </>
              )}
            </>
          )}
        </main>
      </div>

      <footer className="bottombar">
        <button className="foot-btn" onClick={toggleSidebar}>
          {sidebarOpen ? '收起状态' : '展开状态'}
        </button>
        <div className="foot-spacer" />
        <span className="foot-name">{playerName}</span>
      </footer>

      {modal === 'sleep' && <SleepModal />}
      {modal === 'study' && <StudyModal />}
      {modal === 'practice' && <PracticeModal />}
      {modal === 'battleSelect' && <BattleSelectModal />}
      {modal === 'wait' && <WaitModal />}
      {modal === 'inventory' && <InventoryModal />}
      {modal === 'relations' && <RelationsModal />}
      {modal === 'stats' && <StatsModal />}
      {modal === 'eventPicker' && <EventPickerModal />}
      {modal === 'plazaNotices' && <PlazaNoticesModal />}
      {modal === 'bookshelf' && <BookshelfModal />}
      {modal === 'reading' && <ReadingModal />}
      {modal === 'exam' && <ExamModal />}
      {modal === 'examHandoff' && <ExamHandoffModal />}
      {modal === 'examOpen' && <ExamOpenModal />}
      {modal === 'westBoard' && <WestBoardModal />}
      {modal === 'westRecord' && <WestRecordModal />}
      {modal === 'academyBoard' && <AcademyBoardModal />}
      {modal === 'changmingConfirm' && <ChangmingConfirmModal />}
      {modal === 'guildBoard' && <GuildBoardModal />}
      {modal === 'commissions' && <CommissionsModal />}
      {modal === 'bestiary' && <BestiaryModal />}
      {modal === 'shop' && <ShopModal />}
      {modal === 'garden' && <GardenModal />}
      {modal === 'cook' && <CookModal />}
      {modal === 'brew' && <BrewModal />}
      {modal === 'workshop' && <WorkshopModal />}
      {modal === 'engrave' && <EngraveModal />}
      {modal === 'starChart' && <StarChartModal />}
      {modal === 'calendar' && <CalendarModal />}
      {modal === 'drinks' && <DrinkModal />}
      {modal === 'save' && <SavesModal />}
      {modal === 'export' && <ExportModal />}
      {modal === 'import' && <ImportModal />}
      {modal === 'log' && <LogModal />}
      {modal === 'debug' && <DebugModal />}
      {skillTreeOpen && <SkillTreeScreen />}
    </div>
  )
}

function formatBattleTime(ticks: number): string {
  const totalSeconds = Math.floor(ticks / 10)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function combatBuffText(data: GameData): string {
  const now = absoluteMinutes(data.day, data.minutes)
  return (['sharp', 'stone', 'swift'] as const)
    .map((key) => ({ key, until: data.combatBuffs[combatBuffUntilKey(key)] }))
    .filter((item) => item.until > now)
    .map(
      (item) =>
        `${COMBAT_BUFF_LABEL[item.key]} ${COMBAT_BUFF_EFFECT[item.key]}（${Math.ceil(
          (item.until - now) / 60,
        )}h）`,
    )
    .join(' · ')
}

function BattleView() {
  const battle = useGame((s) => s.battle)
  const data = useGame((s) => s.data)
  const modal = useGame((s) => s.modal)
  const locName = getLocation(data.location).name
  const playerName = useGame((s) => s.player.name)
  const tick = useGame((s) => s.battleTick)
  const openSubmenu = useGame((s) => s.battleOpenSubmenu)
  const back = useGame((s) => s.battleBack)
  const attack = useGame((s) => s.battleAttack)
  const cast = useGame((s) => s.battleCast)
  const useItem = useGame((s) => s.battleUseItem)
  const changeWeapon = useGame((s) => s.battleChangeWeapon)
  const yieldBattle = useGame((s) => s.battleYield)
  const close = useGame((s) => s.battleClose)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!battle || (battle.phase !== 'filling' && battle.phase !== 'casting') || modal !== null) return
    const id = window.setInterval(() => {
      if (!document.hidden) tick()
    }, 100)
    return () => window.clearInterval(id)
  }, [battle?.phase, modal, tick])

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [battle?.log.length, battle?.actions])

  if (!battle) return null
  const enemy = ENEMIES[battle.enemyId]
  if (!enemy) return null

  const hpMax = maxHp(data.skills.physique.tier)
  const mainHand = data.equipment.mainHand
  const weapon = mainHand ? ITEMS[mainHand] : null
  const battleWeapons = Object.entries(data.inventory)
    .filter(([id, qty]) => {
      const def = ITEMS[id]
      return qty > 0 && def?.type === 'equipment' && def.slot === 'mainHand'
    })
    .sort(([a], [b]) => (a === mainHand ? -1 : b === mainHand ? 1 : 0))
  const hasOtherWeapon = battleWeapons.some(([id]) => id !== mainHand)
  const swordEquipped = weapon?.weapon === 'sword'
  const hasMedium = !!weapon?.medium
  const gearSum = (key: 'spellPower' | 'melee') =>
    Object.values(data.equipment).reduce(
      (sum, id) => sum + (id ? ITEMS[id]?.[key] ?? 0 : 0),
      0,
    )
  const runeOn = (slot: 'mainHand' | 'accessory', rune: string) => {
    const id = data.equipment[slot]
    return !!id && (data.engravings[id] ?? []).includes(rune)
  }
  const battleSpells = data.spells
    .map((id) => SPELLS[id])
    .filter((spell): spell is NonNullable<typeof spell> => !!spell)
  const spellWeaponOk = (spell: NonNullable<(typeof battleSpells)[number]>) =>
    spell.enchant
      ? !!weapon && !weapon.medium
      : spell.heal || spell.haste
        ? true
        : hasMedium
  const battleHaste = getStatus(battle, 'player', 'haste')
  const spellCanCast = (spell: NonNullable<(typeof battleSpells)[number]>) =>
    spellWeaponOk(spell) &&
    data.mana >= spellManaCost(data, spell) &&
    !(spell.heal && battle.playerHp >= hpMax) &&
    !(spell.haste && battleHaste && (battleHaste.ticksLeft ?? 0) > 0)
  const spellRange = (spell: NonNullable<(typeof battleSpells)[number]>) =>
    spell.enchant || spell.heal || spell.haste
      ? null
      : spellDamageRange(
          spell,
          enemy.resist,
          gearSum('spellPower') +
            (runeOn('mainHand', 'spell') || runeOn('accessory', 'spell') ? 1 : 0) +
            treeSpellBonus(data, spell) +
            spellMasteryDamageBonus(data, spell.id),
        )
  const brawlRange = attackDamageRange(
    'brawl',
    data.skills.brawl.tier,
    mainHand,
    enemy.defense,
    (data.flags.book_brawl_manual ? 1 : 0) + gearSum('melee'),
  )
  const swordRange = attackDamageRange(
    'sword',
    data.skills.sword.tier,
    mainHand,
    Math.max(0, enemy.defense - swordPierce(data)),
    swordSlashBonus(data) + gearSum('melee'),
  )
  const battleItems = Object.entries(data.inventory).filter(([id, qty]) => {
    if (qty <= 0) return false
    const def = ITEMS[id]
    return (
      def?.type === 'consumable' &&
      !!(
        def.effect?.hp ||
        def.effect?.mana ||
        def.effect?.combatBuff ||
        def.effect?.poisonCure ||
        def.effect?.bleedCure ||
        def.effect?.regen
      )
    )
  })
  const rangeText = (range: [number, number]) => `${range[0]}–${range[1]}`
  const castReason =
    battleSpells.length === 0
      ? '尚未学会法术'
      : battleSpells.some((spell) => spellCanCast(spell))
        ? '选择一个法术'
        : battleHaste
          ? '疾风生效中'
          : '当前无法施放'
  const phaseLabel =
    battle.phase === 'player'
      ? '可以行动'
      : battle.phase === 'submenu'
        ? '选择行动'
        : battle.phase === 'casting'
          ? '吟唱中'
          : battle.phase === 'victory'
            ? '胜利'
            : battle.phase === 'defeat'
              ? battle.kind === 'wild'
                ? '战斗结束'
                : '练习结束'
              : '行动条充能中'
  const enemyBurn = getStatus(battle, 'enemy', 'burn')
  const enemyRegen = getStatus(battle, 'enemy', 'regen')
  const enemyBleed = getStatus(battle, 'enemy', 'bleed')
  const enemyVulnerable = getStatus(battle, 'enemy', 'vulnerable')
  const playerPoison = getStatus(battle, 'player', 'poison')
  const playerBleed = getStatus(battle, 'player', 'bleed')
  const playerRegen = getStatus(battle, 'player', 'regen')
  const playerHaste = getStatus(battle, 'player', 'haste')
  const burnText = enemyBurn ? `烧伤 ×${enemyBurn.stacks}` : ''
  const regenText = enemyRegen ? `再生 ${enemyRegen.stacks}` : ''
  const enemyBleedText = enemyBleed ? `流血 ×${enemyBleed.stacks}` : ''
  const enemyVulnerableText = enemyVulnerable ? `易损 ×${enemyVulnerable.stacks}` : ''
  const enemyStatus =
    [
      burnText,
      enemyBleedText,
      enemyVulnerableText,
      regenText,
      battle.enemyGauge >= 100 ? '行动就绪' : '',
    ]
      .filter(Boolean)
      .join(' · ') || '—'
  const playerStatusParts: string[] = []
  const buffText = combatBuffText(data)
  if (buffText) playerStatusParts.push(buffText)
  if (playerPoison) {
    playerStatusParts.push(
      `中毒 ${playerPoison.stacks} 层（${Math.max(
        1,
        Math.ceil((playerPoison.ticksLeft ?? 0) / 10),
      )} 秒）`,
    )
  }
  if (playerBleed) playerStatusParts.push(`流血 ${playerBleed.stacks} 层`)
  if (playerRegen) playerStatusParts.push(`再生 ${playerRegen.stacks} 层`)
  if (playerHaste) {
    playerStatusParts.push(
      `疾风 行动条 +${Math.round((playerHaste.pct ?? 0) * 100)}%（${Math.max(
        1,
        Math.ceil((playerHaste.ticksLeft ?? 0) / 10),
      )} 秒）`,
    )
  }
  if (battle.weaponEnchant) {
    playerStatusParts.push(
      `燃刃 ${Math.max(1, Math.ceil(battle.weaponEnchant.ticksLeft / 10))} 秒`,
    )
  }
  const playerStatus = playerStatusParts.join(' · ') || '—'

  const tracking = !!battle.tracking
  return (
    <div className="battle-screen">
      <div className="battle-head">
        <span className="battle-title">
          {battle.kind === 'wild'
            ? `${data.guild.escort ? '护送途中' : locName} · ${tracking ? '追踪' : '遭遇'}`
            : '演武场 · 切磋'}
        </span>
        <span className="battle-round">战斗时间 {formatBattleTime(battle.elapsedTicks)} · {phaseLabel}</span>
      </div>

      <div className="battle-combatant enemy">
        <div className="battle-name-row">
          <span className="battle-name">{enemy.name}</span>
          <span className="battle-tag">{enemy.speed > 0 ? '会还手' : '不会还手'}</span>
        </div>
        <div className="battle-desc">{enemy.desc}</div>
        {enemy.traits && enemy.traits.length > 0 && (
          <div className="battle-traits">
            特性　
            {enemy.traits.map((trait) => `${trait.name} · ${trait.battleDesc ?? trait.desc}`).join('；')}
          </div>
        )}
        <BattleBar label="生命" value={battle.enemyHp} max={enemy.hp} kind="hp" />
        <BattleBar label="魔力" value={0} max={0} kind="mana" />
        <BattleBar
          label="行动"
          value={battle.enemyGauge}
          max={100}
          kind="gauge"
          ready={battle.enemyGauge >= 100}
        />
        <div className="battle-status" title={burnText ? BURN_STATUS_DESC : undefined}>
          状态　{enemyStatus}
        </div>
      </div>

      <div className="battle-log" ref={logRef}>
        {battle.log.map((line, i) => (
          <div className="battle-log-line" key={i}>{line}</div>
        ))}
      </div>

      <div className="battle-combatant player">
        <div className="battle-name-row">
          <span className="battle-name">{playerName}</span>
          <span className="battle-tag">{swordEquipped ? '持剑' : hasMedium ? '持杖' : '空手'}</span>
        </div>
        <BattleBar label="生命" value={battle.playerHp} max={hpMax} kind="hp" />
        <BattleBar label="魔力" value={data.mana} max={100} kind="mana" />
        <BattleBar
          label="行动"
          value={battle.playerGauge}
          max={100}
          kind="gauge"
          ready={battle.phase === 'player' || battle.phase === 'submenu'}
        />
        {battle.casting && (
          <BattleBar label="吟唱" value={battle.casting.progress} max={100} kind="gauge" ready={false} />
        )}
        <div className="battle-status">
          状态　{playerStatus}
        </div>
      </div>

      {battle.phase === 'filling' && (
        <div className="battle-hint">行动条充能中……充满后可以选择行动。</div>
      )}
      {battle.phase === 'casting' && (
        <div className="battle-hint">你正在吟唱。敌方行动条仍在充能。</div>
      )}

      {battle.phase === 'player' && (
        <div className="battle-actions">
          <button className="battle-action-btn" onClick={() => openSubmenu('attack')}>
            <span className="battle-action-label">攻击</span>
            <span className="battle-action-cost">格斗 / 剑术</span>
          </button>
          <button
            className="battle-action-btn"
            disabled={battleSpells.length === 0}
            onClick={() => openSubmenu('spell')}
          >
            <span className="battle-action-label">法术</span>
            <span className="battle-action-cost">{castReason}</span>
          </button>
          <button
            className="battle-action-btn"
            disabled={battleItems.length === 0}
            onClick={() => openSubmenu('item')}
          >
            <span className="battle-action-label">物品</span>
            <span className="battle-action-cost">
              {battleItems.length === 0 ? '没有可用物品' : `${battleItems.length} 种`}
            </span>
          </button>
          <button className="battle-action-btn" onClick={() => openSubmenu('weapon')}>
            <span className="battle-action-label">换武器</span>
            <span className="battle-action-cost">{weapon?.name ?? '未装备主手'}</span>
          </button>
          <button className="battle-action-btn danger" onClick={yieldBattle}>
            <span className="battle-action-label">{battle.kind === 'wild' ? '逃跑' : '认输'}</span>
            <span className="battle-action-cost">
              {battle.kind === 'wild' ? '退出战斗' : '结束练习'}
            </span>
          </button>
        </div>
      )}

      {battle.phase === 'submenu' && battle.submenu === 'attack' && (
        <div className="battle-subpanel">
          <div className="battle-sub-title">选择攻击方式</div>
          <button className="battle-sub-btn" onClick={() => attack('brawl')}>
            <span>格斗</span>
            <small>{weapon?.weapon === 'staff' ? '杖击' : '徒手'} · {rangeText(brawlRange)}</small>
          </button>
          <button
            className="battle-sub-btn"
            disabled={!swordEquipped}
            onClick={() => attack('sword')}
          >
            <span>剑术</span>
            <small>{swordEquipped ? `剑 · ${rangeText(swordRange)}` : '需要装备剑'}</small>
          </button>
          <button className="battle-back" onClick={back}>返回</button>
        </div>
      )}

      {battle.phase === 'submenu' && battle.submenu === 'weapon' && (
        <div className="battle-subpanel">
          <div className="battle-sub-title">换武器</div>
          {battleWeapons.length === 0 ? (
            <div className="hint">背包里没有主手武器。</div>
          ) : (
            <>
              {battleWeapons.map(([id, qty]) => {
                const def = ITEMS[id]
                const equipped = mainHand === id
                const kindLabel = def.medium
                  ? '施法媒介'
                  : def.weapon === 'sword'
                    ? '剑'
                    : '主手'
                return (
                  <button
                    key={id}
                    className="battle-sub-btn"
                    disabled={equipped}
                    onClick={() => changeWeapon(id)}
                  >
                    <span>
                      {def.name} ×{qty}
                    </span>
                    <small>
                      {equipped ? '已装备' : `${kindLabel} · 威力 ${def.power ?? 0}`}
                    </small>
                  </button>
                )
              })}
              {!hasOtherWeapon && <div className="hint">没有其他主手武器。</div>}
            </>
          )}
          <button className="battle-back" onClick={back}>
            返回
          </button>
        </div>
      )}

      {battle.phase === 'submenu' && battle.submenu === 'spell' && (
        <div className="battle-subpanel">
          <div className="battle-sub-title">选择法术</div>
          {battleSpells.length === 0 && <div className="hint">尚未学会战斗法术。</div>}
          {battleSpells.map((spell) => {
            const cost = spellManaCost(data, spell)
            const can = spellCanCast(spell)
            const range = spellRange(spell)
            const masteryLv = spellMasteryLevel(data, spell.id)
            const masteryLabel = masteryLv > 0 && spell.mastery
              ? ` · 精通 ${['', 'I', 'II', 'III'][masteryLv]}（${spell.mastery.short[masteryLv - 1]}）`
              : ''
            const hasteTicks = spell.haste
              ? spellHasteTicks(data, spell.id, spell.haste.ticks)
              : 0
            const reason =
              spell.haste && battleHaste && (battleHaste.ticksLeft ?? 0) > 0
                ? `疾风生效中（${Math.ceil((battleHaste.ticksLeft ?? 0) / 10)} 秒）`
                : spell.heal && battle.playerHp >= hpMax
                ? '生命已满'
                : !spellWeaponOk(spell)
                  ? spell.enchant
                    ? '需要冷兵器'
                    : '需要施法媒介'
                  : data.mana < cost
                    ? '魔力不足'
                    : ''
            return (
              <button
                key={spell.id}
                className="battle-sub-btn"
                disabled={!can}
                onClick={() => cast(spell.id)}
              >
                <span>{spell.name}</span>
                <small>
                  {spell.element} · {cost} 魔力 · 吟唱 {spell.castTicks / 10} 秒 ·{' '}
                  {spell.enchant
                    ? `附魔 ${spellMasteryEnchantTicks(data, spell.id, 200) / 10} 秒`
                    : spell.heal
                      ? `恢复 ${healAmount(data)} 生命`
                      : spell.haste
                        ? `行动条 +${Math.round(spell.haste.pct * 100)}% · ${hasteTicks / 10} 秒`
                        : range
                          ? rangeText(range)
                          : ''}
                  {masteryLabel}
                  {reason ? ` · ${reason}` : ''}
                </small>
              </button>
            )
          })}
          <button className="battle-back" onClick={back}>返回</button>
        </div>
      )}

      {battle.phase === 'submenu' && battle.submenu === 'item' && (
        <div className="battle-subpanel">
          <div className="battle-sub-title">选择物品</div>
          {battleItems.length === 0 && <div className="hint">没有可以在战斗中使用的物品。</div>}
          {battleItems.map(([id, qty]) => {
            const def = ITEMS[id]
            const buffKey = def.effect?.combatBuff
            const healHp = def.effect?.hp ?? 0
            const healMana = def.effect?.mana ?? 0
            const hpFull = healHp > 0 && battle.playerHp >= hpMax && !healMana
            const manaFull = healMana > 0 && data.mana >= 100 && !healHp
            const buffActive = buffKey
              ? data.combatBuffs[combatBuffUntilKey(buffKey)] >
                absoluteMinutes(data.day, data.minutes)
              : false
            const disabled = hpFull || manaFull || buffActive
            const effectText = buffKey
              ? `${COMBAT_BUFF_LABEL[buffKey]} ${COMBAT_BUFF_EFFECT[buffKey]}`
              : `${healHp ? `生命 +${healHp}` : ''}${healHp && healMana ? ' · ' : ''}${
                  healMana ? `魔力 +${healMana}` : ''
                }`
            return (
              <button
                key={id}
                className="battle-sub-btn"
                disabled={disabled}
                onClick={() => useItem(id)}
              >
                <span>{def.name} ×{qty}</span>
                <small>
                  {disabled
                    ? buffActive
                      ? '已生效'
                      : hpFull
                        ? '生命已满'
                        : '魔力已满'
                    : effectText}
                </small>
              </button>
            )
          })}
          <button className="battle-back" onClick={back}>返回</button>
        </div>
      )}

      {(battle.phase === 'victory' || battle.phase === 'defeat') && (
        <div className="battle-result">
          <div className="battle-result-title">
            {battle.phase === 'victory'
              ? battle.kind === 'wild'
                ? '战斗结束'
                : '练习结束'
              : battle.kind === 'wild'
                ? '你退出了战斗'
                : '你认输了'}
          </div>
          <p>{battle.result}</p>
          <div className="battle-result-reward">
            获得：
            {battle.phase === 'victory' && battle.usedSkills.length > 0
              ? battle.usedSkills
                  .map((key) => `${SKILL_LABEL[key]}经验 +${enemy.expValue}`)
                  .join(' · ')
              : '未获得技能经验'}
          </div>
          <div className="battle-result-meta">
            用时约 {Math.max(1, battle.actions)} 分钟 · 生命 {Math.max(1, battle.playerHp)} / {hpMax}
          </div>
          <button className="primary-btn" onClick={close}>
            {battle.kind === 'wild' ? '结束战斗' : '结束练习'}
          </button>
        </div>
      )}
    </div>
  )
}

function BattleBar({
  label,
  value,
  max,
  kind,
  ready,
}: {
  label: string
  value: number
  max: number
  kind: 'hp' | 'mana' | 'gauge'
  ready?: boolean
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  const num = max > 0 ? `${Math.max(0, Math.round(value))} / ${max}` : '-- / --'
  return (
    <div className="battle-stat">
      <span className="battle-stat-label">{label}</span>
      <div className="battle-bar">
        <div
          className={`battle-bar-fill ${kind} ${ready ? 'ready' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`battle-stat-num ${ready ? 'ready' : ''}`}>
        {kind === 'gauge' && ready ? '行动就绪' : num}
      </span>
    </div>
  )
}

function StorySceneView() {
  const data = useGame((s) => s.data)
  const reply = useGame((s) => s.storyReply)
  const choose = useGame((s) => s.storyChoose)
  const cont = useGame((s) => s.storyContinue)
  const scene = STORY[data.storyStep]
  if (!scene) return null
  const paragraphs = reply ?? scene.text

  return (
    <div className="story">
      <div className="story-text">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {reply ? (
        <button className="primary-btn story-continue" onClick={cont}>继续</button>
      ) : scene.choices ? (
        <div className="story-choices">
          {scene.choices.map((c, i) => (
            <button key={i} className="story-choice" onClick={() => choose(i)}>
              {c.label}
            </button>
          ))}
        </div>
      ) : (
        <button className="primary-btn story-continue" onClick={cont}>
          {scene.continueLabel ?? '继续'}
        </button>
      )}
    </div>
  )
}

function ChangmingView() {
  const data = useGame((s) => s.data)
  const choose = useGame((s) => s.changmingChoose)
  const cont = useGame((s) => s.changmingContinue)
  const scene = data.changming.scene ? CHANGMING_SCENES[data.changming.scene] : null
  if (!scene) return null
  const paragraphs = scene.text(data)
  const choices = scene.choices?.(data) ?? []
  return (
    <div className="story changming-view">
      <div className="event-title">长明夜</div>
      <div className="story-text">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {choices.length > 0 ? (
        <div className="story-choices">
          {choices.map((c, i) => (
            <button key={i} className="story-choice" onClick={() => choose(i, scene.id)}>
              {c.label}
            </button>
          ))}
        </div>
      ) : (
        <button className="primary-btn story-continue" onClick={() => cont(scene.id)}>
          {scene.id === 'ending' ? '结束' : '继续'}
        </button>
      )}
    </div>
  )
}

function ChangmingConfirmModal() {
  const role = useGame((s) => s.pendingChangmingRole)
  const choose = useGame((s) => s.chooseChangmingRole)
  const cancel = useGame((s) => s.cancelChangmingPrep)
  if (!role) return null
  return (
    <ModalShell title="长明夜准备" onClose={cancel}>
      <p className="package-text">你选择成为「{CHANGMING_ROLE_LABEL[role]}」。</p>
      <p className="hint">{CHANGMING_ROLE_DESC[role]}</p>
      <p className="hint">长明夜的角色选定后不能更改。准备场景会立即开始。</p>
      <div className="row-head">
        <button className="primary-btn" onClick={() => choose(role)}>
          确认
        </button>
        <button className="mini-btn" onClick={cancel}>
          返回
        </button>
      </div>
    </ModalShell>
  )
}

function EventView() {
  const data = useGame((s) => s.data)
  const pendingEvent = useGame((s) => s.pendingEvent)
  const eventResult = useGame((s) => s.eventResult)
  const choose = useGame((s) => s.eventChoose)
  const cont = useGame((s) => s.eventContinue)
  const event = pendingEvent ? eventById(pendingEvent) : null
  if (!event) return null

  return (
    <div className="event-view">
      <div className="event-kicker">事件</div>
      <div className="event-title">{event.title}</div>
      <div className="story-text">
        {(eventResult ? [eventResult] : event.text).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {eventResult ? (
        <button className="primary-btn story-continue" onClick={cont}>继续</button>
      ) : (
        <div className="story-choices">
          {event.choices.map((c, i) => {
            const blocked = choiceBlockedReason(data, c.effects)
            return (
              <button
                key={i}
                className="story-choice"
                disabled={!!blocked}
                onClick={() => choose(i)}
              >
                <span className="story-choice-label">
                  {c.label}
                  {blocked && <span className="choice-note">（{blocked}）</span>}
                </span>
                <span className="choice-effects">
                  {eventEffectSummary(c.effects, data, event.expCapTier)}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function EncounterView() {
  const pending = useGame((s) => s.pendingEncounter)
  const resolve = useGame((s) => s.resolveEncounter)
  if (!pending) return null
  const enemy = ENEMIES[pending.enemyId]
  return (
    <div className="event-view">
      <div className="event-kicker">遭遇</div>
      <div className="event-title">{enemy?.name ?? '未知'}</div>
      <div className="story-text">
        <p>{pending.prelude}</p>
      </div>
      <div className="story-choices">
        <button className="story-choice" onClick={() => resolve('fight')}>
          <span className="story-choice-label">上前</span>
        </button>
        {!pending.tracking && (
          <button className="story-choice" onClick={() => resolve('avoid')}>
            <span className="story-choice-label">绕开</span>
            <span className="choice-effects">10 分钟 · 可能被追上</span>
          </button>
        )}
      </div>
    </div>
  )
}

function StatusRail() {
  const data = useGame((s) => s.data)
  const battle = useGame((s) => s.battle)
  const setModal = useGame((s) => s.setModal)
  const staminaMax = maxStamina(data.skills.physique.tier)
  const spiritMax = maxSpirit(data.skills.will.tier)
  const hpMax = maxHp(data.skills.physique.tier)
  return (
    <aside className="sidebar">
      <div className="side-title">状态</div>
      <Meter label="生命" value={battle ? battle.playerHp : data.hp} max={hpMax} kind="hp" />
      <Meter label="体力" value={data.stamina} max={staminaMax} kind="stamina" />
      <Meter label="精神" value={data.spirit} max={spiritMax} kind="spirit" />
      <Meter label="心情" value={data.mood} max={100} kind="mood" />
      <Meter label="魔力" value={data.mana} max={100} kind="mana" />
      <div className="side-buff">药剂　{combatBuffText(data) || '无'}</div>
      <div className="side-sep" />
      <div className="side-menu">
        <button className="side-menu-btn full" onClick={() => setModal('stats')}>属性</button>
        <button className="side-menu-btn full" onClick={() => setModal('relations')}>关系</button>
        <button className="side-menu-btn full" onClick={() => setModal('commissions')}>委托</button>
        <button className="side-menu-btn full" onClick={() => setModal('bestiary')}>图鉴</button>
        <button className="side-menu-btn" onClick={() => setModal('inventory')}>物品</button>
        <button className="side-menu-btn" onClick={() => setModal('log')}>日志</button>
        <button className="side-menu-btn" onClick={() => setModal('save')}>存档</button>
        <button className="side-menu-btn" onClick={() => setModal('debug')}>调试</button>
      </div>
    </aside>
  )
}

type MeterKind = 'hp' | 'stamina' | 'spirit' | 'mood' | 'mana'

function Meter({ label, value, max, kind }: { label: string; value: number; max: number; kind: MeterKind }) {
  const desc = meterDesc(value, max, kind)
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100))
  return (
    <div className="meter">
      <div className="meter-head">
        <span className="meter-label">{label}</span>
        <span className={`meter-desc ${desc.tone}`}>{desc.text}</span>
      </div>
      <div className="bar">
        <div className={`bar-fill ${desc.tone} ${kind}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="meter-num">{Math.round(value)} / {max}</div>
    </div>
  )
}

function meterDesc(value: number, max: number, kind: MeterKind) {
  if (kind === 'hp') {
    const pct = (value / Math.max(1, max)) * 100
    if (pct >= 80) return { text: '你身上没什么伤。', tone: 'good' }
    if (pct >= 50) return { text: '你身上有些擦伤。', tone: 'neutral' }
    if (pct >= 25) return { text: '你伤得不轻。', tone: 'warn' }
    return { text: '你快站不住了。', tone: 'bad' }
  }
  if (kind === 'mood') {
    if (value >= 80) return { text: '你心情不错。', tone: 'good' }
    if (value >= 50) return { text: '你还算平静。', tone: 'neutral' }
    if (value >= 30) return { text: '你有些提不起劲。', tone: 'warn' }
    return { text: '你心里堵得慌。', tone: 'bad' }
  }
  if (kind === 'mana') {
    if (value >= 80) return { text: '魔力充盈。', tone: 'good' }
    if (value >= 50) return { text: '魔力尚可。', tone: 'neutral' }
    if (value >= 25) return { text: '魔力有些枯竭。', tone: 'warn' }
    return { text: '魔力几乎见底。', tone: 'bad' }
  }
  const pct = (value / Math.max(1, max)) * 100
  if (kind === 'spirit') {
    if (pct >= 80) return { text: '你思路清晰。', tone: 'good' }
    if (pct >= 50) return { text: '你还能集中。', tone: 'neutral' }
    if (pct >= 25) return { text: '你有些头昏。', tone: 'warn' }
    return { text: '你几乎无法思考。', tone: 'bad' }
  }
  if (pct >= 80) return { text: '你体力充足。', tone: 'good' }
  if (pct >= 50) return { text: '你还有力气。', tone: 'neutral' }
  if (pct >= 25) return { text: '你有点累了。', tone: 'warn' }
  return { text: '你快撑不住了。', tone: 'bad' }
}

function Actions({
  segment,
  meal,
  onPickNpc,
}: {
  segment: ReturnType<typeof classSegmentAt>
  meal: ReturnType<typeof currentMeal>
  onPickNpc: (id: string) => void
}) {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const attendClass = useGame((s) => s.attendClass)
  const slackClass = useGame((s) => s.slackClass)
  const previewClass = useGame((s) => s.previewClass)
  const visitGreenhouse = useGame((s) => s.visitGreenhouse)
  const identifyHerbs = useGame((s) => s.identifyHerbs)
  const lookAtRunes = useGame((s) => s.lookAtRunes)
  const observeStars = useGame((s) => s.observeStars)
  const askCalendar = useGame((s) => s.askCalendar)
  const openStarChart = useGame((s) => s.openStarChart)
  const eat = useGame((s) => s.eat)
  const rest = useGame((s) => s.rest)
  const workShop = useGame((s) => s.workShop)
  const workPotionWorkshop = useGame((s) => s.workPotionWorkshop)
  const workTavern = useGame((s) => s.workTavern)
  const listenTavern = useGame((s) => s.listenTavern)
  const pray = useGame((s) => s.pray)
  const meditate = useGame((s) => s.meditate)
  const walkPlaza = useGame((s) => s.walkPlaza)
  const readPlazaNotices = useGame((s) => s.readPlazaNotices)
  const feedPigeons = useGame((s) => s.feedPigeons)
  const searchLibrary = useGame((s) => s.searchLibrary)
  const startExam = useGame((s) => s.startExam)
  const startOpenExamPackage = useGame((s) => s.startOpenExamPackage)
  const acceptWestCommission = useGame((s) => s.acceptWestCommission)
  const doWestCommission = useGame((s) => s.doWestCommission)
  const doWestGeneric = useGame((s) => s.doWestGeneric)
  const listenWestRumors = useGame((s) => s.listenWestRumors)
  const westLookout = useGame((s) => s.westLookout)
  const westPatrol = useGame((s) => s.westPatrol)
  const doGuildJob = useGame((s) => s.doGuildJob)
  const startEscort = useGame((s) => s.startEscort)
  const returnFromEscort = useGame((s) => s.returnFromEscort)
  const helpBackyard = useGame((s) => s.helpBackyard)
  const teleport = useGame((s) => s.teleport)
  const helpOrphanKids = useGame((s) => s.helpOrphanKids)
  const waterPlot = useGame((s) => s.waterPlot)
  const waterAll = useGame((s) => s.waterAll)
  const fertilizePlot = useGame((s) => s.fertilizePlot)
  const harvestPlot = useGame((s) => s.harvestPlot)
  const harvestAll = useGame((s) => s.harvestAll)
  const cookCabbageSoup = useGame((s) => s.cookCabbageSoup)
  const helpOrphanage = useGame((s) => s.helpOrphanage)
  const tutorKids = useGame((s) => s.tutorKids)
  const joinRite = useGame((s) => s.joinRite)
  const prepareRite = useGame((s) => s.prepareRite)
  const sweepGrave = useGame((s) => s.sweepGrave)
  const forestExplore = useGame((s) => s.forestExplore)
  const forestDeeper = useGame((s) => s.forestDeeper)
  const forestBack = useGame((s) => s.forestBack)
  const forestCampRest = useGame((s) => s.forestCampRest)
  const forestCampLoot = useGame((s) => s.forestCampLoot)
  const forestCampSearch = useGame((s) => s.forestCampSearch)
  const gatherHerbs = useGame((s) => s.gatherHerbs)
  const trackElite = useGame((s) => s.trackElite)
  const careHerbs = useGame((s) => s.careHerbs)
  const tidyDonations = useGame((s) => s.tidyDonations)
  const careForPatients = useGame((s) => s.careForPatients)
  const treatAtRelief = useGame((s) => s.treatAtRelief)
  const volunteerAtRelief = useGame((s) => s.volunteerAtRelief)
  const climbBellTower = useGame((s) => s.climbBellTower)
  const storyTarget = useGame((s) => s.storyTarget)
  const storyRoute = useGame((s) => s.storyRoute)
  const storyWait = useGame((s) => s.storyWait)
  const wait = useGame((s) => s.wait)
  const beginChangmingPrep = useGame((s) => s.beginChangmingPrep)
  const startChangmingAgain = useGame((s) => s.startChangmingAgain)
  const loc = data.location
  const examDay = isExamDay(data.day)
  const examCourses = examDay ? examCoursesForYear(currentYear(data.day)) : []
  const examResultFor = (courseId: string) =>
    data.examPackages.find((p) => p.kind === 'monthly' && p.day === data.day)?.results[
      courseId
    ]
  const examActions = (
    <>
      <div className="hint">今天是月考日，课程暂停。</div>
      {examCourses
        .filter((course) => courseExamLocationOn(course, data.day) === loc)
        .map((course) => {
          const result = examResultFor(course.id)
          if (result) {
            return (
              <div className="hint" key={course.id}>
                {course.name} 已考完。
              </div>
            )
          }
          if (data.minutes < course.start) {
            return (
              <div className="hint" key={course.id}>
                {course.name} 考试 {formatTime(course.start)} 开始。
              </div>
            )
          }
          if (data.minutes >= course.start + 30) {
            return (
              <div className="hint" key={course.id}>
                {course.name} 入场时间已过，按缺考处理。
              </div>
            )
          }
          return (
            <ActionBtn
              key={course.id}
              onClick={() => startExam(course.id)}
              label={`参加考试 · ${course.name}`}
              cost={`${(course.end - course.start) / 60} 小时 · 开考后 30 分钟内入场`}
            />
          )
        })}
    </>
  )
  const lecturePlan = loc === 'lecture' ? lecturePreviewPlan(data.day, data.minutes) : null
  const westPeriod = supportPeriodAt(data.day)
  const canDoWest = (id: string) =>
    data.west.accepted.includes(id) && !data.west.done.includes(id)
  const westCommissionBtn = (id: string) => {
    if (!canDoWest(id)) return null
    const def = WEST_COMMISSIONS[id]
    if (!def) return null
    return (
      <ActionBtn
        key={id}
        onClick={() => doWestCommission(id)}
        label={def.name}
        cost={`${def.minutes} 分钟 · 体力 -${def.stamina}`}
      />
    )
  }
  const westGenericBtns = (location: string) => {
    if (!westPeriod) return null
    return WEST_GENERICS.filter((g) => g.location === location).map((g) => (
      <ActionBtn
        key={g.id}
        onClick={() => doWestGeneric(g.id)}
        label={g.name}
        cost={
          data.west.stage === 0
            ? `${WEST_GENERIC_MINUTES} 分钟 · 体力 -${WEST_GENERIC_STAMINA} · 建设值 +${WEST_GENERIC_CONSTRUCTION} · 支援点 +${WEST_GENERIC_POINTS}`
            : `${WEST_GENERIC_MINUTES} 分钟 · 体力 -${WEST_GENERIC_STAMINA} · 支援点 +${WEST_GENERIC_POINTS}`
        }
      />
    ))
  }
  const guildEscort = guildEscortForDay(data.day)
  const guildJobBtn = (id: 'haul' | 'errand' | 'inventory') => {
    if (!data.guild.accepted.includes(id) || data.guild.done.includes(id)) return null
    const def = GUILD_JOB_DEFS[id]
    return (
      <ActionBtn
        key={id}
        onClick={() => doGuildJob(id)}
        label={def.name}
        cost={`${def.minutes} 分钟 · 体力 -${def.stamina} · ${def.money} 铜`}
      />
    )
  }
  const remain = segment ? segment.segmentEnd - data.minutes : 0
  const nextClass = nextClassStart(loc, data.day, data.minutes)
  const waitToClass = nextClass === null ? null : nextClass - data.minutes
  const canWaitToClass = waitToClass !== null && waitToClass > 0 && waitToClass <= 30
  const physicalClass = segment ? courseById(segment.courseId)?.kind === 'physical' : false
  const latePenalty = remain >= 15 && remain < 30
  const classSpiritCost = spiritCost(3, data.mood)
  const studySpiritCost = spiritCost(4, data.mood)
  const classFaint = !physicalClass && data.spirit <= classSpiritCost
  const studyFaint = data.spirit <= studySpiritCost
  const classSlots = classSlotsForDay(data.day)
  const currentClassSlot = classSlots.find(
    (slot) => data.minutes >= slot.start && data.minutes < slot.end,
  )
  const nextClassSlot = classSlots.find((slot) => data.minutes < slot.start)
  const classHint =
    currentClassSlot && data.location !== currentClassSlot.location
      ? `现在有课：${currentClassSlot.subject} ${formatTime(currentClassSlot.start)}–${formatTime(currentClassSlot.end)}（${getLocation(currentClassSlot.location).name}）。`
      : nextClassSlot && nextClassSlot.start - data.minutes <= 15
        ? `快上课了。${formatTime(nextClassSlot.start)} ${nextClassSlot.subject}，${getLocation(nextClassSlot.location).name}。`
        : ''
  const canteenFee = loc === 'canteen' && isVacation(data.day) ? ACADEMY_MEAL_FEE : 0
  const ritePhase = loc === 'chapel' ? ritePhaseAt(data.day, data.minutes) : null
  const riteDone = ritePhase ? ritePhaseDone(data.rite, data.day, ritePhase.key) : false
  const ritePrep = loc === 'chapel' ? ritePrepAt(data.day, data.minutes) : null
  const classActions = segment ? (
    <>
      <ActionBtn
        onClick={attendClass}
        label={`${physicalClass ? '训练' : '听课'} · ${segment.label}`}
        cost={
          remain >= 15
            ? `${remain} 分钟 · ${physicalClass ? '体力 -4' : `精神 -${classSpiritCost}`}${classFaint ? ' · 会昏倒' : ''}${latePenalty ? ' · 迟到，收益减半' : ''}`
            : `${remain} 分钟 · 无收益`
        }
      />
      {latePenalty && <div className="hint">本段已过 {30 - remain} 分钟，收益减半。</div>}
      <ActionBtn onClick={slackClass} label="摸鱼" cost={`${remain} 分钟`} />
    </>
  ) : null

  if (storyTarget !== null) {
    if (storyRoute.length > 0) return null
    const scene = STORY[storyTarget]
    const remain = Math.max(0, scene.time - data.minutes)
    return (
      <div className="actions">
        <div className="section-title">行动</div>
        <ActionBtn
          onClick={storyWait}
          label={`等到 ${formatTime(scene.time)}`}
          cost={`${remain} 分钟`}
        />
      </div>
    )
  }

  const changmingPrepActions = () => {
    if (segment || examDay) return null
    const current = data.changming
    if (current.role) {
      if (CHANGMING_ROLE_ROOM[current.role] !== loc) return null
      if (current.prep === 1) {
        if (!canPrepChangming(data, 30)) {
          return <div className="hint">长明夜准备已经结束。</div>
        }
        return (
          <ActionBtn
            onClick={startChangmingAgain}
            label="再练一次 · 长明夜准备"
            cost="30 分钟"
          />
        )
      }
      if (current.prep === 2) {
        return <div className="hint">长明夜准备已经完成。</div>
      }
      return null
    }
    if (!canPrepChangming(data, 60)) return null
    const roleButton = (role: ChangmingRole, label: string) => (
      <ActionBtn
        key={role}
        onClick={() => beginChangmingPrep(role)}
        label={label}
        cost="1 小时 · 长明夜准备"
      />
    )
    if (loc === 'canteen') return <>{roleButton('lantern', '帮忙做灯')}{roleButton('logistics', '准备热饮')}</>
    if (loc === 'academy') return roleButton('keeper', '试主灯')
    if (loc === 'library') return roleButton('storyteller', '翻学院旧事')
    if (loc === 'yard') return roleButton('watch', '记巡夜路线')
    if (loc === 'lecture') return roleButton('singer', '练短歌')
    return null
  }

  return (
    <div className="actions">
      <div className="section-title">行动</div>
      {classHint && <div className="class-hint">{classHint}</div>}
      {canPrepChangming(data, 60) && loc === 'academy' && !data.changming.role && (
        <div className="hint">
          长明夜准备：食堂（灯匠 / 后勤）、前庭（守灯人）、藏书阁（讲述者）、演武场（巡夜）、讲堂（领唱）。
        </div>
      )}
      {changmingPrepActions()}
      {examDay && loc !== 'lecture' && loc !== 'yard' && (
        <div className="hint">今天是月考日。考试在讲堂与演武场进行。</div>
      )}
      {loc === 'lecture' && (
        examDay ? (
          examActions
        ) : segment ? (
          classActions
        ) : lecturePlan?.ok ? (
          <ActionBtn
            onClick={previewClass}
            label={`预习 · ${lecturePlan.subject}`}
            cost={`${lecturePlan.minutes} 分钟 · 精神 -${classSpiritCost}${classFaint ? ' · 会昏倒' : ''}`}
          />
        ) : (
          <>
            <div className="hint">{lecturePlan?.reason ?? '现在没有课。'}</div>
            {canWaitToClass && lecturePlan && !lecturePlan.ok && (
              <ActionBtn
                onClick={() => wait(waitToClass!)}
                label="等到上课"
                cost={`${waitToClass} 分钟 · ${formatTime(nextClass!)}`}
              />
            )}
          </>
        )
      )}
      {loc === 'library' && (
        <ActionBtn
          onClick={() => setModal('study')}
          label="自习"
          cost={`0.5 小时 · 精神 -${studySpiritCost}${studyFaint ? ' · 会昏倒' : ''}`}
        />
      )}
      {loc === 'library' && <ActionBtn onClick={() => setModal('reading')} label="阅读" cost="0.5 小时" />}
      {loc === 'library' && (
        <ActionBtn onClick={searchLibrary} label="翻阅藏书" cost="0.5 小时 · 体力 -2" />
      )}
      {(loc === 'canteen' || loc === 'orphanCanteen') &&
        (() => {
          if (!meal) return <div className="hint">{mealWindowHint(data.minutes)}</div>
          const key = mealKeyFor(meal)
          if (key && data.meals.day === data.day && data.meals[key]) {
            return <div className="hint">你已经吃过{meal}了。</div>
          }
          if (canteenFee > 0 && data.money < canteenFee) {
            return <div className="hint">吃饭需要 {canteenFee} 铜。</div>
          }
          return (
            <ActionBtn
              onClick={eat}
              label={`吃饭 · ${meal}`}
              cost={`0.5 小时 · 体力 +8${canteenFee > 0 ? ` · ${canteenFee} 铜` : ''}`}
            />
          )
        })()}
      {loc === 'orphanCanteen' &&
        (isTimeWindow(data.minutes, COOK_OPEN_START, COOK_OPEN_END) ? (
          <ActionBtn
            onClick={() => setModal('cook')}
            label="借灶做饭"
            cost={`${COOK_MINUTES} 分钟/份 · 体力 -${COOK_STAMINA}`}
          />
        ) : (
          <div className="hint">灶台已经熄了。</div>
        ))}
      {loc === 'yard' && (
        examDay ? (
          examActions
        ) : segment ? (
          classActions
        ) : (
          <>
            <div className="hint">现在没有武艺课。</div>
            <ActionBtn onClick={() => setModal('practice')} label="练习" cost="0.5 小时 · 体力 -5" />
            <ActionBtn onClick={() => setModal('battleSelect')} label="切磋" cost="木桩 / 练习人偶" />
            {canWaitToClass && (
              <ActionBtn
                onClick={() => wait(waitToClass!)}
                label="等到上课"
                cost={`${waitToClass} 分钟 · ${formatTime(nextClass!)}`}
              />
            )}
          </>
        )
      )}
      {segment && (loc === 'brewery' || loc === 'herbGarden') && classActions}
      {loc === 'backyard' && (
        <>
          <ActionBtn onClick={() => setModal('garden')} label="菜园" cost="4 块地 · 白菜" />
          <ActionBtn onClick={helpBackyard} label="打理后院" cost="2 小时 · 体力 -10" />
          <ActionBtn onClick={() => setModal('practice')} label="练习" cost="0.5 小时" />
        </>
      )}
      {loc === 'town' && (
        <>
          <ActionBtn onClick={readPlazaNotices} label="看告示" cost="5 分钟" />
          <ActionBtn onClick={feedPigeons} label="喂鸽子" cost="5 分钟 · 1 铜" />
          <ActionBtn onClick={walkPlaza} label="散步" cost="15 分钟 · 体力 -1" />
        </>
      )}
      {(loc === 'dorm' || loc === 'westInn') && <ActionBtn onClick={() => setModal('sleep')} label="睡觉" cost="1 小时起" />}
      {loc === 'westGate' && <ActionBtn onClick={() => setModal('shop')} label="小摊" cost="—" />}
      {loc === 'westGate' && (
        <ActionBtn onClick={() => setModal('westBoard')} label="查看委托板" cost="—" />
      )}
      {loc === 'westGate' && westCommissionBtn('wall')}
      {loc === 'westGate' && westCommissionBtn('ditch')}
      {loc === 'westGate' && westCommissionBtn('maintenance')}
      {loc === 'westGate' && westGenericBtns('westGate')}
      {loc === 'westInn' && (
        <ActionBtn onClick={() => setModal('westRecord')} label="工程记录" cost="—" />
      )}
      {loc === 'westInn' && westCommissionBtn('care')}
      {loc === 'westInn' && westGenericBtns('westInn')}
      {loc === 'westMarket' && (
        <ActionBtn onClick={() => setModal('shop')} label="补给摊" cost="—" />
      )}
      {loc === 'westMarket' && (
        <ActionBtn onClick={listenWestRumors} label="听镇民说话" cost="15 分钟" />
      )}
      {loc === 'westMarket' && westCommissionBtn('lamp')}
      {loc === 'westMarket' && westGenericBtns('westMarket')}
      {loc === 'westEdge' && westCommissionBtn('patrol')}
      {loc === 'westTower' && data.west.stage < 1 && westGenericBtns('westTower')}
      {loc === 'westTower' && data.west.stage >= 1 && (
        <>
          <ActionBtn onClick={westLookout} label="远望" cost="5 分钟" />
          <ActionBtn onClick={westPatrol} label="巡逻" cost="2 小时 · 体力 -10" />
        </>
      )}
      {loc === 'academy' && (
        <ActionBtn onClick={() => setModal('academyBoard')} label="查看告示板" cost="—" />
      )}
      {loc === 'guild' && (
        <ActionBtn onClick={() => setModal('guildBoard')} label="查看委托板" cost="—" />
      )}
      {loc === 'guild' && guildJobBtn('haul')}
      {loc === 'guild' && guildJobBtn('errand')}
      {loc === 'guild' && guildJobBtn('inventory')}
      {loc === 'gate' &&
        data.guild.accepted.includes('escort') &&
        !data.guild.done.includes('escort') &&
        !data.guild.escort && (
          <ActionBtn
            onClick={startEscort}
            label={`开始护送 · ${guildEscort.name}`}
            cost={`${guildEscort.segments * 30} 分钟 · 体力 -12`}
          />
        )}
      {['oldStation', 'forestDepot', 'eastFarm'].includes(loc) && (
        <ActionBtn onClick={returnFromEscort} label="返回城门" cost="1 小时" />
      )}
      {loc === 'dorm' && <ActionBtn onClick={meditate} label="冥想" cost="1 小时" />}
      {loc === 'dorm' && <ActionBtn onClick={() => setModal('bookshelf')} label="书柜" cost="—" />}
      {loc === 'dorm' && <ActionBtn onClick={() => setModal('reading')} label="阅读" cost="0.5 小时" />}
      {loc === 'dorm' && data.workshop.brewKitUntilDay > data.day && (
        <ActionBtn
          onClick={() => setModal('brew')}
          label="炼药"
          cost={`30 分钟 · 炼药工具剩余 ${data.workshop.brewKitUntilDay - data.day} 天`}
        />
      )}
      {loc === 'dorm' &&
        (() => {
          const pkg = data.examPackages.find((p) => p.received && !p.opened)
          return pkg ? (
            <ActionBtn
              onClick={() => startOpenExamPackage(pkg.id)}
              label="拆开包裹"
              cost="—"
            />
          ) : null
        })()}
      {loc === 'shop' &&
        (isTimeWindow(data.minutes, GROCERY_OPEN_START, GROCERY_OPEN_END) ? (
          <>
            <ActionBtn onClick={() => setModal('shop')} label="购买" cost="—" />
            <ActionBtn onClick={workShop} label="打工" cost="2 小时 · 体力 -12" />
          </>
        ) : (
          <div className="hint">{closedHint('杂货店', GROCERY_OPEN_START, GROCERY_OPEN_END)}</div>
        ))}
      {loc === 'greenhouse' &&
        (isTimeWindow(data.minutes, GREENHOUSE_OPEN_START, GREENHOUSE_OPEN_END) ? (
          <>
            <ActionBtn onClick={visitGreenhouse} label="参观" cost="15 分钟" />
            <ActionBtn onClick={identifyHerbs} label="辨认药草" cost="30 分钟 · 精神 -3" />
            <ActionBtn onClick={() => setModal('shop')} label="买药草" cost="—" />
          </>
        ) : (
          <div className="hint">
            {`温室已经锁门了。（${formatHours(GREENHOUSE_OPEN_START, GREENHOUSE_OPEN_END)} 开放）`}
          </div>
        ))}
      {loc === 'runeShop' &&
        (isTimeWindow(data.minutes, RUNE_SHOP_OPEN_START, RUNE_SHOP_OPEN_END) ? (
          <>
            <ActionBtn onClick={lookAtRunes} label="看符文" cost="15 分钟" />
            <ActionBtn onClick={() => setModal('engrave')} label="装备刻印" cost="30 分钟 · 按刻印收费" />
          </>
        ) : (
          <div className="hint">{closedHint('符文工坊', RUNE_SHOP_OPEN_START, RUNE_SHOP_OPEN_END)}</div>
        ))}
      {loc === 'observatory' &&
        (observatoryOpenAt(data.minutes) ? (
          <>
            <ActionBtn onClick={observeStars} label="观星" cost="30 分钟 · 精神 -1" />
            <ActionBtn onClick={askCalendar} label="问节令" cost="10 分钟" />
            <ActionBtn onClick={openStarChart} label="看星图" cost="5 分钟" />
          </>
        ) : (
          <div className="hint">{notOpenHint('星象台', OBSERVATORY_OPEN_START, OBSERVATORY_OPEN_END)}</div>
        ))}
      {loc === 'potionWorkshop' &&
        (isTimeWindow(data.minutes, WORKSHOP_OPEN_START, WORKSHOP_OPEN_END) ? (
          <>
            <ActionBtn onClick={() => setModal('shop')} label="买卖药剂" cost="—" />
            <ActionBtn onClick={() => setModal('workshop')} label="租借与请教" cost="—" />
            <ActionBtn
              onClick={workPotionWorkshop}
              label="打临时工"
              cost={`${WORKSHOP_WORK_MINUTES / 60} 小时 · 体力 -${WORKSHOP_WORK_STAMINA} · 精神 -${WORKSHOP_WORK_SPIRIT} · 报酬 ${workshopPayForTier(
                data.skills.alchemy.tier,
              )} 铜`}
            />
          </>
        ) : (
          <div className="hint">{closedHint('药剂工坊', WORKSHOP_OPEN_START, WORKSHOP_OPEN_END)}</div>
        ))}
      {loc === 'bookshop' &&
        (isTimeWindow(data.minutes, BOOKSHOP_OPEN_START, BOOKSHOP_OPEN_END) ? (
          <ActionBtn onClick={() => setModal('shop')} label="买书" cost="—" />
        ) : (
          <div className="hint">{closedHint('旧书铺', BOOKSHOP_OPEN_START, BOOKSHOP_OPEN_END)}</div>
        ))}
      {loc === 'weaponShop' &&
        (weaponShopOpenAt(data.minutes) ? (
          <ActionBtn onClick={() => setModal('shop')} label="购买与打造" cost="—" />
        ) : (
          <div className="hint">{closedHint('武具店', WEAPON_SHOP_OPEN_START, WEAPON_SHOP_OPEN_END)}</div>
        ))}
      {loc === 'tavern' &&
        (() => {
          if (!isTimeWindow(data.minutes, TAVERN_OPEN_START, TAVERN_OPEN_END)) {
            return <div className="hint">{closedHint('酒馆', TAVERN_OPEN_START, TAVERN_OPEN_END)}</div>
          }
          if (!isTimeWindow(data.minutes, TAVERN_OPEN_START, TAVERN_DRINK_END)) {
            return <div className="hint">{`快打烊了。（${formatTime(TAVERN_OPEN_END)} 关门）`}</div>
          }

          const workOpen = isTimeWindow(data.minutes, TAVERN_WORK_START, TAVERN_WORK_END)
          const talkOpen = isTimeWindow(data.minutes, TAVERN_TALK_START, TAVERN_TALK_END)
          const beforeWork = isTimeWindow(data.minutes, TAVERN_OPEN_START, TAVERN_WORK_START)
          const afterTalk = isTimeWindow(data.minutes, TAVERN_TALK_END, TAVERN_OPEN_END)

          return (
            <>
              {workOpen ? (
                <ActionBtn onClick={workTavern} label="打工" cost="2 小时 · 体力 -12" />
              ) : (
                <div className="hint">
                  {beforeWork ? '再晚一点才热闹。' : '今晚的活已经干完了。'}
                </div>
              )}
              <ActionBtn onClick={() => setModal('drinks')} label="来一杯" cost="10–15 分钟" />
              {talkOpen ? (
                <ActionBtn
                  onClick={listenTavern}
                  label="听人聊天"
                  cost={
                    data.skills.knowledge.tier < 1
                      ? '15 分钟 · 可能获得学识'
                      : '15 分钟 · 心情 +1'
                  }
                />
              ) : (
                <div className="hint">
                  {afterTalk ? '客人已经散得差不多了。' : '再晚一点才热闹。'}
                </div>
              )}
            </>
          )
        })()}
      {loc === 'chapel' && <ActionBtn onClick={pray} label="祷告" cost="0.5 小时" />}
      {loc === 'chapel' && <ActionBtn onClick={meditate} label="冥想" cost="1 小时" />}
      {loc === 'relief' &&
        (() => {
          if (!isTimeWindow(data.minutes, RELIEF_OPEN_START, RELIEF_OPEN_END)) {
            return (
              <div className="hint">
                {`救济院已经熄灯了。（${formatHours(RELIEF_OPEN_START, RELIEF_OPEN_END)} 开放）`}
              </div>
            )
          }
          const hasPatients = reliefHasPatients(data.day)
          const cared = data.relief.day === data.day && data.relief.cared
          const treated = data.relief.day === data.day && data.relief.treated
          const volunteered = data.relief.day === data.day && data.relief.volunteered
          const hpMax = maxHp(data.skills.physique.tier)
          return (
            <>
              <ActionBtn
                onClick={tidyDonations}
                label="整理捐赠"
                cost={`${RELIEF_TIDY_MINUTES} 分钟 · 体力 -${RELIEF_TIDY_STAMINA}`}
              />
              {hasPatients ? (
                cared ? (
                  <div className="hint">今天已经照顾过了。病人已经休息了。</div>
                ) : (
                  <ActionBtn
                    onClick={careForPatients}
                    label="照顾病人"
                    cost={`${RELIEF_CARE_MINUTES} 分钟 · 体力 -${RELIEF_CARE_STAMINA}`}
                  />
                )
              ) : (
                <div className="hint">今天救济院很安静，床位都空着。</div>
              )}
              {treated ? (
                <div className="hint">今天已经接受过治疗了。</div>
              ) : data.hp >= hpMax ? (
                <div className="hint">你现在不需要治疗。</div>
              ) : data.money < RELIEF_TREAT_COST ? (
                <div className="hint">治疗需要 {RELIEF_TREAT_COST} 铜。</div>
              ) : (
                <ActionBtn
                  onClick={treatAtRelief}
                  label="接受治疗"
                  cost={`${RELIEF_TREAT_MINUTES} 分钟 · ${RELIEF_TREAT_COST} 铜 · 生命 +${RELIEF_TREAT_HP}`}
                />
              )}
              {data.flags.church_volunteer &&
                (volunteered ? (
                  <div className="hint">今天已经帮过忙了。</div>
                ) : isTimeWindow(data.minutes, RELIEF_VOLUNTEER_START, RELIEF_VOLUNTEER_END) ? (
                  <ActionBtn
                    onClick={volunteerAtRelief}
                    label="义工"
                    cost={`${RELIEF_VOLUNTEER_MINUTES / 60} 小时 · +${RELIEF_VOLUNTEER_PAY} 铜`}
                  />
                ) : (
                  <div className="hint">这个时间救济院不需要帮手。</div>
                ))}
            </>
          )
        })()}
      {loc === 'orphanage' && isVacation(data.day) && (
        <>
          {data.vacation.day === data.day && data.vacation.help ? (
            <div className="hint">今天已经帮过忙了。</div>
          ) : (
            <ActionBtn
              onClick={helpOrphanage}
              label="帮孤儿院干活"
              cost="1 小时 · 体力 -4 · 心情 +1 · 体质经验 +1"
            />
          )}
          {data.vacation.day === data.day && data.vacation.tutor ? (
            <div className="hint">今天已经给孩子们补过课了。</div>
          ) : (
            <ActionBtn
              onClick={tutorKids}
              label="给孩子们补课"
              cost="1 小时 · 精神 -2 · 学识经验 +2"
            />
          )}
          {data.vacation.day === data.day && data.vacation.kids ? (
            <div className="hint">今天已经陪过孩子们了。</div>
          ) : (
            <ActionBtn onClick={helpOrphanKids} label="陪孩子们" cost="1 小时 · 体力 -3 · 心情 +2" />
          )}
        </>
      )}
      {loc === 'chapel' && ritePrep && (
        <ActionBtn
          onClick={prepareRite}
          label="圣祷准备"
          cost={`${ritePrep.night ? '2 小时' : '1 小时'} · 体力 -${ritePrep.night ? 7 : 4} · 心情 +${ritePrep.night ? 2 : 1}`}
        />
      )}
      {loc === 'chapel' &&
        ritePhase &&
        (riteDone ? (
          <div className="hint">这一段已经参加过了。</div>
        ) : (
          <ActionBtn
            onClick={joinRite}
            label={`参加${ritePhase.night === 'summer' ? '夏夜圣祷' : ritePhase.night === 'winter' ? '冬夜圣祷' : '圣祷'} · ${ritePhase.name}`}
            cost={`${Math.min(30, ritePhase.end - data.minutes)} 分钟 · 精神 +${ritePhase.night ? 2 : 1} · 心情 +${ritePhase.night ? 2 : 1}`}
          />
        ))}
      {loc === 'teleportRoom' &&
        (currentYear(data.day) >= TELEPORT_YEAR ? (
          <ActionBtn onClick={() => teleport('west')} label="前往边区小镇" cost="即时" />
        ) : (
          <div className="hint">传送阵还没有对你开放。</div>
        ))}
      {loc === 'westGate' && (
        <ActionBtn onClick={() => teleport('town')} label="返回长明学院" cost="即时" />
      )}
      {loc === 'bellTower' &&
        (isTimeWindow(data.minutes, BELL_TOWER_OPEN_START, BELL_TOWER_OPEN_END) ? (
          <ActionBtn
            onClick={climbBellTower}
            label="登钟楼"
            cost={`${BELL_TOWER_MINUTES} 分钟 · 体力 -${BELL_TOWER_STAMINA}`}
          />
        ) : (
          <div className="hint">
            {`钟楼的门锁着。（${formatHours(BELL_TOWER_OPEN_START, BELL_TOWER_OPEN_END)} 开放）`}
          </div>
        ))}
      {loc === 'gate' && !isGateOpen(data.minutes) && (
        <div className="hint">
          {`城门已经关了。（${formatHours(GATE_OPEN_START, GATE_OPEN_END)} 可以出城）`}
        </div>
      )}
      {loc === 'cemetery' && (
        <ActionBtn
          onClick={sweepGrave}
          label="扫墓"
          cost={`${CEMETERY_SWEEP_MINUTES} 分钟 · 体力 -${CEMETERY_SWEEP_STAMINA} · 心情 +${CEMETERY_SWEEP_MOOD}`}
        />
      )}
      {loc === 'forest' && (
        <>
          <ActionBtn
            onClick={forestExplore}
            label="探索"
            cost={`${FOREST_EXPLORE_MINUTES} 分钟 · 体力 -${FOREST_EXPLORE_STAMINA}`}
          />
          <ActionBtn
            onClick={forestDeeper}
            label="往深处走"
            cost={`${FOREST_MOVE_MINUTES} 分钟`}
          />
          {data.forest.depth > 0 && (
            <ActionBtn
              onClick={forestBack}
              label="往外围走"
              cost={`${FOREST_MOVE_MINUTES} 分钟`}
            />
          )}
          {data.forest.depth === 2 && data.forest.campFound && (
            <>
              <div className="hint">{FOREST_CAMP_HINT}</div>
              <ActionBtn
                onClick={forestCampRest}
                label="在营地休息"
                cost={`${FOREST_CAMP_REST_MINUTES} 分钟 · 体力 +${FOREST_CAMP_REST_STAMINA}`}
              />
              {data.forest.campLooted ? (
                <ActionBtn
                  onClick={forestCampSearch}
                  label="再搜一遍"
                  cost={`${FOREST_CAMP_SEARCH_MINUTES} 分钟`}
                />
              ) : (
                <ActionBtn
                  onClick={forestCampLoot}
                  label="翻找营地"
                  cost={`${FOREST_CAMP_LOOT_MINUTES} 分钟`}
                />
              )}
            </>
          )}
        </>
      )}
      {loc === 'forestDeep' && (
        <>
          <ActionBtn
            onClick={forestExplore}
            label="探索"
            cost={`${FOREST_DEEP_EXPLORE_MINUTES} 分钟 · 体力 -${FOREST_DEEP_EXPLORE_STAMINA}`}
          />
          <ActionBtn onClick={gatherHerbs} label="采药" cost="30 分钟 · 体力 -3 · 种植 +1" />
          <ActionBtn
            onClick={forestBack}
            label="往外围走"
            cost={`${FOREST_MOVE_MINUTES} 分钟`}
          />
          {data.commissions.accepted.map((entry) => {
            const def = commissionById(entry.id)
            if (!def || def.objective.kind !== 'hunt') return null
            const name = ENEMIES[def.objective.enemyId]?.name ?? '目标'
            if (entry.lastHuntDay === data.day) {
              return (
                <div className="hint" key={entry.id}>
                  今天已经追过{name}了，明天再来。
                </div>
              )
            }
            return (
              <ActionBtn
                key={entry.id}
                onClick={() => trackElite(def.id)}
                label={`追踪${name}`}
                cost="30 分钟 · 体力 -3"
              />
            )
          })}
        </>
      )}
      {loc === 'herbGarden' && !segment && (
        <>
          <ActionBtn
            onClick={careHerbs}
            label="照料药草"
            cost="30 分钟 · 体力 -2 · 种植 +1 · 心情 +1"
          />
          {canWaitToClass && (
            <ActionBtn
              onClick={() => wait(waitToClass!)}
              label="等到上课"
              cost={`${waitToClass} 分钟 · ${formatTime(nextClass!)}`}
            />
          )}
        </>
      )}
      {loc === 'brewery' && !segment && (
        <>
          <ActionBtn onClick={() => setModal('brew')} label="炼药" cost="30 分钟 · 体力 -2 · 精神 -1" />
          {canWaitToClass && (
            <ActionBtn
              onClick={() => wait(waitToClass!)}
              label="等到上课"
              cost={`${waitToClass} 分钟 · ${formatTime(nextClass!)}`}
            />
          )}
        </>
      )}
      {data.stamina < REST_THRESHOLD && (
        <ActionBtn onClick={rest} label="原地休息" cost="30 分钟" />
      )}
      <ActionBtn onClick={() => setModal('wait')} label="等待" cost="5 分钟起" />
      <PeopleHere onPick={onPickNpc} />
    </div>
  )
}

function PeopleHere({ onPick }: { onPick: (id: string) => void }) {
  const data = useGame((s) => s.data)
  const people = npcsAt(data.location, data.day, data.minutes)
  if (people.length === 0) return null
  return (
    <>
      <div className="section-title">人物</div>
      <div className="people-list">
        {people.map((npc) => (
          <button key={npc.id} className="person-btn" onClick={() => onPick(npc.id)}>
            <span className="person-name">{npc.name}</span>
            <span className="person-title">{npc.title}</span>
          </button>
        ))}
      </div>
    </>
  )
}

function NpcView({ npcId, onLeave }: { npcId: string; onLeave: () => void }) {
  const data = useGame((s) => s.data)
  const message = useGame((s) => s.message)
  const chat = useGame((s) => s.chatWithNpc)
  const npc = npcById(npcId)
  if (!npc) return null
  const isFamiliarity = npc.relationship === 'familiarity'
  const value = isFamiliarity ? data.familiarity[npc.id] ?? 0 : data.affinity[npc.id] ?? 0
  const tier = socialTier(value)
  const today = data.social.day === data.day ? data.social.counts[npc.id] ?? 0 : 0

  return (
    <div className="npc-view">
      <div className="npc-head">
        <span className="npc-name">{npc.name}</span>
        <span className="npc-title">{npc.title}</span>
      </div>
      <div className="npc-meta">
        {!isFamiliarity && (
          <>
            <span className="npc-aff">好感 {value}</span>
            <span className="npc-hearts">{heartsText(value)}</span>
          </>
        )}
        <span className="npc-today">今日{today >= 1 ? '已聊' : '未聊'}</span>
      </div>
      {!isFamiliarity && <div className="npc-impression">{npc.impression[tier]}</div>}
      <div className="narration">{npc.status}</div>
      {message && <div className="message">{message}</div>}
      <div className="actions">
        <div className="section-title">行动</div>
        <ActionBtn
          onClick={() => {
            if (!chat(npc.id)) onLeave()
          }}
          label="闲聊"
          cost="15 分钟"
        />
        <button className="action-btn" onClick={onLeave}>
          <span className="action-label">离开</span>
          <span className="action-cost">返回{getLocation(data.location).name}</span>
        </button>
      </div>
      {today >= 1 && (
        <div className="hint">
          {isFamiliarity ? '今天已经聊过了。再聊只是闲聊。' : '今天已经聊过了。再聊不会增加好感。'}
        </div>
      )}
    </div>
  )
}

function ActionBtn({ label, cost, onClick }: { label: string; cost: string; onClick: () => void }) {
  return (
    <button className="action-btn" onClick={onClick}>
      <span className="action-label">{label}</span>
      <span className="action-cost">{cost}</span>
    </button>
  )
}

function CityMap({ location }: { location: string }) {
  if (!isCityArea(location)) return null
  const near = new Set(areaNeighbors(location))
  const node = (id: string, cls = '') => {
    const loc = getLocation(id)
    const state = id === location ? 'current' : near.has(id) ? 'near' : 'far'
    return <span className={`map-node ${state} ${cls}`.trim()}>{loc.name}</span>
  }
  return (
    <div className="city-map" aria-label="银月城街区">
      {node('churchStreet', 'map-church')}
      <span className="map-line-h map-line-h-top" />
      {node('craftDistrict', 'map-craft')}
      <span className="map-line-v map-line-v-church" />
      <span className="map-line-v map-line-v-craft" />
      {node('orphanStreet', 'map-orphan')}
      <span className="map-line-h map-line-h-left" />
      {node('town', 'map-town')}
      <span className="map-line-h map-line-h-right" />
      {node('academyStreet', 'map-academy')}
      <span className="map-line-v map-line-v-town" />
      {node('commercial', 'map-commercial')}
      <span className="map-line-v map-line-v-gate" />
      {node('gate', 'map-gate')}
    </div>
  )
}

function MoveList({ restrictedTarget }: { restrictedTarget?: string | null }) {
  const data = useGame((s) => s.data)
  const moveTo = useGame((s) => s.moveTo)
  const storyTravel = useGame((s) => s.storyTravel)
  const loc = getLocation(data.location)

  if (restrictedTarget) {
    const target = getLocation(restrictedTarget)
    const step = exitsOf(data.location).find((e) => e.to === restrictedTarget)
    return (
      <div className="move-list">
        <div className="district">
          <div className="district-name">下一步</div>
          <button className="loc-btn" onClick={storyTravel}>
            <span>{target.name}</span>
            <span className="loc-cost">{step?.minutes ?? 5} 分</span>
          </button>
        </div>
      </div>
    )
  }

  const year = currentYear(data.day)
  const exits = exitsOf(data.location)
    .filter((e) => !e.hidden && e.to !== data.location && isLocationOpen(e.to, year))
    .map((e) => ({ loc: getLocation(e.to), minutes: e.minutes }))

  const children = exits.filter((e) => e.loc.parent === loc.id)
  const back = exits.filter((e) => loc.parent !== undefined && e.loc.id === loc.parent)
  const adjacent = exits.filter((e) => loc.kind === 'area' && e.loc.kind === 'area')
  const shown = new Set([...children, ...back, ...adjacent].map((e) => e.loc.id))
  const others = exits.filter((e) => !shown.has(e.loc.id))
  const leave = [...back, ...others]

  const item = (target: Location, minutes: number) => (
    <button key={target.id} className="loc-btn" onClick={() => moveTo(target.id)}>
      <span>{target.name}</span>
      <span className="loc-cost">{minutes} 分</span>
    </button>
  )

  return (
    <div className="move-list">
      {children.length > 0 && (
        <div className="district">
          <div className="district-name">可访问地点</div>
          {children.map((e) => item(e.loc, e.minutes))}
        </div>
      )}
      {adjacent.length > 0 && (
        <div className="district">
          <div className="district-name">其他区域</div>
          {adjacent.map((e) => item(e.loc, e.minutes))}
        </div>
      )}
      {leave.length > 0 && (
        <div className="district">
          <div className="district-name">离开</div>
          {leave.map((e) => item(e.loc, e.minutes))}
        </div>
      )}
    </div>
  )
}

function ModalShell({
  title,
  children,
  onClose,
  wide,
}: {
  title: string
  children: React.ReactNode
  onClose: () => void
  wide?: boolean
}) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className={`panel modal ${wide ? 'wide' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <span>{title}</span>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

function defaultWakeTime(now: number): string {
  const target = Math.ceil((now + 480) / 5) * 5
  const m = ((target % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

function SleepModal() {
  const data = useGame((s) => s.data)
  const sleep = useGame((s) => s.sleep)
  const sleepUntil = useGame((s) => s.sleepUntil)
  const close = useGame((s) => s.setModal)
  const [wake, setWake] = useState(() => defaultWakeTime(data.minutes))
  const firstDay = data.day === 0
  const match = /^(\d{2}):(\d{2})$/.exec(wake)
  const target = match ? Number(match[1]) * 60 + Number(match[2]) : null
  let duration: number | null = null
  if (target !== null) {
    duration = target - data.minutes
    if (duration <= 0) duration += 1440
  }
  const timeError =
    duration === null
      ? '请选择时间。'
      : duration < SLEEP_MIN_MINUTES
        ? '至少睡 1 小时。'
        : duration > SLEEP_MAX_MINUTES
          ? '最多只能睡 12 小时。'
          : null

  return (
    <ModalShell title="睡觉" onClose={() => close(null)}>
      <p className="muted">
        可以在孤儿院寝室或支援队驻地睡觉。睡 7 小时以上会额外恢复心情；少于{' '}
        {SLEEP_MIN_RECOVERY_MINUTES / 60} 小时只会跳过时间。
      </p>
      <div className="btn-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => (
          <button
            key={h}
            className="choice-btn"
            disabled={firstDay && h !== 8}
            onClick={() => sleep(h)}
          >
            {h} 小时
          </button>
        ))}
      </div>
      {firstDay ? (
        <p className="hint">第一天只能睡 8 小时。</p>
      ) : (
        <>
          <div className="sleep-time-row">
            <span className="sleep-time-label">睡到</span>
            <input
              className="sleep-time-input"
              type="time"
              step={300}
              value={wake}
              onChange={(e) => setWake(e.target.value)}
            />
            <button
              className="choice-btn sleep-time-btn"
              disabled={!!timeError}
              onClick={() => {
                if (target !== null && !timeError) sleepUntil(target)
              }}
            >
              睡觉
            </button>
          </div>
          {timeError && <p className="hint">{timeError}</p>}
        </>
      )}
    </ModalShell>
  )
}

function StudyModal() {
  const study = useGame((s) => s.study)
  const close = useGame((s) => s.setModal)
  return (
    <ModalShell title="自习" onClose={() => close(null)}>
      <p className="muted">选择一项内容，花 0.5 小时。</p>
      <div className="btn-grid">
        <button className="choice-btn" onClick={() => study('knowledge')}>学识</button>
        <button className="choice-btn" onClick={() => study('nature')}>自然系</button>
      </div>
    </ModalShell>
  )
}

function PracticeModal() {
  const practice = useGame((s) => s.practice)
  const location = useGame((s) => s.data.location)
  const close = useGame((s) => s.setModal)
  return (
    <ModalShell title="练习" onClose={() => close(null)}>
      <p className="muted">
        {location === 'backyard'
          ? '后院只能自行练习，不计入武艺课程掌握度。'
          : '选择一项，花 0.5 小时，体力 -4。'}
      </p>
      <div className="btn-grid">
        <button className="choice-btn" onClick={() => practice('brawl')}>格斗</button>
        <button className="choice-btn" onClick={() => practice('sword')}>剑术</button>
      </div>
    </ModalShell>
  )
}

function BattleSelectModal() {
  const startBattle = useGame((s) => s.startBattle)
  const close = useGame((s) => s.setModal)
  return (
    <ModalShell title="演武场切磋" onClose={() => close(null)}>
      <p className="muted">切磋不会造成真正的伤害。生命归零只是判负。</p>
      <div className="battle-select-list">
        <button className="battle-select-row" onClick={() => startBattle('dummy')}>
          <span className="battle-select-name">木桩</span>
          <span className="battle-select-desc">不会还手。用来熟悉行动条和攻击方式。</span>
        </button>
        <button className="battle-select-row" onClick={() => startBattle('practice_dummy')}>
          <span className="battle-select-name">练习人偶</span>
          <span className="battle-select-desc">会还手。用来测试生命、魔力和火球术。</span>
        </button>
      </div>
    </ModalShell>
  )
}

function WaitModal() {
  const wait = useGame((s) => s.wait)
  const close = useGame((s) => s.setModal)
  return (
    <ModalShell title="等待" onClose={() => close(null)}>
      <p className="muted">推进时间，不会恢复或消耗体力、精神、心情、魔力。</p>
      <div className="btn-grid">
        {[5, 15, 30, 60].map((m) => (
          <button key={m} className="choice-btn" onClick={() => wait(m)}>
            {m === 60 ? '1 小时' : `${m} 分钟`}
          </button>
        ))}
      </div>
    </ModalShell>
  )
}

type PendingSaveAction = {
  action: 'overwrite' | 'load' | 'delete'
  slot: number | 'auto'
} | null

function SaveSlots({ mode, onTransfer }: { mode: 'title' | 'game'; onTransfer?: (kind: 'export' | 'import') => void }) {
  const battle = useGame((s) => s.battle)
  const saveSlot = useGame((s) => s.saveSlot)
  const loadSlot = useGame((s) => s.loadSlot)
  const removeSlot = useGame((s) => s.removeSlot)
  const setModal = useGame((s) => s.setModal)
  const savesRev = useGame((s) => s.savesRev)
  const saves = useMemo(() => listSaves(), [savesRev])
  const [pending, setPending] = useState<PendingSaveAction>(null)
  const isTitle = mode === 'title'

  const openTransfer = (kind: 'export' | 'import') => {
    if (onTransfer) onTransfer(kind)
    else setModal(kind)
  }

  const lastExport = getLastExport()
  const daysSinceExport =
    lastExport === null ? null : Math.floor((Date.now() - lastExport) / 86400000)
  const exportStale = lastExport === null || (daysSinceExport ?? 0) >= 7

  const slotLabel = (slot: number | 'auto') => (slot === 'auto' ? '自动存档' : `槽位 ${slot}`)

  const confirmPending = () => {
    if (!pending) return
    if (pending.action === 'overwrite' && typeof pending.slot === 'number') {
      saveSlot(pending.slot)
    } else if (pending.action === 'load') {
      loadSlot(pending.slot)
    } else if (pending.action === 'delete') {
      removeSlot(pending.slot)
    }
    setPending(null)
  }

  const confirmBlock = (slot: number | 'auto', oldSave: { name: string; ts: number } | null | undefined) => {
    if (!pending || pending.slot !== slot) return null
    const label = slotLabel(slot)
    let text = ''
    let confirmLabel = '确认'
    let danger = false
    if (pending.action === 'overwrite') {
      text = oldSave
        ? `${label} 已有存档：${oldSave.name} · ${formatSaveTime(oldSave.ts)}。覆盖后无法恢复。`
        : `${label} 已有存档，覆盖后无法恢复。`
      confirmLabel = '确认覆盖'
    } else if (pending.action === 'load') {
      text = `读取${label}？当前未保存的进度会丢失。`
      confirmLabel = '读取'
    } else {
      text = `删除${label}？删除后无法恢复。`
      confirmLabel = '确认删除'
      danger = true
    }
    return (
      <div className={`save-confirm ${danger ? 'danger' : ''}`}>
        <div className="save-confirm-text">{text}</div>
        <div className="save-confirm-actions">
          <button className={`mini-btn ${danger ? 'danger' : ''}`} onClick={confirmPending}>
            {confirmLabel}
          </button>
          <button className="mini-btn" onClick={() => setPending(null)}>
            取消
          </button>
        </div>
      </div>
    )
  }

  const doSave = (slot: number, existing: boolean) => {
    if (isTitle) return
    if (existing) setPending({ action: 'overwrite', slot })
    else saveSlot(slot)
  }

  const doLoad = (slot: number | 'auto') => {
    if (isTitle) loadSlot(slot)
    else setPending({ action: 'load', slot })
  }

  return (
    <>
      {battle && !isTitle && (
        <p className="hint">战斗中保存会记录开战时的状态；读档会从战斗开始重来。</p>
      )}
      <div className="save-export-status">
        <span>
          {lastExport === null ? '尚未导出过存档。' : `上次导出：${formatSaveTime(lastExport)}`}
        </span>
        {exportStale && (
          <button className="mini-btn" onClick={() => openTransfer('export')}>
            去导出
          </button>
        )}
      </div>
      {exportStale && (
        <p className="hint save-export-warn">
          {lastExport === null
            ? '建议导出一次。浏览器数据被清除时，存档无法恢复。'
            : `已经 ${daysSinceExport} 天没有导出存档了。`}
        </p>
      )}
      <div className="save-list">
        {Array.from({ length: SLOT_COUNT }, (_, i) => i + 1).map((slot) => {
          const s = saves[slot - 1]
          return (
            <div className="save-entry" key={slot}>
              <div className="save-row">
                <span className="save-slot">槽位 {slot}</span>
                <span className="save-info">
                  {s ? `${s.name} · ${formatSaveTime(s.ts)}${s.battle ? ' · 战斗开始' : ''}` : '空'}
                </span>
                <button
                  className="mini-btn"
                  onClick={() => doSave(slot, !!s)}
                  disabled={isTitle}
                >
                  保存
                </button>
                <button
                  className="mini-btn"
                  onClick={() => doLoad(slot)}
                  disabled={!s}
                >
                  读取
                </button>
                <button
                  className="mini-btn danger"
                  onClick={() => setPending({ action: 'delete', slot })}
                  disabled={!s}
                >
                  删
                </button>
              </div>
              {confirmBlock(slot, s)}
            </div>
          )
        })}
        <div className="save-entry">
          <div className="save-row auto">
            <span className="save-slot">自动</span>
            <span className="save-info">
              {saves[SLOT_COUNT] ? formatSaveTime(saves[SLOT_COUNT]!.ts) : '空'}
            </span>
            <button
              className="mini-btn"
              onClick={() => doLoad('auto')}
              disabled={!saves[SLOT_COUNT]}
            >
              读取
            </button>
            <button
              className="mini-btn danger"
              onClick={() => setPending({ action: 'delete', slot: 'auto' })}
              disabled={!saves[SLOT_COUNT]}
            >
              删
            </button>
          </div>
          {confirmBlock('auto', saves[SLOT_COUNT])}
        </div>
        <div className="save-io-row">
          <button className="mini-btn" onClick={() => openTransfer('export')}>
            导出
          </button>
          <button className="mini-btn" onClick={() => openTransfer('import')}>
            导入
          </button>
        </div>
      </div>
    </>
  )
}

function PlazaNoticesModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const notices = plazaNotices(data.day, data.flags)
  return (
    <ModalShell title="广场告示" onClose={() => setModal(null)}>
      <div className="notice-list">
        {notices.map((n) => (
          <div className="notice-item" key={n.id}>
            <div className="notice-title">{n.title}</div>
            <div className="notice-body">{n.text}</div>
          </div>
        ))}
      </div>
    </ModalShell>
  )
}

function BookshelfModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const takeBook = useGame((s) => s.takeBook)
  const storeBook = useGame((s) => s.storeBook)
  const shelf = Array.from({ length: BOOKSHELF_SIZE }, (_, i) => data.bookshelf[i] ?? null)
  const bagBooks = Object.entries(data.inventory).filter(
    ([id, qty]) => qty > 0 && !!BOOKS[id],
  )
  const progressOf = (id: string) => data.books[id]?.progress ?? 0

  return (
    <ModalShell title="书柜" wide onClose={() => setModal(null)}>
      <div className="book-section">
        <div className="inv-section-title">书柜（{data.bookshelf.length} / {BOOKSHELF_SIZE}）</div>
        <div className="book-grid">
          {shelf.map((id, i) =>
            id ? (
              <button
                key={id}
                className="book-slot filled"
                title={`取出《${BOOKS[id]?.name ?? id}》`}
                onClick={() => takeBook(id)}
              >
                <ItemIcon id={id} size={30} />
                <span className="book-slot-name">{BOOKS[id]?.name ?? id}</span>
                <span className="book-slot-progress">{progressOf(id)}%</span>
              </button>
            ) : (
              <div className="book-slot empty" key={`empty-${i}`} />
            ),
          )}
        </div>
        <div className="hint">点击书柜里的书可以取出到背包。</div>
      </div>

      <div className="book-section">
        <div className="inv-section-title">背包里的书</div>
        {bagBooks.length === 0 ? (
          <div className="hint">背包里没有书。</div>
        ) : (
          <div className="book-bag-list">
            {bagBooks.map(([id]) => (
              <button
                key={id}
                className="book-row-btn"
                disabled={data.bookshelf.length >= BOOKSHELF_SIZE}
                onClick={() => storeBook(id)}
              >
                <ItemIcon id={id} size={26} />
                <span>{BOOKS[id].name}</span>
                <span className="book-slot-progress">{progressOf(id)}%</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </ModalShell>
  )
}

function ReadingModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const readBook = useGame((s) => s.readBook)
  const books = Object.entries(data.inventory).filter(
    ([id, qty]) => qty > 0 && !!BOOKS[id],
  )
  const groups = BOOK_CATEGORY_ORDER.map((category) => ({
    category,
    label: BOOK_CATEGORY_LABEL[category],
    books: books.filter(([id]) => BOOKS[id].category === category),
  })).filter((group) => group.books.length > 0)

  return (
    <ModalShell title="阅读" onClose={() => setModal(null)}>
      {books.length === 0 ? (
        <p className="hint">
          {data.location === 'dorm'
            ? '背包里没有书。可以从书柜取一本。'
            : '你身上没有书。先回寝室书柜取一本。'}
        </p>
      ) : (
        <div className="reading-list">
          {groups.map((group) => (
            <div className="reading-group" key={group.category}>
              <div className="reading-category">{group.label}</div>
              {group.books.map(([id]) => {
                const book = BOOKS[id]
                const state = data.books[id]
                const progress = state?.progress ?? 0
                const completed = !!state?.completed && !book.repeatable
                const bonusClaimed = !!state?.bonusClaimed
                const locked =
                  (!!book.requiresFlag && !data.flags[book.requiresFlag]) ||
                  (!!book.requiresSkill &&
                    data.skills[book.requiresSkill.key].tier < book.requiresSkill.tier)
                const completionLabel = book.repeatable
                  ? book.repeatCompletion
                    ? `每轮完成 ${book.reward.text ?? '获得收益'}`
                    : `首次完成 ${book.reward.text ?? '获得收益'}${bonusClaimed ? '（已领取）' : ''}`
                  : `读完 ${book.reward.text ?? '获得收益'}`
                return (
                  <div className="reading-item" key={id}>
                    <div className="reading-head">
                      <span className="reading-name">{book.name}</span>
                      <span className="reading-progress">
                        {locked ? '看不懂' : completed ? '已读完' : `${progress}%`}
                      </span>
                    </div>
                    <div className="reading-desc">{book.desc}</div>
                    <div className="reading-bar">
                      <div style={{ width: `${locked ? 0 : completed ? 100 : progress}%` }} />
                    </div>
                    <div className="reading-meta">
                      <span>30 分钟</span>
                      <span>
                        {book.spiritCost
                          ? `精神 -${book.spiritCost}${data.spirit <= book.spiritCost ? ' · 会昏倒' : ''}`
                          : '不耗精神'}
                      </span>
                      <span>{book.repeatable ? '可重复阅读' : '一次性'}</span>
                    </div>
                    <div className="reading-rewards">
                      {book.perRead?.text && <span>每次 {book.perRead.text}</span>}
                      <span>{completionLabel}</span>
                    </div>
                    {locked && (
                      <div className="hint">
                        需要{book.requirementText ?? '更高的学识'}才能读懂。
                      </div>
                    )}
                    {completed && <div className="hint">已读完，重读没有收益。</div>}
                    <button
                      className="primary-btn"
                      disabled={locked || completed}
                      onClick={() => readBook(id)}
                    >
                      {locked ? '看不懂' : completed ? '重读 30 分钟' : '阅读 30 分钟'}
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )}
      <p className="hint">阅读会推进这本书的进度，达到 100% 时获得收益。</p>
    </ModalShell>
  )
}

function SavesModal() {
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="存档" onClose={() => setModal(null)}>
      <SaveSlots mode="game" />
    </ModalShell>
  )
}

function ExportModal() {
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="导出存档" onClose={() => setModal('save')}>
      <ExportPanel mode="game" />
    </ModalShell>
  )
}

function ImportModal() {
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="导入存档" onClose={() => setModal('save')}>
      <ImportPanel mode="game" />
    </ModalShell>
  )
}

function ExportPanel({ mode }: { mode: 'title' | 'game' }) {
  const player = useGame((s) => s.player)
  const data = useGame((s) => s.data)
  const battle = useGame((s) => s.battle)
  const battleStart = useGame((s) => s.battleStart)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const textRef = useRef<HTMLTextAreaElement>(null)
  const android = isAndroidRuntime()
  const canCurrent = mode === 'game'
  const exportData = battleStart ? battleStart.data : data
  const exportBattle =
    battle && battleStart
      ? { state: battleStart.battle, bonusCopper: battleStart.bonusCopper }
      : undefined

  const saveFile = (bundle: SaveBundle, name: string) => {
    const filename = `arcanum-${name}-${stampForFile()}.json`
    if (downloadText(filename, JSON.stringify(bundle, null, 2))) {
      markExported()
      setStatus(`已导出文件：${filename}`)
      setError('')
    } else {
      setError('文件导出失败，请改用文本导出。')
    }
  }

  const makeCurrentText = () => {
    setText(encodeBundle(buildCurrentBundle(player, exportData, exportBattle)))
    markExported()
    setStatus(
      battle
        ? '已生成战斗开始时状态的存档文本。'
        : '已生成当前进度的存档文本。',
    )
    setError('')
  }

  const makeAllText = () => {
    setText(encodeBundle(buildAllBundle()))
    markExported()
    setStatus('已生成全部手动槽位的存档文本。')
    setError('')
  }

  const copyText = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      markExported()
      setStatus('已复制到剪贴板。')
      setError('')
      return
    } catch {
      // 退回手动选中复制
    }
    const node = textRef.current
    if (node) {
      node.focus()
      node.select()
      try {
        if (document.execCommand('copy')) {
          markExported()
          setStatus('已复制到剪贴板。')
          setError('')
          return
        }
      } catch {
        // ignore
      }
    }
    setError('复制失败，请手动选中文本复制。')
  }

  const actionRow = (onFile: () => void, onText: () => void) => (
    <div className="io-actions">
      {!android && (
        <button className="mini-btn" onClick={onFile}>
          导出文件
        </button>
      )}
      <button className="mini-btn" onClick={onText}>
        生成文本
      </button>
      {android && (
        <button className="mini-btn" onClick={onFile}>
          导出文件
        </button>
      )}
    </div>
  )

  return (
    <>
      <div className="io-section">
        <div className="io-title">当前进度</div>
        {canCurrent ? (
          actionRow(
            () => saveFile(buildCurrentBundle(player, exportData, exportBattle), 'current'),
            makeCurrentText,
          )
        ) : (
          <div className="hint">
            {mode === 'title' ? '标题界面没有进行中的进度。' : '战斗中无法导出当前进度。'}
          </div>
        )}
      </div>

      <div className="io-section">
        <div className="io-title">全部手动槽位</div>
        {actionRow(() => saveFile(buildAllBundle(), 'slots'), makeAllText)}
      </div>

      <p className="hint">自动存档不参与导出，只会导出当前进度与 10 个手动槽位。</p>
      {android && <p className="hint">安卓上文件导出可能不可用，建议使用文本。</p>}

      {text && (
        <div className="io-section">
          <div className="io-title">存档文本</div>
          <textarea className="io-text" readOnly value={text} ref={textRef} />
          <div className="io-actions">
            <button className="mini-btn" onClick={copyText}>
              复制文本
            </button>
            <button
              className="mini-btn"
              onClick={() => {
                setText('')
                setStatus('')
              }}
            >
              清空
            </button>
          </div>
        </div>
      )}

      {status && <p className="hint">{status}</p>}
      {error && <p className="hint error-text">{error}</p>}
    </>
  )
}

type PendingImport =
  | { kind: 'current'; slot: number; bundle: SaveBundle; upgraded: boolean }
  | { kind: 'all'; bundle: SaveBundle; written: number[]; removed: number[]; upgraded: boolean }
  | null

function ImportPanel({ mode }: { mode: 'title' | 'game' }) {
  const refreshSaves = useGame((s) => s.refreshSaves)
  const [slot, setSlot] = useState(1)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState<PendingImport>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const android = isAndroidRuntime()

  const readFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setText(String(reader.result ?? ''))
      setStatus(`已载入文件：${file.name}`)
      setError('')
      setPending(null)
    }
    reader.readAsText(file)
  }

  const applyCurrent = (bundle: SaveBundle, target: number, upgraded: boolean) => {
    if (!importCurrentToSlot(bundle, target)) {
      setError('写入失败，请检查浏览器存储空间。')
      return
    }
    refreshSaves()
    setText('')
    setPending(null)
    setStatus(
      `已导入当前进度到槽位 ${target}。${upgraded ? ' 旧版本存档已自动补全字段。' : ''}`,
    )
    setError('')
  }

  const startCurrent = () => {
    const parsed = parseBundleText(text)
    if (!parsed.ok) {
      setError(parsed.reason)
      return
    }
    if (parsed.bundle.kind !== 'current') {
      setError('这是全部槽位的备份，请用「导入全部手动槽位」。')
      return
    }
    if (loadGame(slot)) {
      setPending({
        kind: 'current',
        slot,
        bundle: parsed.bundle,
        upgraded: parsed.upgraded,
      })
      setError('')
      return
    }
    applyCurrent(parsed.bundle, slot, parsed.upgraded)
  }

  const applyAll = (bundle: SaveBundle, upgraded: boolean) => {
    const plan = importAllSlots(bundle)
    refreshSaves()
    setText('')
    setPending(null)
    setStatus(
      `已导入 ${plan.written.length} 个槽位${
        plan.removed.length ? `，并删除 ${plan.removed.length} 个本机多余槽位` : ''
      }。${upgraded ? ' 旧版本存档已自动补全字段。' : ''}`,
    )
    setError('')
  }

  const startAll = () => {
    const parsed = parseBundleText(text)
    if (!parsed.ok) {
      setError(parsed.reason)
      return
    }
    if (parsed.bundle.kind !== 'all') {
      setError('这是单个进度的存档，请先选择槽位再导入。')
      return
    }
    const plan = planAllImport(parsed.bundle)
    setPending({
      kind: 'all',
      bundle: parsed.bundle,
      ...plan,
      upgraded: parsed.upgraded,
    })
    setError('')
  }

  const fileBlock = (
    <div className="io-actions">
      <input
        ref={fileRef}
        type="file"
        accept=".json,.txt,application/json,text/plain"
        onChange={readFile}
        style={{ display: 'none' }}
      />
      <button className="mini-btn" onClick={() => fileRef.current?.click()}>
        选择文件
      </button>
    </div>
  )

  const textBlock = (
    <textarea
      className="io-text"
      value={text}
      placeholder="粘贴存档文本（ARCANUM1: 开头）或完整的 JSON"
      onChange={(e) => {
        setText(e.target.value)
        setPending(null)
        setError('')
      }}
    />
  )

  return (
    <>
      <div className="io-section">
        <div className="io-title">导入到槽位</div>
        <select
          className="io-select"
          value={slot}
          onChange={(e) => {
            setSlot(Number(e.target.value))
            setPending(null)
          }}
        >
          {Array.from({ length: SLOT_COUNT }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              槽位 {n}
            </option>
          ))}
        </select>
      </div>

      <div className="io-section">
        <div className="io-title">存档来源</div>
        {android ? (
          <>
            {textBlock}
            {fileBlock}
          </>
        ) : (
          <>
            {fileBlock}
            {textBlock}
          </>
        )}
      </div>

      <div className="io-actions">
        <button className="primary-btn" onClick={startCurrent}>
          导入当前进度到槽位 {slot}
        </button>
        <button className="mini-btn" onClick={startAll}>
          导入全部手动槽位
        </button>
      </div>

      {pending?.kind === 'current' && (
        <div className="save-confirm danger">
          <div className="save-confirm-text">
            槽位 {pending.slot} 已有存档，导入后会覆盖，无法恢复。
            {pending.upgraded ? ' 这是旧版本存档，导入后会自动补全字段。' : ''}
          </div>
          <div className="save-confirm-actions">
            <button
              className="mini-btn danger"
              onClick={() => applyCurrent(pending.bundle, pending.slot, pending.upgraded)}
            >
              确认导入
            </button>
            <button className="mini-btn" onClick={() => setPending(null)}>
              取消
            </button>
          </div>
        </div>
      )}

      {pending?.kind === 'all' && (
        <div className="save-confirm danger">
          <div className="save-confirm-text">
            将导入 {pending.written.length} 个槽位
            {pending.written.length ? `（槽位 ${pending.written.join('、')}）` : ''}
            {pending.removed.length
              ? `，并删除本机 ${pending.removed.length} 个不在备份中的槽位（槽位 ${pending.removed.join('、')}）。`
              : '，本机其余槽位保留。'}
            {pending.upgraded ? ' 这是旧版本存档，导入后会自动补全字段。' : ''}
          </div>
          <div className="save-confirm-actions">
            <button className="mini-btn danger" onClick={() => applyAll(pending.bundle, pending.upgraded)}>
              确认导入
            </button>
            <button className="mini-btn" onClick={() => setPending(null)}>
              取消
            </button>
          </div>
        </div>
      )}

      <p className="hint">自动存档不会被导入或覆盖。导入只影响 1–10 手动槽位。</p>
      {mode === 'title' && <p className="hint">导入完成后，在列表里手动读取即可。</p>}
      {android && <p className="hint">安卓上文件导入可能不可用，建议使用文本。</p>}
      {status && <p className="hint">{status}</p>}
      {error && <p className="hint error-text">{error}</p>}
    </>
  )
}

function LogModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="日志" onClose={() => setModal(null)}>
      <div className="log-list">
        {[...data.log].reverse().map((l, i) => (
          <div className="log-line" key={i}>{l}</div>
        ))}
      </div>
    </ModalShell>
  )
}

function StatsModal() {
  const data = useGame((s) => s.data)
  const battle = useGame((s) => s.battle)
  const setModal = useGame((s) => s.setModal)
  const openSkillTree = useGame((s) => s.openSkillTree)
  const year = currentYear(data.day)
  const courses = coursesForYear(year)
  const nextThreshold = nextExamThreshold(data.day, data.minutes)

  const attributeDesc = (key: 'physique' | 'knowledge' | 'will', tier: number): string => {
    const tables = {
      physique: [
        '你身体单薄。',
        '你身体还算结实。',
        '你比同龄人强壮。',
        '你身体结实而耐久。',
        '你的身体远超常人。',
        '你的身体已经不像凡人。',
      ],
      knowledge: [
        '你还没读过多少书。',
        '你开始能读懂一些书。',
        '你读过不少书。',
        '你的知识已经相当扎实。',
        '你几乎什么都读过。',
        '你的学识深不见底。',
      ],
      will: [
        '你容易动摇。',
        '你尚能坚持。',
        '你比多数人坚定。',
        '你很难被撼动。',
        '你的意志像铁一样。',
        '你几乎不会动摇。',
      ],
    }
    return tables[key][Math.min(5, Math.max(0, tier))]
  }

  const statLine = (desc: string, bonus?: string) => (
    <div className="stat-line">
      <span className="stat-desc">{desc}</span>
      {bonus && <span className="stat-bonus">{bonus}</span>}
    </div>
  )

  const attributeCard = (key: 'physique' | 'knowledge' | 'will') => {
    const skill = data.skills[key]
    const pct = skill.tier >= 5 ? 100 : skillPercent(skill.tier, skill.exp)
    const bonus =
      key === 'physique'
        ? `当前：生命 +${skill.tier * 10} · 体力 +${skill.tier * 5}`
        : key === 'will'
          ? `当前：精神 +${skill.tier * 5}`
          : undefined
    return (
      <div className="stat-card" key={key}>
        <div className="stat-card-head">
          <span className="stat-name">{SKILL_LABEL[key]}</span>
          <span className="stat-tier">{tierName(key, skill.tier)}</span>
          <span className="stat-pct">{formatPercent(skill.tier, skill.exp)}</span>
        </div>
        {statLine(attributeDesc(key, skill.tier), bonus)}
        <div className="stat-bar">
          <div className="stat-fill" style={{ width: `${Math.min(100, pct)}%` }} />
        </div>
      </div>
    )
  }

  const skillDesc: Partial<Record<SkillKey, string>> = {
    brawl: '徒手或持杖攻击伤害 +2 / 级。',
    sword: '影响剑术树的基础动作与进阶节点。',
    nature: '影响自然系法术。',
    divine: '影响神圣系法术。',
    alchemy: '炼药成功率 +15% / 级，精制率 +10% / 级。',
    cultivation: '野外采药成功率 +3% / 级。',
  }

  const skillBonus: Partial<Record<SkillKey, string>> = {
    brawl: `当前：+${data.skills.brawl.tier * 2}`,
    sword: `剑击 +${swordSlashBonus(data)} · 破防 ${swordPierce(data)}`,
    alchemy: `当前：+${data.skills.alchemy.tier * 15}% · +${data.skills.alchemy.tier * 10}%`,
    cultivation: `当前：+${data.skills.cultivation.tier * 3}%`,
  }

  const skillTreeLink = (key: SkillKey) => {
    if (!['brawl', 'sword', 'nature', 'divine'].includes(key)) return null
    if (key === 'brawl') {
      return <span className="skill-tree-link disabled">未开放</span>
    }
    return (
      <button
        className="skill-tree-link"
        onClick={() => openSkillTree(key as 'sword' | 'nature' | 'divine')}
      >
        技能树 →
      </button>
    )
  }

  return (
    <ModalShell title="属性" wide onClose={() => setModal(null)}>
      <div className="stat-section">
        <div className="stat-section-title">核心属性</div>
        {(() => {
          const hpMax = maxHp(data.skills.physique.tier)
          const hpValue = battle ? battle.playerHp : data.hp
          const pct = Math.max(0, Math.min(100, (hpValue / hpMax) * 100))
          return (
            <div className="stat-card">
              <div className="stat-card-head">
                <span className="stat-name">生命</span>
                <span className="stat-pct">{Math.round(hpValue)} / {hpMax}</span>
              </div>
              <div className="stat-desc">战斗中的生命值，与体力分开计算。</div>
              <div className="stat-bar">
                <div className="stat-fill" style={{ width: `${pct}%`, background: 'var(--red)' }} />
              </div>
            </div>
          )
        })()}
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-name">年龄</span>
            <span className="stat-pct">{ageOf(data.day)} 岁</span>
          </div>
          <div className="stat-desc">按学年增长。</div>
        </div>
        {attributeCard('physique')}
        {attributeCard('knowledge')}
        {attributeCard('will')}
      </div>

      <div className="stat-section">
        <div className="stat-section-title">名誉</div>
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-name">名誉</span>
            <span className="stat-pct">{data.reputation}</span>
          </div>
          <div className="stat-desc">{reputationText(data.reputation)}</div>
        </div>
      </div>

      <div className="stat-section">
        <div className="stat-section-title">学校课程</div>
        {courses.length === 0 ? (
          <div className="hint">本学年课程尚未配置。</div>
        ) : (
          courses.map((course) => {
            const value = data.courseMastery[course.id] ?? 0
            const pct = nextThreshold === null ? 0 : Math.min(100, (value / nextThreshold) * 100)
            return (
              <div className="stat-card" key={course.id}>
                <div className="stat-card-head">
                  <span className="stat-name">{course.name}</span>
                  <span className="stat-pct">掌握度 {Math.floor(value)}</span>
                </div>
                <div className="stat-desc">
                  {course.teacher} · {nextThreshold === null ? '考试安排待定' : `下次考试：${nextThreshold}`}
                </div>
                <div className="stat-bar">
                  <div className="stat-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="stat-section">
        <div className="stat-section-title">技能</div>
        {SKILL_ORDER.filter((k) => !['physique', 'knowledge', 'will'].includes(k)).map((k) => {
          const skill = data.skills[k]
          const pct = skill.tier >= 5 ? 100 : skillPercent(skill.tier, skill.exp)
          return (
            <div className="stat-card" key={k}>
              <div className="stat-card-head">
                <span className="stat-name">{SKILL_LABEL[k]}</span>
                <span className="stat-tier">{tierName(k, skill.tier)}</span>
                <span className="stat-head-right">
                  <span className="stat-pct">{formatPercent(skill.tier, skill.exp)}</span>
                  {skillTreeLink(k)}
                </span>
              </div>
              {statLine(skillDesc[k] ?? '', skillBonus[k])}
              <div className="stat-bar">
                <div className="stat-fill" style={{ width: `${Math.min(100, pct)}%` }} />
              </div>
            </div>
          )
        })}
        <div className="hint">
          种植暂未开放作物种植；目前通过采药、照料药草与温室辨认积累。
        </div>
      </div>
    </ModalShell>
  )
}

const TREE_PIXELS: Record<string, string[]> = {
  eye: ['000000000','000111000','001000100','010111010','011111110','010111010','001000100','000111000','000000000'],
  ring: ['000111000','001000100','010000010','100111001','100111001','100111001','010000010','001000100','000111000'],
  star: ['000010000','000111000','111111111','011111110','001111100','011111110','011000110','000000000','000000000'],
  fire: ['000010000','000111000','001111100','001111100','011111110','011111110','001111100','000111000','000010000'],
  fire2: ['000010000','001111100','001111100','011111110','111111111','111111111','011111110','001111100','000010000'],
  heal: ['000010000','000010000','000010000','011111110','011111110','000010000','000010000','000010000','000000000'],
  wind: ['000111100','001000010','000001100','000110000','001000000','000001000','001110000','010000000','011111100'],
  wind2: ['011100000','000010000','000110000','001000000','011111000','000001000','000110000','001000000','011100000'],
  blade: ['000000010','000000100','000001000','000010000','000100000','001000000','010000000','000000000','000000000'],
  slash: ['000000010','000000110','000001100','000011000','000110000','001100000','011000000','110000000','000000000'],
  slash2: ['000000110','000001100','000011000','000110011','001100110','011001100','110011000','000110000','001100000'],
  chop: ['000010000','000111000','000111000','000111000','000111000','000111000','001111100','011111110','000000000'],
  armor: ['001111100','011111110','111000111','111000111','011000110','011101110','001110100','000111000','000010000'],
  thrust: ['000000000','000000000','000000110','111111111','111111111','000000110','000000000','000000000','000000000'],
  gap: ['111111110','000000000','111111110','000001110','000000000','111111110','000000000','111111110','111111110'],
  guard: ['001111100','011111110','111111111','111111111','011111110','001111100','000111000','000010000','000000000'],
  unknown: ['000000000','001111100','011000110','000000110','000001100','000011000','000011000','000000000','000011000'],
}

function TreePix({ name }: { name: string }) {
  const bits = TREE_PIXELS[name] ?? TREE_PIXELS.ring
  const n = bits.length
  const rects: JSX.Element[] = []
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      if (bits[y][x] === '1') {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />)
      }
    }
  }
  return (
    <svg className="skill-tree-pix" viewBox={`0 0 ${n} ${n}`} preserveAspectRatio="xMidYMid meet">
      {rects}
    </svg>
  )
}

function SkillTreeScreen() {
  const tab = useGame((s) => s.skillTreeTab)
  return tab === 'sword' ? <SwordTreeScreen /> : <ElementTreeScreen />
}

const SWORD_ROMAN = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ']

const SWORD_FIRST_NODE: Record<string, string> = {
  common: 'swordStance',
  knight: 'swordKnight1',
  tribunal: 'swordTribunal1',
  church: 'swordChurch1',
  other: 'swordCleave',
}

function SwordTreeScreen() {
  const data = useGame((s) => s.data)
  const close = useGame((s) => s.closeSkillTree)
  const learn = useGame((s) => s.learnTreeNode)
  const progress = insightProgress(data, 'sword')
  const learned = treeLearned(data, 'sword')
  const [branch, setBranch] = useState<SwordBranch>('common')
  const [selected, setSelected] = useState('swordStance')

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [close])

  const branchMeta = SWORD_BRANCHES.find((item) => item.id === branch) ?? SWORD_BRANCHES[0]
  const branchLabel = branchMeta.style
    ? `${branchMeta.name} · ${branchMeta.style}`
    : branchMeta.name
  const displayTree =
    branch === 'common'
      ? SWORD_TREE.filter((node) => node.branch === 'common')
      : SWORD_TREE.filter((node) => node.branch === branch || node.id === 'swordStance')
  const selectedNode = displayTree.find((node) => node.id === selected) ?? displayTree[0]
  const level = swordBasicLevel(data)
  const hasNode = (id: string) => {
    const node = skillTreeNode('sword', id)
    if (node?.kind === 'basic' || node?.kind === 'foundation') return true
    return learned.includes(id)
  }
  const nodeState = (node: (typeof SWORD_TREE)[number]) =>
    branchMeta.locked && node.id !== 'swordStance'
      ? 'locked'
      : treeNodeState(data, 'sword', node)
  const state = nodeState(selectedNode)
  const edgeClass = (next: 'learned' | 'available' | 'locked') =>
    next === 'learned' ? 'learned' : next === 'available' ? 'available' : 'locked'

  const byId = new Map(displayTree.map((node) => [node.id, node]))
  const edges: Array<{ d: string; cls: string }> = []
  if (branch === 'common') {
    for (const id of ['swordSlash', 'swordChop', 'swordThrust', 'swordGuard']) {
      const node = byId.get(id)
      if (!node) continue
      edges.push({
        d: `M 93 220 H 145 V ${node.y} H 179`,
        cls: edgeClass(nodeState(node)),
      })
    }
    for (const id of ['swordCombo', 'swordBreaker', 'swordGap']) {
      const node = byId.get(id)
      if (!node) continue
      edges.push({ d: `M 221 ${node.y} H 309`, cls: edgeClass(nodeState(node)) })
    }
  } else {
    const first = byId.get(SWORD_FIRST_NODE[branch])
    const second = displayTree.find((node) => node.branch === branch && node !== first)
    if (first) {
      edges.push({
        d: `M 93 220 H ${first.x - 21}`,
        cls: edgeClass(nodeState(first)),
      })
      if (second) {
        edges.push({
          d: `M ${first.x + 21} 220 H ${second.x - 21}`,
          cls: edgeClass(nodeState(second)),
        })
      }
    }
  }

  const isBasic = selectedNode.kind === 'basic'
  const typeLabel =
    selectedNode.kind === 'foundation'
      ? '根基'
      : isBasic
        ? '基础动作'
        : '进阶'
  const stateLabel =
    state === 'learned' ? '已掌握' : state === 'available' ? '可解锁' : '未解锁'
  const effectText = isBasic
    ? selectedNode.levels?.[level - 1] ?? selectedNode.effect
    : selectedNode.effect

  let action: JSX.Element | null = null
  if (isBasic || selectedNode.kind === 'foundation') {
    action = (
      <span className="muted">
        {isBasic ? '随剑术等级自动提升，不消耗理解点' : '自动'}
      </span>
    )
  } else if (branchMeta.locked) {
    action = <span className="muted">师承未开放</span>
  } else if (state === 'learned') {
    action = <span className="muted">已掌握</span>
  } else if (state === 'locked') {
    if (selectedNode.tierReq !== undefined && data.skills.sword.tier < selectedNode.tierReq) {
      action = (
        <span className="lack">
          需要剑术·{tierName('sword', selectedNode.tierReq)}
        </span>
      )
    } else {
      const missing = selectedNode.reqs.find((id) => !hasNode(id))
      action = (
        <span className="lack">
          需解锁：{skillTreeNode('sword', missing ?? '')?.name ?? '前置节点'}
        </span>
      )
    }
  } else if (progress.left >= selectedNode.cost) {
    action = (
      <button className="mini-btn" onClick={() => learn('sword', selectedNode.id)}>
        消耗 {selectedNode.cost} 理解点
      </button>
    )
  } else {
    action = (
      <span className="lack">理解点不足（缺 {selectedNode.cost - progress.left} 点）</span>
    )
  }

  return (
    <div className="skill-screen sword" role="dialog" aria-modal="true" aria-label="技能树 · 剑术">
      <header className="skill-screen-topbar">
        <button
          type="button"
          className="skill-screen-back"
          onClick={close}
          aria-label="返回属性面板"
        >
          ← 返回
        </button>
        <div className="skill-screen-title">
          技能树 <b>· 剑术</b>
        </div>
        <div className="skill-screen-points">
          理解点 <b>{progress.left}</b> / {progress.earned}
        </div>
      </header>

      <div className="skill-screen-scroll">
        <div className="skill-screen-content">
          <div className="skill-tree-meta">
            <span>
              剑术 <b>{tierName('sword', data.skills.sword.tier)}</b>
            </span>
            <span>
              理解点 <b className="gold">{progress.left}</b> / 已获得 {progress.earned} · 已用{' '}
              {progress.spent}
            </span>
            <span>
              当前分支 <b>{branchLabel}</b>
            </span>
          </div>

          <div className="skill-tree-point-row">
            <div className="skill-tree-point-top">
              <span>
                {progress.next === null
                  ? '已获得全部理解点'
                  : `距下一点 ${progress.remaining} 经验`}
              </span>
              <span>{progress.next === null ? '' : `${progress.prev} / ${progress.next}`}</span>
            </div>
            <div className="skill-tree-point-bar">
              <div
                className="skill-tree-point-fill"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>

          <div className="skill-element-switch sword-branches">
            <span className="skill-element-label">流派</span>
            {SWORD_BRANCHES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${branch === item.id ? 'on' : ''} ${item.id} ${
                  item.locked ? 'locked' : ''
                }`}
                aria-pressed={branch === item.id}
                onClick={() => {
                  setBranch(item.id)
                  setSelected(SWORD_FIRST_NODE[item.id])
                }}
              >
                {item.name}
                {item.locked ? ' · 锁' : ''}
              </button>
            ))}
          </div>

          {branchMeta.locked && (
            <div className="skill-tree-lock-banner">
              <b>{branchLabel}</b>：师承未开放，{branchMeta.lockedText}这里只放占位节点。
            </div>
          )}

          <div className="skill-tree-viewport">
            <div className="skill-tree-canvas sword">
              <svg className="skill-tree-edges" width={560} height={440}>
                {edges.map((edge) => (
                  <path key={edge.d} d={edge.d} className={`skill-tree-edge ${edge.cls}`} />
                ))}
              </svg>
              {displayTree.map((node) => {
                const st = nodeState(node)
                const isSelected = selected === node.id
                const basic = node.kind === 'basic'
                let sub = ''
                if (st === 'available' && node.cost > 0) {
                  sub = `${node.cost} 点`
                } else if (st === 'locked') {
                  if (branchMeta.locked && node.id !== 'swordStance') {
                    sub = '师承未开放'
                  } else if (
                    node.tierReq !== undefined &&
                    data.skills.sword.tier < node.tierReq
                  ) {
                    sub = `需 剑术${tierName('sword', node.tierReq)}`
                  } else {
                    const missing = node.reqs.find((id) => !hasNode(id))
                    if (missing) {
                      sub = `需解锁 ${skillTreeNode('sword', missing)?.name ?? '前置'}`
                    }
                  }
                }
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`skill-tree-node${isSelected ? ' sel' : ''}`}
                    style={{ left: `${node.x}px`, top: `${node.y - node.size / 2}px` }}
                    onClick={() => setSelected(node.id)}
                  >
                    <span
                      className={`skill-tree-box ${node.kind} sw-${node.branch} ${st}`}
                      style={{ width: `${node.size}px`, height: `${node.size}px` }}
                    >
                      <TreePix name={node.icon} />
                      {st === 'learned' && <i className="skill-tree-check">✓</i>}
                    </span>
                    <span className="skill-tree-label">
                      {node.name}
                      {basic && <span className="skill-tree-level">{SWORD_ROMAN[level - 1]}</span>}
                      {sub && <span className="skill-tree-sub">{sub}</span>}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={`skill-tree-detail sw-${selectedNode.branch}`}>
            <div className="skill-tree-detail-head">
              <span className="skill-tree-detail-name">
                {selectedNode.name}
                {isBasic && ` ${SWORD_ROMAN[level - 1]}`}
              </span>
              <span className="skill-tree-detail-type">
                {typeLabel} · {branchMeta.name}
              </span>
              <span className="skill-tree-detail-state">{stateLabel}</span>
            </div>
            <div className="skill-tree-effect">{effectText}</div>
            {isBasic && selectedNode.levels && (
              <div className="skill-tree-levels">
                {selectedNode.levels.map((text, index) => (
                  <div
                    key={index}
                    className={`skill-tree-level-row${index === level - 1 ? ' cur' : ''}`}
                  >
                    <span className="r">{SWORD_ROMAN[index]}</span>
                    <span className="t">{tierName('sword', index)}</span>
                    <span className="e">{text}</span>
                    {index === level - 1 && <span className="m">当前</span>}
                  </div>
                ))}
              </div>
            )}
            <div className="skill-tree-req">
              <span>条件：</span>
              {selectedNode.tierReq !== undefined &&
                (state === 'learned' && data.skills.sword.tier < selectedNode.tierReq ? (
                  <span className="muted">剑术低于门槛，节点仍生效</span>
                ) : (
                  <span
                    className={
                      data.skills.sword.tier >= selectedNode.tierReq ? 'ok' : 'lack'
                    }
                  >
                    {data.skills.sword.tier >= selectedNode.tierReq ? '✓' : '✗'} 剑术·
                    {tierName('sword', selectedNode.tierReq)}
                  </span>
                ))}
              {selectedNode.reqs.map((id) => (
                <span key={id} className={hasNode(id) ? 'ok' : 'lack'}>
                  {hasNode(id) ? '✓' : '✗'} {skillTreeNode('sword', id)?.name ?? id}
                </span>
              ))}
            </div>
            <div className="skill-tree-action">{action}</div>
          </div>

          <p className="skill-tree-note">
            斩 / 劈 / 刺 / 格是持剑就会的基础动作，随剑术等级自动分五级。连斩 / 破甲 /
            穿隙需要剑术娴熟与 1 理解点。三方流派本版只做占位。
          </p>
        </div>
      </div>
    </div>
  )
}

function ElementTreeScreen() {
  const data = useGame((s) => s.data)
  const close = useGame((s) => s.closeSkillTree)
  const learn = useGame((s) => s.learnTreeNode)
  const tab = useGame((s) => s.skillTreeTab)
  const tree = SKILL_TREES[tab]
  const skill = data.skills[tab]
  const progress = insightProgress(data, tab)
  const learned = treeLearned(data, tab)
  const [selectedElement, setSelectedElement] = useState<'fire' | 'wind'>('fire')
  const [selected, setSelected] = useState(
    tab === 'divine' ? 'healingBoost' : 'fireUnderstanding',
  )
  const [selectedSpell, setSelectedSpell] = useState<string | null>(null)
  const displayTree =
    tab === 'nature'
      ? tree.filter((node) => node.element === 'root' || node.element === selectedElement)
      : tree

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [close])

  const nodeById = new Map(tree.map((node) => [node.id, node]))
  const right = (node: (typeof tree)[number]) => node.x + node.size / 2 + 4
  const edgeLeft = (node: (typeof tree)[number]) => node.x - node.size / 2 - 4
  const edgeClass = (state: 'learned' | 'available' | 'locked') =>
    state === 'learned' ? 'learned' : state === 'available' ? 'available' : 'locked'

  const edges: Array<{ d: string; cls: string }> = []
  if (tab === 'nature') {
    const sense = nodeById.get('sense')!
    const stable = nodeById.get('stable')!
    const bendX = (sense.x + stable.x) / 2
    edges.push({
      d: `M ${right(sense)} ${sense.y} H ${edgeLeft(stable)}`,
      cls: edgeClass(treeNodeState(data, tab, stable)),
    })
    if (selectedElement === 'fire') {
      const fireUnderstanding = nodeById.get('fireUnderstanding')!
      const burnPrinciple = nodeById.get('burnPrinciple')!
      const fireAffinity = nodeById.get('fireAffinity')!
      const combustion = nodeById.get('combustion')!
      const enchant = nodeById.get('enchant')!
      edges.push(
        {
          d: `M ${bendX} ${sense.y} V ${fireUnderstanding.y} H ${edgeLeft(fireUnderstanding)}`,
          cls: edgeClass(treeNodeState(data, tab, fireUnderstanding)),
        },
        {
          d: `M ${right(fireUnderstanding)} ${fireUnderstanding.y} H ${edgeLeft(burnPrinciple)}`,
          cls: edgeClass(treeNodeState(data, tab, burnPrinciple)),
        },
        {
          d: `M ${right(burnPrinciple)} ${burnPrinciple.y} H ${edgeLeft(fireAffinity)}`,
          cls: edgeClass(treeNodeState(data, tab, fireAffinity)),
        },
        {
          d: `M ${right(fireAffinity)} ${fireAffinity.y} H ${edgeLeft(combustion)}`,
          cls: edgeClass(treeNodeState(data, tab, combustion)),
        },
        {
          d: `M ${enchant.x} ${burnPrinciple.y} V ${enchant.y - enchant.size / 2}`,
          cls: edgeClass(treeNodeState(data, tab, enchant)),
        },
      )
    } else {
      const windGust = nodeById.get('windGust')!
      const windHaste = nodeById.get('windHaste')!
      const windPressure = nodeById.get('windPressure')!
      edges.push(
        {
          d: `M ${bendX} ${sense.y} V ${windGust.y} H ${edgeLeft(windGust)}`,
          cls: edgeClass(treeNodeState(data, tab, windGust)),
        },
        {
          d: `M ${windGust.x} ${windGust.y + windGust.size / 2} V ${windHaste.y - windHaste.size / 2} H ${edgeLeft(windHaste)}`,
          cls: edgeClass(treeNodeState(data, tab, windHaste)),
        },
        {
          d: `M ${right(windHaste)} ${windHaste.y} H ${edgeLeft(windPressure)}`,
          cls: edgeClass(treeNodeState(data, tab, windPressure)),
        },
      )
    }
  } else {
    const divineSense = nodeById.get('divineSense')!
    const healingBoost = nodeById.get('healingBoost')!
    const bendX = (divineSense.x + healingBoost.x) / 2
    edges.push({
      d: `M ${right(divineSense)} ${divineSense.y} H ${bendX} V ${healingBoost.y} H ${edgeLeft(healingBoost)}`,
      cls: edgeClass(treeNodeState(data, tab, healingBoost)),
    })
  }

  const selectedNode = displayTree.find((node) => node.id === selected) ?? displayTree[0]
  const selectedState = treeNodeState(data, tab, selectedNode)
  const typeLabel =
    selectedNode.kind === 'foundation'
      ? '根基'
      : selectedNode.kind === 'core'
        ? '通用'
        : selectedNode.kind === 'spell'
          ? '树解锁法术'
          : '理解'
  const stateLabel =
    selectedState === 'learned'
      ? '已掌握'
      : selectedState === 'available'
        ? '可解锁'
        : '未解锁'
  const branchLabel =
    selectedNode.element === 'fire'
      ? '火焰'
      : selectedNode.element === 'wind'
        ? '风'
        : selectedNode.element === 'divine'
          ? '神圣'
          : '通用'

  const spellNode = (spell: { id: string; treeNode?: string; boostNode?: string }) => {
    const bySpell = tree.find((node) => node.spellId === spell.id)
    return bySpell ?? (spell.treeNode ? skillTreeNode(tab, spell.treeNode) : undefined)
  }

  const relatedSpells = Object.values(SPELLS).filter((spell) => {
    const node = spellNode(spell)
    return (
      spell.treeNode === selectedNode.id ||
      spell.boostNode === selectedNode.id ||
      node?.id === selectedNode.id
    )
  })

  let action: JSX.Element | null = null
  if (selectedState === 'learned') {
    action = <span className="muted">已掌握</span>
  } else if (selectedState === 'available') {
    action =
      progress.left >= selectedNode.cost ? (
        <button className="mini-btn" onClick={() => learn(tab, selectedNode.id)}>
          消耗 {selectedNode.cost} 理解点
        </button>
      ) : (
        <span className="lack">
          理解点不足（缺 {selectedNode.cost - progress.left} 点）
        </span>
      )
  } else {
    const missing = selectedNode.reqs.find((id) => !learned.includes(id))
    action = (
      <span className="lack">
        需解锁：{skillTreeNode(tab, missing ?? '')?.name ?? '前置节点'}
      </span>
    )
  }

  const treeSpells = Object.values(SPELLS).filter((spell) =>
    tab === 'nature'
      ? spell.element === (selectedElement === 'wind' ? '风' : '火')
      : spell.element === '神圣',
  )
  const skillLabel = SKILL_LABEL[tab]
  const selectedSpellDef = selectedSpell ? SPELLS[selectedSpell] : null
  const selectedSpellMastery = selectedSpellDef
    ? data.spellMastery[selectedSpellDef.id] ?? { level: 0, exp: 0 }
    : null
  const selectedSpellNext =
    selectedSpellMastery && selectedSpellMastery.level < 3
      ? SPELL_MASTERY_REQ[selectedSpellMastery.level]
      : null
  const selectedSpellPercent =
    selectedSpellMastery && selectedSpellNext
      ? Math.min(100, (selectedSpellMastery.exp / selectedSpellNext) * 100)
      : 100
  const selectedSpellLevelName =
    selectedSpellMastery && selectedSpellMastery.level > 0
      ? ['', 'I', 'II', 'III'][selectedSpellMastery.level]
      : '未入门'

  return (
    <div
      className={`skill-screen ${tab === 'divine' ? 'divine' : 'nature'}`}
      role="dialog"
      aria-modal="true"
      aria-label={`技能树 · ${skillLabel}`}
    >
      <header className="skill-screen-topbar">
        <button
          type="button"
          className="skill-screen-back"
          onClick={close}
          aria-label="返回属性面板"
        >
          ← 返回
        </button>
        <div className="skill-screen-title">
          技能树 <b>· {skillLabel}</b>
        </div>
        <div className="skill-screen-points">
          理解点 <b>{progress.left}</b> / {progress.earned}
        </div>
      </header>

      <div className="skill-screen-scroll">
        <div className="skill-screen-content">
          <div className="skill-tree-meta">
            <span>
              {skillLabel} <b>{tierName(tab, skill.tier)}</b>
            </span>
            <span>
              理解点 <b className="gold">{progress.left}</b> / 已获得 {progress.earned} · 已用{' '}
              {progress.spent}
            </span>
            <span>
              已学法术 <b>{data.spells.length}</b>
            </span>
          </div>

          <div className="skill-tree-point-row">
            <div className="skill-tree-point-top">
              <span>
                {progress.next === null
                  ? '已获得全部理解点'
                  : `距下一点 ${progress.remaining} 经验`}
              </span>
              <span>{progress.next === null ? '' : `${progress.prev} / ${progress.next}`}</span>
            </div>
            <div className="skill-tree-point-bar">
              <div
                className="skill-tree-point-fill"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>

          {tab === 'nature' && (
            <div className="skill-element-switch">
              <span className="skill-element-label">元素</span>
              <button
                type="button"
                className={selectedElement === 'fire' ? 'on fire' : ''}
                aria-pressed={selectedElement === 'fire'}
                onClick={() => {
                  setSelectedElement('fire')
                  setSelected('fireUnderstanding')
                  setSelectedSpell(null)
                }}
              >
                火焰
              </button>
              <button
                type="button"
                className={selectedElement === 'wind' ? 'on wind' : ''}
                aria-pressed={selectedElement === 'wind'}
                onClick={() => {
                  setSelectedElement('wind')
                  setSelected('windGust')
                  setSelectedSpell(null)
                }}
              >
                风
              </button>
            </div>
          )}

          <div className="skill-tree-viewport">
            <div className="skill-tree-canvas">
              <svg className="skill-tree-edges" width={560} height={420}>
                {edges.map((edge) => (
                  <path key={edge.d} d={edge.d} className={`skill-tree-edge ${edge.cls}`} />
                ))}
              </svg>
              {displayTree.map((node) => {
                const state = treeNodeState(data, tab, node)
                const isSelected = selected === node.id
                let sub = ''
                if (state === 'available' && node.cost > 0) {
                  sub = `${node.cost} 点`
                } else if (state === 'locked') {
                  const missing = node.reqs.find((id) => !learned.includes(id))
                  if (missing) {
                    sub = `需解锁 ${skillTreeNode(tab, missing)?.name ?? '前置'}`
                  }
                }
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`skill-tree-node${isSelected ? ' sel' : ''}`}
                    style={{ left: `${node.x}px`, top: `${node.y - node.size / 2}px` }}
                    onClick={() => {
                      setSelected(node.id)
                      setSelectedSpell(null)
                    }}
                  >
                    <span
                      className={`skill-tree-box ${node.kind} ${node.element} ${state}${
                        node.kind === 'spell' ? ' circle' : ''
                      }`}
                      style={{ width: `${node.size}px`, height: `${node.size}px` }}
                    >
                      <TreePix name={node.icon} />
                      {state === 'learned' && <i className="skill-tree-check">✓</i>}
                    </span>
                    <span className="skill-tree-label">
                      {node.name}
                      {sub && <span className="skill-tree-sub">{sub}</span>}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {selectedSpellDef && selectedSpellMastery ? (
            <div
              className={`skill-tree-detail ${
                selectedSpellDef.element === '风'
                  ? 'wind'
                  : selectedSpellDef.element === '神圣'
                    ? 'divine'
                    : 'fire'
              }`}
            >
              <div className="skill-tree-detail-head">
                <span className="skill-tree-detail-name">{selectedSpellDef.name}</span>
                <span className="skill-tree-detail-type">
                  {selectedSpellDef.element}系 · 法术精通
                </span>
                <span className="skill-tree-detail-state">{selectedSpellLevelName}</span>
              </div>
              <div className="skill-tree-effect">
                当前：
                {selectedSpellMastery.level > 0
                  ? selectedSpellDef.mastery?.levels[selectedSpellMastery.level - 1] ??
                    '尚无精通效果。'
                  : '尚无精通效果。'}
              </div>
              <div className="skill-tree-req">
                下一级：
                {selectedSpellNext
                  ? selectedSpellDef.mastery?.levels[selectedSpellMastery.level] ?? '已满'
                  : '已满'}
              </div>
              <div className="skill-tree-req">
                精通经验：
                {selectedSpellNext
                  ? `${selectedSpellMastery.exp} / ${selectedSpellNext}`
                  : '已满'}{' '}
                · 每次施放 +{selectedSpellDef.mastery?.gain ?? 1}
              </div>
              <div className="skill-tree-point-bar" style={{ marginTop: 6 }}>
                <div
                  className="skill-tree-point-fill"
                  style={{ width: `${selectedSpellPercent}%` }}
                />
              </div>
              <div className="skill-tree-action">
                <span
                  className={
                    data.spells.includes(selectedSpellDef.id) ? 'muted' : 'lack'
                  }
                >
                  {data.spells.includes(selectedSpellDef.id) ? '已学会' : '尚未学会'}
                </span>
              </div>
            </div>
          ) : (
            <div
              className={`skill-tree-detail ${
                selectedNode.element === 'fire'
                  ? 'fire'
                  : selectedNode.element === 'wind'
                    ? 'wind'
                    : selectedNode.element === 'divine'
                      ? 'divine'
                      : 'generic'
              }`}
            >
              <div className="skill-tree-detail-head">
                <span className="skill-tree-detail-name">{selectedNode.name}</span>
                <span className="skill-tree-detail-type">
                  {typeLabel} · {branchLabel}
                </span>
                <span className="skill-tree-detail-state">{stateLabel}</span>
              </div>
              <div className="skill-tree-effect">{selectedNode.effect}</div>
              <div className="skill-tree-req">
                前置：
                {selectedNode.reqs.length === 0 && '无'}
                {selectedNode.reqs.map((id) => {
                  const ok = learned.includes(id)
                  return (
                    <span key={id} className={ok ? 'ok' : 'lack'}>
                      {ok ? '✓' : '✗'} {skillTreeNode(tab, id)?.name}
                    </span>
                  )
                })}
              </div>
              <div className="skill-tree-req">
                关联法术：
                {relatedSpells.length === 0
                  ? '无'
                  : relatedSpells
                      .map((spell) => {
                        const known = data.spells.includes(spell.id)
                        const node = spellNode(spell)
                        const nodeState = node ? treeNodeState(data, tab, node) : 'locked'
                        const tag = known
                          ? '已学'
                          : nodeState === 'available'
                            ? '可学'
                            : spell.enchant
                              ? '未解锁'
                              : '未学会'
                        return `${spell.name}（${tag}）`
                      })
                      .join('、')}
              </div>
              <div className="skill-tree-action">{action}</div>
            </div>
          )}
          <div className="skill-tree-section-title">
            法术 · 精通（{tab === 'nature' ? (selectedElement === 'wind' ? '风系' : '火系') : '神圣系'}）
          </div>
          <div className="skill-tree-spell-grid">
            {treeSpells.map((spell) => {
              const known = data.spells.includes(spell.id)
              const node = spellNode(spell)
              const nodeState = node ? treeNodeState(data, tab, node) : 'locked'
              const available = !known && nodeState === 'available'
              const mastery = data.spellMastery[spell.id] ?? { level: 0, exp: 0 }
              const next = mastery.level < 3 ? SPELL_MASTERY_REQ[mastery.level] : null
              const pct = next ? Math.min(100, (mastery.exp / next) * 100) : 100
              const masteryName =
                mastery.level === 0 ? '未入门' : ['', 'I', 'II', 'III'][mastery.level]
              const elementClass =
                spell.element === '风' ? 'wind' : spell.element === '神圣' ? 'divine' : 'fire'
              return (
                <button
                  key={spell.id}
                  type="button"
                  className={`skill-tree-spell ${elementClass} ${
                    known ? 'learned' : available ? 'available' : 'locked'
                  }${selectedSpell === spell.id ? ' sel' : ''}`}
                  title={spell.desc}
                  onClick={() => {
                    setSelectedSpell(spell.id)
                    setSelected('')
                  }}
                >
                  {(spell.id === 'flame_blade' || spell.id === 'wind_haste') && (
                    <span className="skill-tree-tag">树</span>
                  )}
                  <span
                    className={`skill-tree-spell-icon${spell.element === '神圣' ? ' divine' : spell.element === '风' ? ' wind' : ''}`}
                  >
                    <TreePix
                      name={
                        spell.id === 'heal'
                          ? 'heal'
                          : spell.element === '火'
                            ? 'fire'
                            : (node?.icon ?? 'fire')
                      }
                    />
                  </span>
                  <span className="skill-tree-spell-name">{spell.name}</span>
                  {known ? (
                    <>
                      <span className="skill-tree-mbar">
                        <span className="skill-tree-mfill" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="skill-tree-mtext">
                        {next ? `${masteryName} · ${mastery.exp}/${next}` : 'III · 已满'}
                      </span>
                    </>
                  ) : (
                    <span className="skill-tree-mtext">
                      {available ? '可学习' : spell.enchant ? '未解锁' : '未学会'}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <p className="hint">
            {tab === 'nature'
              ? '通用主干固定，元素分支一次只展开一条；火球术仍来自藏书阁。点击法术卡片查看精通详情；I / II 提供数值成长，III 提供额外机制。'
              : '治疗术是开局就会的基础法术。点击法术卡片查看精通详情；I / II 提供数值成长，III 提供额外机制。'}
          </p>
        </div>
      </div>
    </div>
  )
}

function RelationsModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="关系" onClose={() => setModal(null)}>
      <div className="relation-list">
        {NPCS.filter((n) => n.relationship !== 'familiarity').map((npc) => {
          const affinity = data.affinity[npc.id] ?? 0
          const tier = socialTier(affinity)
          const today = data.social.day === data.day ? data.social.counts[npc.id] ?? 0 : 0
          return (
            <div className="relation-row" key={npc.id}>
              <div className="relation-head">
                <span className="relation-name">{npc.name}</span>
                <span className="relation-title">{npc.title}</span>
                <span className="relation-aff">好感 {affinity}</span>
              </div>
              <div className="relation-meta">
                <span className="relation-hearts">{heartsText(affinity)}</span>
                <span className="relation-today">今日{today >= 1 ? '已聊' : '未聊'}</span>
              </div>
              <div className="relation-impression">{npc.impression[tier]}</div>
            </div>
          )
        })}
      </div>
      <p className="hint">每位人物每天第一次闲聊增加 1 点好感，之后仍可聊天但不再增加。</p>
    </ModalShell>
  )
}

function InventoryModal() {
  const data = useGame((s) => s.data)
  const battle = useGame((s) => s.battle)
  const setModal = useGame((s) => s.setModal)
  const useItem = useGame((s) => s.useItem)
  const equipItem = useGame((s) => s.equipItem)
  const unequipSlot = useGame((s) => s.unequipSlot)
  const storeBook = useGame((s) => s.storeBook)
  const [selected, setSelected] = useState<string | null>(null)
  const equippedIds = Object.values(data.equipment).filter((x): x is string => !!x)
  const entries = Object.entries(data.inventory).filter(
    ([id, qty]) => qty > 0 && !equippedIds.includes(id),
  )
  const slots: Array<[string, number] | null> = Array.from({ length: 24 }, (_, i) => entries[i] ?? null)
  const selectedDef = selected ? ITEMS[selected] : null
  const selectedQty = selected ? data.inventory[selected] ?? 0 : 0
  const selectedQuality = selectedDef ? QUALITY[selectedDef.quality] : null
  const selectedSlot = selectedDef?.slot
  const equippedInSlot = selectedSlot ? data.equipment[selectedSlot] === selectedDef?.id : false
  const selectedSlotLabel = selectedSlot
    ? EQUIPMENT_SLOTS.find((s) => s.key === selectedSlot)?.label
    : undefined
  const selectedBuffKey = selectedDef?.effect?.combatBuff
  const selectedBuffActive = selectedBuffKey
    ? data.combatBuffs[combatBuffUntilKey(selectedBuffKey)] >
      absoluteMinutes(data.day, data.minutes)
    : false

  useEffect(() => {
    if (selected && !equippedIds.includes(selected) && (data.inventory[selected] ?? 0) <= 0) {
      setSelected(null)
    }
  }, [data.inventory, equippedIds, selected])

  const qualityStyle = (color?: string) =>
    color ? { borderColor: color, background: `${color}18` } : undefined

  const slotButton = (slot: (typeof EQUIPMENT_SLOTS)[number]) => {
    const id = data.equipment[slot.key]
    const def = id ? ITEMS[id] : null
    const q = def ? QUALITY[def.quality] : null
    return (
      <div className="equip-block" key={slot.key}>
        <div className="equip-label">{slot.label}</div>
        <button
          className={`equip-slot ${def ? 'filled' : 'empty'} ${id && selected === id ? 'selected' : ''}`}
          style={qualityStyle(q?.color)}
          title={def ? def.name : '空'}
          onClick={() => id && setSelected(id)}
        >
          {def ? <ItemIcon id={def.id} size={38} /> : <span className="empty-text">空</span>}
        </button>
      </div>
    )
  }

  return (
    <ModalShell title="物品" wide onClose={() => setModal(null)}>
      {battle && <p className="hint">战斗中无法更换装备或使用普通物品。</p>}
      <div className="inventory-body">
        <div className="equip-area">
          <div className="inv-section-title">装备</div>
          <div className="equip-layout">
            <div className="equip-col">
              {slotButton(EQUIPMENT_SLOTS[0])}
              {slotButton(EQUIPMENT_SLOTS[1])}
            </div>
            <div className="equip-center" />
            <div className="equip-col">
              {slotButton(EQUIPMENT_SLOTS[2])}
              {slotButton(EQUIPMENT_SLOTS[3])}
              {slotButton(EQUIPMENT_SLOTS[4])}
            </div>
          </div>
        </div>

        <div className="bag-panel">
          <div className="inv-section-title">背包</div>
          <div className="bag-grid">
            {slots.map((entry, i) => {
              if (!entry) return <div className="inv-slot empty" key={`empty-${i}`} />
              const [id, qty] = entry
              const def = ITEMS[id]
              if (!def) return <div className="inv-slot empty" key={`empty-${i}`} />
              const q = QUALITY[def.quality]
              return (
                <button
                  key={id}
                  className={`inv-slot filled ${selected === id ? 'selected' : ''}`}
                  style={qualityStyle(q.color)}
                  title={def.name}
                  onClick={() => setSelected(id)}
                >
                  <ItemIcon id={id} size={30} />
                  {qty > 1 && <span className="inv-qty">×{qty}</span>}
                  <span className="slot-tip">{def.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="inv-details">
        {selectedDef && selectedQuality ? (
          <>
            <div className="detail-head">
              <span className="detail-name">{selectedDef.name}</span>
              <span className="detail-qty">×{selectedQty}</span>
              {selectedSlotLabel && <span className="detail-slot">{selectedSlotLabel}</span>}
              <span className="detail-quality" style={{ color: selectedQuality.color }}>
                {selectedQuality.name}
              </span>
            </div>
            <div className="detail-desc">
              {selectedDef.desc}
              {selectedDef.medium && <span className="detail-medium">可作为施法媒介</span>}
              {selectedDef.weapon === 'sword' && <span className="detail-medium">可作主手武器</span>}
            </div>
            <div className="detail-stats">
              {selectedDef.power ? <span>威力 {selectedDef.power}</span> : null}
              {selectedDef.armor ? <span>物防 +{selectedDef.armor}</span> : null}
              {selectedDef.resist ? <span>法抗 +{selectedDef.resist}</span> : null}
              {selectedDef.melee ? <span>近战伤害 +{selectedDef.melee}</span> : null}
              {selectedDef.spellPower ? <span>法术伤害 +{selectedDef.spellPower}</span> : null}
              {selectedDef.speedPct ? (
                <span>行动条 {selectedDef.speedPct > 0 ? '+' : ''}{selectedDef.speedPct}%</span>
              ) : null}
            </div>
            {selectedDef.type === 'equipment' && selectedSlot ? (
              equippedInSlot ? (
                <button className="primary-btn detail-action" disabled={!!battle} onClick={() => unequipSlot(selectedSlot)}>卸下</button>
              ) : (
                <button className="primary-btn detail-action" disabled={!!battle} onClick={() => equipItem(selectedDef.id)}>装备</button>
              )
            ) : selectedDef.type === 'consumable' ? (
              <button
                className="primary-btn detail-action"
                disabled={!!battle || selectedBuffActive}
                onClick={() => useItem(selectedDef.id)}
              >
                {selectedBuffActive ? '已生效' : '使用'}
              </button>
            ) : selectedDef.type === 'book' ? (() => {
              const book = BOOKS[selectedDef.id]
              if (!book) return <div className="hint">这本书已经下架了。</div>
              const state = data.books[selectedDef.id]
              const progress = state?.progress ?? 0
              const completed = !!state?.completed && !book.repeatable
              const bonusClaimed = !!state?.bonusClaimed
              const locked =
                (!!book.requiresFlag && !data.flags[book.requiresFlag]) ||
                (!!book.requiresSkill &&
                  data.skills[book.requiresSkill.key].tier < book.requiresSkill.tier)
              const completionLabel = book.repeatable
                ? book.repeatCompletion
                  ? `每轮完成 ${book.reward.text ?? '获得收益'}`
                  : `首次完成 ${book.reward.text ?? '获得收益'}${bonusClaimed ? '（已领取）' : ''}`
                : `读完 ${book.reward.text ?? '获得收益'}`
              return (
                <>
                  <div className="detail-stats">
                    <span>{BOOK_CATEGORY_LABEL[book.category]}</span>
                    {book.perRead?.text ? <span>每次 {book.perRead.text}</span> : null}
                    <span>{completionLabel}</span>
                  </div>
                  <div className="hint">
                    {locked
                      ? `需要${book.requirementText ?? '更高的学识'}才能读懂。`
                      : completed
                        ? '已读完，重读没有收益。'
                        : `阅读进度 ${progress}%。可在藏书阁或寝室阅读。`}
                    {bonusClaimed ? ' 首次完成奖励已领取。' : ''}
                  </div>
                  <button
                    className="primary-btn detail-action"
                    disabled={data.location !== 'dorm' || data.bookshelf.length >= BOOKSHELF_SIZE}
                    onClick={() => storeBook(selectedDef.id)}
                  >
                    放入书柜
                  </button>
                  {data.location !== 'dorm' && <div className="hint">书柜在寝室。</div>}
                </>
              )
            })() : (
              <div className="hint">材料，可在杂货店出售。</div>
            )}
          </>
        ) : (
          <div className="hint">选择一件物品</div>
        )}
      </div>
    </ModalShell>
  )
}

function ShopModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const buyItem = useGame((s) => s.buyItem)
  const craftItem = useGame((s) => s.craftItem)
  const sellItem = useGame((s) => s.sellItem)
  const [tab, setTab] = useState<'buy' | 'craft'>('buy')
  const isWeaponShop = data.location === 'weaponShop'
  const stock = shopStockAt(data.location)
  const soldToday = data.shop.day === data.day ? data.shop.sold : {}
  const sellable = Object.entries(data.inventory).filter(
    ([id, qty]) => qty > 0 && canSellAt(data.location, id),
  )
  const title = data.location === 'greenhouse' ? '药草柜台' : getLocation(data.location).name

  return (
    <ModalShell title={title} onClose={() => setModal(null)}>
      <div className={`shop-money${data.money < 0 ? ' debt' : ''}`}>持有：{formatMoney(data.money)}</div>
      {isWeaponShop && (
        <div className="shop-tabs">
          <button className={tab === 'buy' ? 'on' : ''} onClick={() => setTab('buy')}>
            购买
          </button>
          <button className={tab === 'craft' ? 'on' : ''} onClick={() => setTab('craft')}>
            打造
          </button>
        </div>
      )}
      {(!isWeaponShop || tab === 'buy') && (
      <div className="shop-list">
        {Object.entries(stock).length === 0 && <div className="hint">这里今天没有货。</div>}
        {Object.entries(stock).map(([id, stockCount]) => {
          const def = ITEMS[id]
          if (!def) return null
          const sold = soldToday[`${data.location}:${id}`] ?? 0
          const left = Math.max(0, stockCount - sold)
          const price = shopPriceAt(data.location, id, data.west.stage)
          const owned =
            def.type === 'book' &&
            ((data.inventory[id] ?? 0) > 0 || data.bookshelf.includes(id))
          return (
            <div className="shop-row" key={id}>
              <div className="row-head">
                <span className="item-name">{def.name}</span>
                <span className="shop-price">{price} 铜</span>
                {owned ? (
                  <span className="shop-stock">已拥有</span>
                ) : (
                  <>
                    <span className="shop-stock">剩 {left}</span>
                    <button
                      className="mini-btn"
                      disabled={left <= 0 || data.money < price}
                      onClick={() => buyItem(id)}
                    >
                      购买
                    </button>
                  </>
                )}
              </div>
              <div className="item-desc">{def.desc}</div>
            </div>
          )
        })}
      </div>
      )}
      {(data.location === 'shop' ||
        data.location === 'westMarket' ||
        data.location === 'potionWorkshop') &&
        sellable.length > 0 && (
        <div className="shop-sell">
          <div className="section-title">收购</div>
          {sellable.map(([id, qty]) => {
            const def = ITEMS[id]
            const price = sellPriceAt(data.location, id)
            return (
              <div className="shop-row" key={id}>
                <div className="row-head">
                  <span className="item-name">{def.name} ×{qty}</span>
                  <span className="shop-price">{price} 铜 / 个</span>
                  <button className="mini-btn" onClick={() => sellItem(id, false)}>卖 1 个</button>
                  <button className="mini-btn" onClick={() => sellItem(id, true)}>全部卖出</button>
                </div>
                <div className="item-desc">全部卖出可得 {price * qty} 铜</div>
              </div>
            )
          })}
        </div>
      )}
      {isWeaponShop && tab === 'craft' && (
        <div className="shop-list">
          {!weaponShopOpenAt(data.minutes) && (
            <div className="hint">戈登不在店里，柜台锁着。</div>
          )}
          {CRAFT_RECIPES.map((recipe) => {
            const enough = Object.entries(recipe.materials).every(
              ([id, qty]) => (data.inventory[id] ?? 0) >= qty,
            )
            const result = ITEMS[recipe.result]
            return (
              <div className="shop-row" key={recipe.id}>
                <div className="row-head">
                  <span className="item-name">{recipe.name}</span>
                  <span className="shop-price">{recipe.cost} 铜</span>
                  <span className="shop-stock">{recipe.minutes} 分钟</span>
                  <button
                    className="mini-btn"
                    disabled={
                      !weaponShopOpenAt(data.minutes) || !enough || data.money < recipe.cost
                    }
                    onClick={() => craftItem(recipe.id)}
                  >
                    打造
                  </button>
                </div>
                <div className="item-desc">{recipe.desc}</div>
                <div className="craft-mats">
                  {Object.entries(recipe.materials).map(([id, qty]) => {
                    const have = data.inventory[id] ?? 0
                    return (
                      <span className={have >= qty ? 'ok' : 'lack'} key={id}>
                        {ITEMS[id]?.name ?? id} {have} / {qty}
                      </span>
                    )
                  })}
                </div>
                {result && <div className="item-desc">产物：{result.name}</div>}
              </div>
            )
          })}
          <p className="hint">打造不消耗体力。戈登在店时才能接活。</p>
        </div>
      )}
    </ModalShell>
  )
}

function EngraveModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const engraveRune = useGame((s) => s.engraveRune)
  const equipped = new Set(Object.values(data.equipment).filter(Boolean) as string[])
  const ids = new Set<string>()
  for (const [id, qty] of Object.entries(data.inventory)) {
    if (qty > 0 && ITEMS[id]?.type === 'equipment') ids.add(id)
  }
  for (const id of equipped) ids.add(id)
  const items = [...ids].sort((a, b) => {
    const ea = equipped.has(a) ? 0 : 1
    const eb = equipped.has(b) ? 0 : 1
    if (ea !== eb) return ea - eb
    return (ITEMS[a]?.name ?? a).localeCompare(ITEMS[b]?.name ?? b, 'zh-CN')
  })

  return (
    <ModalShell title="装备刻印" wide onClose={() => setModal(null)}>
      <div className={`shop-money${data.money < 0 ? ' debt' : ''}`}>持有：{formatMoney(data.money)}</div>
      <p className="hint">
        锋刃：近战伤害 +1 · 聚魔：法术伤害 +1 · 坚固：物理受伤 -1 · 速行：行动条 +5% · 灼燃：40% 概率烧伤
      </p>
      <p className="hint">同一物品的刻印共享；重刻会覆盖当前刻印。</p>
      {items.length === 0 ? (
        <div className="hint">你身上没有可以刻印的装备。</div>
      ) : (
        <div className="engrave-list">
          {items.map((id) => {
            const def = ITEMS[id]
            if (!def) return null
            const qty = data.inventory[id] ?? 0
            const currentId = data.engravings[id]?.[0]
            const current = currentId ? RUNES.find((r) => r.id === currentId) : null
            const slots = def.engravingSlots ?? 1
            const applicable = RUNES.filter((rune) => runeApplicable(def, rune))
            const slotLabel = EQUIPMENT_SLOTS.find((s) => s.key === def.slot)?.label ?? def.slot ?? '装备'
            return (
              <div className="engrave-item" key={id}>
                <div className="engrave-head">
                  <ItemIcon id={id} size={24} />
                  <span className="item-name">{def.name}</span>
                  {equipped.has(id) && <span className="shop-stock">已装备</span>}
                  {qty > 1 && <span className="shop-stock">×{qty}</span>}
                  <span className="shop-stock">{slotLabel}</span>
                </div>
                <div className="item-desc">
                  {current ? `刻印：${current.name}` : '未刻印'} · 刻印槽 {current ? 1 : 0}/{slots}
                </div>
                <div className="engrave-runes">
                  {applicable.map((rune) => (
                    <button
                      key={rune.id}
                      className="mini-btn"
                      disabled={data.money < rune.price || current?.id === rune.id}
                      onClick={() => engraveRune(id, rune.id)}
                    >
                      {rune.name} · {rune.price} 铜
                    </button>
                  ))}
                </div>
                {current && <div className="hint">重刻会覆盖当前刻印。</div>}
              </div>
            )
          })}
        </div>
      )}
    </ModalShell>
  )
}

function StarChartModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const recorded = new Set(data.starChart)
  const count = CONSTELLATIONS.filter((c) => recorded.has(c.id)).length

  return (
    <ModalShell title="星图" wide onClose={() => setModal(null)}>
      <div className="star-chart-head">
        <div>
          <div className="section-title">四季星座</div>
          <div className="hint">伊芙的记录</div>
        </div>
        <div className="star-count">
          已记录 {count} / {CONSTELLATIONS.length}
        </div>
      </div>
      <div className="star-progress">
        <i style={{ width: `${(count / CONSTELLATIONS.length) * 100}%` }} />
      </div>
      <div className="star-grid">
        {CONSTELLATIONS.map((constellation) => {
          if (!recorded.has(constellation.id)) {
            return (
              <div className="star-card off" key={constellation.id}>
                <span className="star-empty">尚未记录</span>
              </div>
            )
          }
          return (
            <div className="star-card on" key={constellation.id}>
              <div className="star-head">
                <span className="star-season">{SEASON_LABEL[constellation.season]}</span>
                <span className="star-state">已记录</span>
              </div>
              <div className="star-name">{constellation.name}</div>
              <svg className="star-sky" viewBox="0 0 100 58" aria-hidden="true">
                {constellation.lines.map(([a, b], index) => (
                  <line
                    key={`l${index}`}
                    x1={constellation.stars[a][0]}
                    y1={constellation.stars[a][1]}
                    x2={constellation.stars[b][0]}
                    y2={constellation.stars[b][1]}
                    stroke="#c9a227"
                    strokeWidth="1"
                    opacity=".55"
                  />
                ))}
                {constellation.stars.map(([x, y], index) => (
                  <circle key={`s${index}`} cx={x} cy={y} r={index === 0 ? 2.6 : 2.2} fill="#c9a227" />
                ))}
              </svg>
              <p className="star-lore">{constellation.lore}</p>
            </div>
          )
        })}
      </div>
      <p className="hint">星图会跟着季节变化。已记录的星座不会消失。</p>
    </ModalShell>
  )
}

function CalendarModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const info = calendarInfo(data.day, data.minutes, data.starChart)
  const rows: Array<[string, string]> = [
    ['今天', info.date],
    ['季节', info.season],
    ['下一次换季', info.nextSeason],
    ['本月星象', info.constellation],
    ['下一次考试', info.exam],
    ['明天天气', info.tomorrowWeather],
  ]
  return (
    <ModalShell title="节令" onClose={() => setModal(null)}>
      <div className="calendar-list">
        {rows.map(([label, value]) => (
          <div className="calendar-row" key={label}>
            <span className="calendar-label">{label}</span>
            <span className="calendar-value">{value}</span>
          </div>
        ))}
      </div>
      <p className="hint">伊芙只记日子，不解释吉凶。</p>
    </ModalShell>
  )
}

function GardenModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const plantCrop = useGame((s) => s.plantCrop)
  const waterPlot = useGame((s) => s.waterPlot)
  const waterAll = useGame((s) => s.waterAll)
  const fertilizePlot = useGame((s) => s.fertilizePlot)
  const harvestPlot = useGame((s) => s.harvestPlot)
  const harvestAll = useGame((s) => s.harvestAll)
  const fertilizer = data.inventory[FERTILIZER_ID] ?? 0
  const weather = weatherOf(data.day)
  const rain = weather === 'rain'
  const waterTargets = data.garden.plots.filter((plot) => {
    const crop = plot.crop ? GARDEN_CROPS[plot.crop] : null
    return !!crop && plot.growth < crop.growth && plot.lastGrowDay !== data.day
  })
  const readyTargets = data.garden.plots.filter((plot) => {
    const crop = plot.crop ? GARDEN_CROPS[plot.crop] : null
    return !!crop && plot.growth >= crop.growth
  })
  const waterStamina = waterTargets.length * WATER_STAMINA
  const harvestStamina = readyTargets.length * HARVEST_STAMINA
  const seedLine = GARDEN_CROP_ORDER.map(
    (id) => `${GARDEN_CROPS[id].name}种子 ×${data.inventory[GARDEN_CROPS[id].seedId] ?? 0}`,
  ).join(' · ')
  const noSeeds = GARDEN_CROP_ORDER.every(
    (id) => (data.inventory[GARDEN_CROPS[id].seedId] ?? 0) <= 0,
  )

  return (
    <ModalShell title="菜园" onClose={() => setModal(null)}>
      <div className="hint">
        {rain
          ? '今天下雨，菜园已经自动浇过水了。'
          : `今天${WEATHER_LABEL[weather]} · ${waterTargets.length} 块地需要浇水。没浇水的日子只暂停生长，不枯死。`}
      </div>
      <div className="hint">
        {seedLine} · 肥料 ×{fertilizer}
      </div>
      <div className="row-head" style={{ flexWrap: 'wrap', margin: '8px 0' }}>
        <button
          className="mini-btn"
          disabled={rain || waterTargets.length === 0 || data.stamina < waterStamina}
          onClick={waterAll}
        >
          {waterTargets.length === 0
            ? '全部浇水'
            : `全部浇水（${waterTargets.length} 块 · ${waterTargets.length * WATER_MINUTES} 分钟 · 体力 -${waterStamina}）`}
        </button>
        <button
          className="mini-btn"
          disabled={readyTargets.length === 0 || data.stamina < harvestStamina}
          onClick={harvestAll}
        >
          {readyTargets.length === 0
            ? '全部收获'
            : `全部收获（${readyTargets.length} 块 · ${readyTargets.length * HARVEST_MINUTES} 分钟 · 体力 -${harvestStamina}）`}
        </button>
      </div>
      <div className="shop-list">
        {data.garden.plots.map((plot, index) => {
          const crop = plot.crop ? GARDEN_CROPS[plot.crop] : null
          const ready = !!crop && plot.growth >= crop.growth
          const watered = plot.lastGrowDay === data.day
          const fertilized = plot.fertilizedDay === data.day
          const status = !crop
            ? noSeeds
              ? '没有种子。'
              : '空地，可以种植。'
            : ready
              ? '成熟，可以收获。'
              : `${rain ? '雨天自动浇水' : watered ? '今天已浇水' : '今天还没浇水'}${
                  fertilized ? ' · 今天已施肥' : ''
                } · 还需 ${crop.growth - plot.growth} 天`
          return (
            <div className="shop-row" key={index}>
              <div className="row-head">
                <span className="item-name">{crop ? crop.name : '空地'}</span>
                <span className={crop ? 'shop-price' : 'shop-stock'}>
                  {crop
                    ? ready
                      ? '可以收获'
                      : `生长 ${plot.growth} / ${crop.growth}`
                    : '可种植'}
                </span>
              </div>
              <div className="item-desc">{status}</div>
              <div className="row-head" style={{ flexWrap: 'wrap' }}>
                {!crop &&
                  GARDEN_CROP_ORDER.map((id) => {
                    const def = GARDEN_CROPS[id]
                    const count = data.inventory[def.seedId] ?? 0
                    if (count <= 0) return null
                    return (
                      <button
                        className="mini-btn"
                        key={id}
                        disabled={data.stamina < PLANT_STAMINA}
                        onClick={() => plantCrop(index, id)}
                      >
                        种{def.name}（{PLANT_MINUTES} 分钟 · 体力 -{PLANT_STAMINA}）
                      </button>
                    )
                  })}
                {!crop && noSeeds && <span className="hint">没有种子。</span>}
                {crop && ready && (
                  <button
                    className="mini-btn"
                    disabled={data.stamina < HARVEST_STAMINA}
                    onClick={() => harvestPlot(index)}
                  >
                    收获（{HARVEST_MINUTES} 分钟 · 体力 -{HARVEST_STAMINA} · {crop.name} ×
                    {crop.yield}）
                  </button>
                )}
                {crop && !ready && (
                  <>
                    <button
                      className="mini-btn"
                      disabled={rain || watered || data.stamina < WATER_STAMINA}
                      onClick={() => waterPlot(index)}
                    >
                      浇水（{WATER_MINUTES} 分钟 · 体力 -{WATER_STAMINA}）
                    </button>
                    <button
                      className="mini-btn"
                      disabled={
                        fertilized || fertilizer <= 0 || data.stamina < FERTILIZE_STAMINA
                      }
                      onClick={() => fertilizePlot(index)}
                    >
                      施肥（{FERTILIZE_MINUTES} 分钟 · 体力 -{FERTILIZE_STAMINA}）
                    </button>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="hint" style={{ marginTop: 10 }}>
        共 {GARDEN_PLOTS} 块地。雨天自动浇水；每块地每天最多施一次肥，+1 生长。
      </div>
    </ModalShell>
  )
}

function CookModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const cookSoup = useGame((s) => s.cookCabbageSoup)
  const cookJam = useGame((s) => s.cookLanfruitJam)
  const cabbages = data.inventory[CABBAGE_ID] ?? 0
  const soups = data.inventory[CABBAGE_SOUP_ID] ?? 0
  const lanfruits = data.inventory[LANFRUIT_ID] ?? 0
  const jams = data.inventory[LANFRUIT_JAM_ID] ?? 0
  const soupPossible = Math.floor(cabbages / 2)
  const jamPossible = lanfruits
  const soupStamina = soupPossible * COOK_STAMINA
  const jamStamina = jamPossible * JAM_STAMINA

  return (
    <ModalShell title="借灶做饭" onClose={() => setModal(null)}>
      <div className="hint">
        做好的食物放在背包，随时吃；不占食堂餐次。熟食不能出售。
      </div>
      <div className="hint">
        白菜 ×{cabbages} · 白菜汤 ×{soups} · 兰果 ×{lanfruits} · 兰果酱 ×{jams}
      </div>
      <div className="shop-list">
        <div className="shop-row">
          <div className="row-head">
            <span className="item-name">白菜汤</span>
            <span className="shop-price">体力 +20</span>
          </div>
          <div className="item-desc">白菜 ×2 → 白菜汤 ×1</div>
          <div className="item-desc">
            {COOK_MINUTES} 分钟 · 体力 -{COOK_STAMINA} · 不消耗食堂餐次
          </div>
          <div className="row-head" style={{ flexWrap: 'wrap' }}>
            <button
              className="mini-btn"
              disabled={cabbages < 2 || data.stamina < COOK_STAMINA}
              onClick={() => cookSoup(false)}
            >
              做一份（{COOK_MINUTES} 分钟 · 体力 -{COOK_STAMINA}）
            </button>
            <button
              className="mini-btn"
              disabled={soupPossible === 0 || data.stamina < soupStamina}
              onClick={() => cookSoup(true)}
            >
              {soupPossible === 0
                ? '全部做'
                : `全部做（${soupPossible} 份 · ${soupPossible * COOK_MINUTES} 分钟 · 体力 -${soupStamina}）`}
            </button>
          </div>
        </div>
        <div className="shop-row">
          <div className="row-head">
            <span className="item-name">兰果酱</span>
            <span className="shop-price">体力 +8 · 心情 +3</span>
          </div>
          <div className="item-desc">兰果 ×1 → 兰果酱 ×1</div>
          <div className="item-desc">
            {JAM_MINUTES} 分钟 · 体力 -{JAM_STAMINA} · 不消耗食堂餐次
          </div>
          <div className="row-head" style={{ flexWrap: 'wrap' }}>
            <button
              className="mini-btn"
              disabled={lanfruits < 1 || data.stamina < JAM_STAMINA}
              onClick={() => cookJam(false)}
            >
              做一罐（{JAM_MINUTES} 分钟 · 体力 -{JAM_STAMINA}）
            </button>
            <button
              className="mini-btn"
              disabled={jamPossible === 0 || data.stamina < jamStamina}
              onClick={() => cookJam(true)}
            >
              {jamPossible === 0
                ? '全部做'
                : `全部做（${jamPossible} 罐 · ${jamPossible * JAM_MINUTES} 分钟 · 体力 -${jamStamina}）`}
            </button>
          </div>
        </div>
      </div>
      {cabbages < 2 && (
        <div className="hint" style={{ marginTop: 10 }}>
          白菜不够，先去后院收菜。
        </div>
      )}
      {lanfruits < 1 && (
        <div className="hint" style={{ marginTop: 10 }}>
          兰果不够，先去后院收果。
        </div>
      )}
    </ModalShell>
  )
}

function BrewModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const brewPotion = useGame((s) => s.brewPotion)
  const alchemy = data.skills.alchemy

  return (
    <ModalShell title="炼药" onClose={() => setModal(null)}>
      <div className="hint">每次 30 分钟，体力 -2，精神 -1。失败会消耗全部材料。</div>
      <div className="shop-list">
        {RECIPES.map((recipe) => {
          const unlocked = recipeUnlocked(recipe, alchemy)
          const success = brewSuccessChance(recipe, alchemy)
          const fine = brewFineChance(recipe, alchemy)
          const enough = Object.entries(recipe.inputs).every(
            ([id, qty]) => (data.inventory[id] ?? 0) >= qty,
          )
          const inputText = Object.entries(recipe.inputs)
            .map(([id, qty]) => `${ITEMS[id]?.name ?? id} ×${qty}`)
            .join(' + ')
          return (
            <div className="shop-row" key={recipe.id}>
              <div className="row-head">
                <span className="item-name">{recipe.name}</span>
                <span className="shop-price">{recipe.level} 级</span>
                {!unlocked && (
                  <span className="shop-stock">累计炼药经验 {recipe.unlockExp} 解锁</span>
                )}
              </div>
              <div className="item-desc">{recipe.desc}</div>
              <div className="item-desc">材料：{inputText}</div>
              <div className="item-desc">
                成功率 {Math.round(success)}% · 精制率 {Math.round(fine)}%
                {unlocked && !enough ? ' · 材料不足' : ''}
              </div>
              {unlocked && (
                <div className="row-head">
                  <button
                    className="mini-btn"
                    disabled={!enough || data.stamina < 2 || data.spirit < 1}
                    onClick={() => brewPotion(recipe.id)}
                  >
                    炼 1 份
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </ModalShell>
  )
}

function WorkshopModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const rentBrewKit = useGame((s) => s.rentBrewKit)
  const learnAlchemy = useGame((s) => s.learnAlchemyAtWorkshop)
  const alchemy = data.skills.alchemy
  const kitDays = Math.max(0, data.workshop.brewKitUntilDay - data.day)
  const lessonDone = data.workshop.lessonDay === data.day

  return (
    <ModalShell title="工坊柜台" onClose={() => setModal(null)}>
      <div className="hint">师傅只接大单。基础的火候和顺序，由学徒长托比亚斯带你做。</div>
      <div className="shop-list">
        <div className="shop-row">
          <div className="row-head">
            <span className="item-name">租借炼药工具</span>
            <span className="shop-price">{WORKSHOP_RENT_COST} 铜</span>
          </div>
          <div className="item-desc">
            {WORKSHOP_RENT_DAYS} 天内可以在寝室炼药。
            {kitDays > 0 ? `当前还剩 ${kitDays} 天。` : '当前没有租借。'}
          </div>
          <div className="row-head">
            <button
              className="mini-btn"
              disabled={data.money < WORKSHOP_RENT_COST}
              onClick={rentBrewKit}
            >
              {kitDays > 0 ? `续租 ${WORKSHOP_RENT_DAYS} 天` : `租借 ${WORKSHOP_RENT_DAYS} 天`}
            </button>
          </div>
        </div>

        <div className="shop-row">
          <div className="row-head">
            <span className="item-name">向托比亚斯请教</span>
            <span className="shop-price">{WORKSHOP_LESSON_COST} 铜</span>
          </div>
          <div className="item-desc">
            {`${WORKSHOP_LESSON_MINUTES / 60} 小时，精神 -${WORKSHOP_LESSON_SPIRIT}，炼药经验 +${WORKSHOP_LESSON_EXP}。每天 1 次。当前炼药：${tierName(
              'alchemy',
              alchemy.tier,
            )} ${formatPercent(alchemy.tier, alchemy.exp)}。`}
          </div>
          <div className="row-head">
            <button
              className="mini-btn"
              disabled={lessonDone || data.money < WORKSHOP_LESSON_COST || data.spirit < WORKSHOP_LESSON_SPIRIT}
              onClick={learnAlchemy}
            >
              {lessonDone ? '今天已请教' : '请教 1 次'}
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}

function DrinkModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const orderDrink = useGame((s) => s.orderDrink)
  return (
    <ModalShell title="来一杯" onClose={() => setModal(null)}>
      <div className={`shop-money${data.money < 0 ? ' debt' : ''}`}>持有：{formatMoney(data.money)}</div>
      <p className="muted">酒馆里没有烈酒。格蕾塔也不会给喝醉的人再倒一杯。</p>
      <div className="drink-list">
        {DRINKS.map((drink) => {
          const effects = [
            drink.effect.mood ? `心情 +${drink.effect.mood}` : '',
            drink.effect.spirit ? `精神 +${drink.effect.spirit}` : '',
            drink.effect.stamina ? `体力 +${drink.effect.stamina}` : '',
          ].filter(Boolean).join(' · ')
          return (
            <button
              key={drink.id}
              className="drink-row"
              disabled={data.money < drink.price}
              onClick={() => orderDrink(drink.id)}
            >
              <span className="drink-name">{drink.name}</span>
              <span className="drink-desc">{drink.desc}</span>
              <span className="drink-meta">
                {drink.price} 铜 · {drink.minutes} 分钟 · {effects}
              </span>
            </button>
          )
        })}
      </div>
    </ModalShell>
  )
}

function CommissionSection() {
  const data = useGame((s) => s.data)
  const acceptCommission = useGame((s) => s.acceptCommission)
  const deliverCommission = useGame((s) => s.deliverCommission)
  const abandonCommission = useGame((s) => s.abandonCommission)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const accepted = data.commissions.accepted
    .map((entry) => ({ entry, def: commissionById(entry.id) }))
  const acceptedIds = new Set(accepted.map((row) => row.entry.id))
  const board = data.commissions.board
    .map((id) => commissionById(id))
    .filter((def): def is NonNullable<typeof def> => !!def)
  const full = data.commissions.accepted.length >= MAX_ACTIVE_COMMISSIONS

  const requirements = (def: NonNullable<ReturnType<typeof commissionById>>) => {
    if (def.objective.kind === 'hunt') {
      const enemy = ENEMIES[def.objective.enemyId]?.name ?? '目标'
      const have = data.inventory[def.objective.proof] ?? 0
      return (
        <>
          <span>讨伐 {enemy}</span>
          <span className={have >= 1 ? 'ok' : 'lack'}>
            {ITEMS[def.objective.proof]?.name ?? '凭证'} {have} / 1
          </span>
        </>
      )
    }
    return Object.entries(def.objective.items).map(([id, qty]) => {
      const have = data.inventory[id] ?? 0
      return (
        <span className={have >= qty ? 'ok' : 'lack'} key={id}>
          {ITEMS[id]?.name ?? id} {have} / {qty}
        </span>
      )
    })
  }

  const missing = (def: NonNullable<ReturnType<typeof commissionById>>) => {
    if (def.objective.kind === 'hunt') return (data.inventory[def.objective.proof] ?? 0) < 1
    return Object.entries(def.objective.items).some(
      ([id, qty]) => (data.inventory[id] ?? 0) < qty,
    )
  }

  return (
    <>
      <div className="commission-head">
        <span>已接 {data.commissions.accepted.length} / {MAX_ACTIVE_COMMISSIONS}</span>
        <span>下周一刷新</span>
      </div>
      <p className="hint">城内各处委托统一由商会受理；所有委托均在商会办事处交付。</p>

      {accepted.length > 0 && (
        <div className="commission-group">
          <div className="section-title">已接取</div>
          {accepted.map(({ entry, def }) => {
            if (!def) return null
            const remaining = Math.max(0, entry.expiresDay - data.day)
            const penalty = entry.acceptedDay === data.day ? 0 : 1
            return (
              <div className="shop-row" key={`accepted-${def.id}`}>
                <div className="row-head">
                  <span className="item-name">{def.name}</span>
                  <span className="shop-stock">剩余 {remaining} 天</span>
                </div>
                <div className="item-desc">{def.desc}</div>
                <div className="craft-mats">{requirements(def)}</div>
                {def.objective.kind === 'hunt' && (
                  <div className="hint">接取后到森林深处追踪目标。</div>
                )}
                <div className="commission-actions">
                  <button
                    className="mini-btn"
                    disabled={missing(def)}
                    onClick={() => deliverCommission(def.id)}
                  >
                    交付
                  </button>
                  {confirmId === def.id ? (
                    <>
                      <button
                        className="mini-btn danger"
                        onClick={() => {
                          abandonCommission(def.id)
                          setConfirmId(null)
                        }}
                      >
                        {penalty > 0 ? '确认放弃，名誉 -1' : '确认放弃'}
                      </button>
                      <button className="mini-btn" onClick={() => setConfirmId(null)}>
                        取消
                      </button>
                    </>
                  ) : (
                    <button className="mini-btn" onClick={() => setConfirmId(def.id)}>
                      放弃
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="commission-group">
        <div className="section-title">本周委托</div>
        {board.length === 0 && <p className="hint">这周没有新的委托。</p>}
        {board.map((def) => {
          if (acceptedIds.has(def.id)) return null
          const done = data.commissions.done.includes(def.id)
          const abandonedToday = data.commissions.abandoned[def.id] === data.day
          return (
            <div className="shop-row" key={def.id}>
              <div className="row-head">
                <span className="item-name">{def.name}</span>
                <span className="shop-price">{commissionPay(def, data.reputation)} 铜</span>
                <span className="shop-stock">名誉 +{def.reputation}</span>
                <span className="shop-stock">{def.days} 天</span>
              </div>
              <div className="item-desc">{def.desc}</div>
              <div className="craft-mats">{requirements(def)}</div>
              {def.elite && <div className="hint">精英讨伐，目标只在森林深处出没。</div>}
              {done ? (
                <div className="hint">本周已完成。</div>
              ) : abandonedToday ? (
                <div className="hint">今天刚放弃过，明天可以再接。</div>
              ) : (
                <div className="commission-actions">
                  <button
                    className="mini-btn"
                    disabled={full}
                    onClick={() => acceptCommission(def.id)}
                  >
                    接取
                  </button>
                  {full && <span className="hint">手上的委托已经够多了。</span>}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

function GuildBoardModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const acceptGuildJob = useGame((s) => s.acceptGuildJob)
  const [tab, setTab] = useState<'commission' | 'job' | 'escort'>('commission')
  const jobs = guildJobsForDay(data.day).filter((id) => id !== 'escort')
  const escort = guildEscortForDay(data.day)
  const allDone = jobs.every((id) => data.guild.done.includes(id))

  const jobRow = (id: string) => {
    const isEscort = id === 'escort'
    const def = isEscort ? null : GUILD_JOB_DEFS[id as keyof typeof GUILD_JOB_DEFS]
    const name = isEscort ? `护送货车 · ${escort.name}` : def?.name ?? id
    const minutes = isEscort ? escort.minutes : def?.minutes ?? 0
    const stamina = isEscort ? 12 : def?.stamina ?? 0
    const money = isEscort ? escort.money : def?.money ?? 0
    const done = data.guild.done.includes(id)
    const accepted = data.guild.accepted.includes(id)
    return (
      <div className="guild-job" key={id}>
        <div className="row-head">
          <span className="item-name">{name}</span>
          <span className="shop-price">{money} 铜</span>
        </div>
        <div className="item-desc">
          {minutes} 分钟 · 体力 -{stamina}
          {isEscort ? ' · 途中可能遭遇战斗' : ''}
        </div>
        {done ? (
          <div className="hint">已完成</div>
        ) : accepted ? (
          <div className="hint">
            {isEscort ? '已接取 · 去城门开始护送' : '已接取'}
          </div>
        ) : (
          <button className="mini-btn" onClick={() => acceptGuildJob(id)}>
            接取
          </button>
        )}
      </div>
    )
  }

  return (
    <ModalShell title="商会委托板" wide onClose={() => setModal(null)}>
      <div className="shop-tabs">
        <button className={tab === 'commission' ? 'on' : ''} onClick={() => setTab('commission')}>
          悬赏
        </button>
        <button className={tab === 'job' ? 'on' : ''} onClick={() => setTab('job')}>
          帮工
        </button>
        <button className={tab === 'escort' ? 'on' : ''} onClick={() => setTab('escort')}>
          护送
        </button>
      </div>
      {tab === 'commission' && <CommissionSection />}
      {tab === 'job' &&
        (allDone ? (
          <p className="package-text">本周帮工已经全部完成。</p>
        ) : (
          <div className="guild-list">{jobs.map(jobRow)}</div>
        ))}
      {tab === 'escort' && <div className="guild-list">{jobRow('escort')}</div>}
    </ModalShell>
  )
}

function CommissionsModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const accepted = data.commissions.accepted
    .map((entry) => ({ entry, def: commissionById(entry.id) }))
    .sort((a, b) => a.entry.expiresDay - b.entry.expiresDay)

  return (
    <ModalShell title="委托" wide onClose={() => setModal(null)}>
      {accepted.length === 0 ? (
        <p className="hint">现在没有在手的委托。</p>
      ) : (
        <div className="commission-list">
          {accepted.map(({ entry, def }) => {
            if (!def) return null
            const remaining = Math.max(0, entry.expiresDay - data.day)
            return (
              <div className="shop-row" key={def.id}>
                <div className="row-head">
                  <span className="item-name">{def.name}</span>
                  <span className="shop-stock">剩余 {remaining} 天</span>
                </div>
                <div className="item-desc">{def.desc}</div>
              </div>
            )
          })}
        </div>
      )}
      <p className="hint">所有委托均在商会办事处交付。</p>
    </ModalShell>
  )
}

function BestiaryModal() {
  const data = useGame((s) => s.data)
  const player = useGame((s) => s.player)
  const setModal = useGame((s) => s.setModal)
  const seen = new Set(data.bestiarySeen ?? [])
  const count = BESTIARY_GROUPS.reduce(
    (total, group) => total + group.enemyIds.filter((id) => seen.has(id)).length,
    0,
  )

  return (
    <ModalShell title="图鉴" wide onClose={() => setModal(null)}>
      <div className="bestiary-subtitle">个人记录</div>
      <div className="bestiary-count">
        已记录 {count} / {BESTIARY_TOTAL}
      </div>
      <div className="bestiary-groups">
        {BESTIARY_GROUPS.map((group) => (
          <div className="bestiary-group" key={group.id}>
            <div className="bestiary-group-title">{group.label}</div>
            <div className="bestiary-list">
              {group.enemyIds.map((id) => {
                const enemy = ENEMIES[id]
                if (!enemy) return null
                const known = seen.has(id)
                return (
                  <div className={`bestiary-card${known ? '' : ' locked'}`} key={id}>
                    {known ? (
                      <>
                        <div className="bestiary-card-head">
                          <span className="item-name">{enemy.name}</span>
                          <span className="shop-stock">
                            {enemy.element === 'magic' ? '法术' : '物理'}
                          </span>
                        </div>
                        {enemy.bestiaryRecord && (
                          <div className="bestiary-record">
                            {enemy.bestiaryRecord.grade && (
                              <span>标准分类：{enemy.bestiaryRecord.grade}</span>
                            )}
                            {enemy.bestiaryRecord.composition && (
                              <span>构成：{enemy.bestiaryRecord.composition}</span>
                            )}
                            {enemy.bestiaryRecord.source && (
                              <span>来源：{enemy.bestiaryRecord.source}</span>
                            )}
                          </div>
                        )}
                        <div className="item-desc">{enemy.desc}</div>
                        <div className="bestiary-stats">
                          <span>生命 {enemy.hp}</span>
                          <span>攻击 {enemy.attack}</span>
                          <span>物防 {enemy.defense}</span>
                          <span>法抗 {enemy.resist}</span>
                          <span>速度 {enemy.speed.toFixed(1)}</span>
                          <span>经验 {enemy.expValue}</span>
                        </div>
                        {enemy.traits?.length ? (
                          <div className="bestiary-traits">
                            {enemy.traits.map((trait) => (
                              <span key={trait.name}>
                                {trait.name}：{trait.desc}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <div className="bestiary-card-head">
                          <span className="item-name">???</span>
                          <span className="shop-stock">{group.label}</span>
                        </div>
                        <div className="item-desc">尚未遭遇。</div>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="bestiary-footer">
        按学院标准术语整理 · 记录者：{player.name} · 数值为交手后的估算
      </div>
    </ModalShell>
  )
}

function EscortView() {
  const data = useGame((s) => s.data)
  const message = useGame((s) => s.message)
  const setModal = useGame((s) => s.setModal)
  const escortContinue = useGame((s) => s.escortContinue)
  const escortArrive = useGame((s) => s.escortArrive)
  const escortAbort = useGame((s) => s.escortAbort)
  const escort = data.guild.escort
  if (!escort) return null
  const dest = getLocation(escort.destination)
  const def = GUILD_ESCORTS.find((x) => x.destination === escort.destination)
  const arrived = escort.segment >= escort.totalSegments

  return (
    <div className="escort-view">
      <div className="section-title">护送途中</div>
      <p className="package-text">目的地：{dest.name}</p>
      <p className="package-text">
        第 {escort.segment} / {escort.totalSegments} 段
      </p>
      <p className="package-text">
        货物状态：{escort.goodsDamaged ? '受损' : '完好'}
      </p>
      {message && <p className="hint">{message}</p>}
      <div className="actions">
        {arrived ? (
          <ActionBtn onClick={escortArrive} label="到达目的地" cost="—" />
        ) : (
          <ActionBtn onClick={escortContinue} label="继续赶路" cost="30 分钟" />
        )}
        <ActionBtn onClick={() => setModal('inventory')} label="使用物品" cost="—" />
        <ActionBtn onClick={escortAbort} label="中断护送" cost="回城门" />
      </div>
      <p className="hint">
        {def ? `${def.name} · 基础报酬 ${def.money} 铜` : ''}
      </p>
    </div>
  )
}

function WestBoardModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const acceptWestCommission = useGame((s) => s.acceptWestCommission)
  const period = supportPeriodAt(data.day)
  const next = nextSupportPeriod(data.day)
  const repairKeys = ['wall', 'ditch', 'lamp'] as const
  const repairAccepted = data.west.accepted.find(
    (id) => id === 'maintenance' || repairKeys.includes(id as (typeof repairKeys)[number]),
  )
  const repairDone = data.west.done.find(
    (id) => id === 'maintenance' || repairKeys.includes(id as (typeof repairKeys)[number]),
  )
  const availableProjects = repairKeys.filter(
    (key) => (data.west.projects[key] ?? 0) < WEST_PROJECT_MAX,
  )

  const commissionRow = (id: string) => {
    const def = WEST_COMMISSIONS[id]
    if (!def) return null
    const costText = `${def.minutes} 分钟 · 体力 -${def.stamina} · ${
      data.west.stage === 0 ? `+${def.construction} 建设值 · ` : ''
    }+${def.points} 支援点`
    if (data.west.done.includes(id)) {
      return <div className="hint" key={id}>已完成：{def.name}</div>
    }
    if (data.west.accepted.includes(id)) {
      return <div className="hint" key={id}>已接取：{def.name}</div>
    }
    return (
      <button className="choice-btn" key={id} onClick={() => acceptWestCommission(id)}>
        {def.name}
        <small>{costText}</small>
      </button>
    )
  }

  return (
    <ModalShell title="委托板" onClose={() => setModal(null)}>
      {!period ? (
        <>
          <p className="package-text">公告板上没有新的委托。</p>
          {next && <p className="hint">下次支援：{next.label}</p>}
        </>
      ) : (
        <>
          <p className="package-text">
            {period.label} · 第 {Math.min(data.west.setIndex + 1, period.maxSets)} / {period.maxSets} 组
          </p>
          {data.west.setIndex >= period.maxSets ? (
            <p className="hint">本月委托已经全部完成。</p>
          ) : (
            <>
              <div className="section-title">修复工程</div>
              {data.west.stage >= 1 ? (
                repairDone ? (
                  <div className="hint">已完成：日常维护</div>
                ) : repairAccepted ? (
                  <div className="hint">已接取：日常维护</div>
                ) : (
                  <button
                    className="choice-btn"
                    onClick={() => acceptWestCommission('maintenance')}
                  >
                    日常维护
                    <small>
                      {WEST_COMMISSIONS.maintenance.minutes} 分钟 · 体力 -
                      {WEST_COMMISSIONS.maintenance.stamina} · +
                      {WEST_COMMISSIONS.maintenance.points} 支援点
                    </small>
                  </button>
                )
              ) : repairDone ? (
                <div className="hint">已完成：{WEST_COMMISSIONS[repairDone]?.name ?? '修复工程'}</div>
              ) : repairAccepted ? (
                <div className="hint">已接取：{WEST_COMMISSIONS[repairAccepted]?.name ?? '修复工程'}</div>
              ) : availableProjects.length === 0 ? (
                <div className="hint">主项目已经全部完成。</div>
              ) : (
                <div className="choice-list">
                  {availableProjects.map((key) => commissionRow(key))}
                </div>
              )}
              <div className="section-title">其他委托</div>
              <div className="choice-list">
                {commissionRow('patrol')}
                {commissionRow('care')}
              </div>
              <p className="hint">镇里的零碎活可以直接做。</p>
            </>
          )}
        </>
      )}
    </ModalShell>
  )
}

function WestRecordModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  return (
    <ModalShell title="工程记录" onClose={() => setModal(null)}>
      <p className="package-text">
        阶段：{data.west.stage >= 1 ? '勉强维持' : '破败'}
      </p>
      <p className="package-text">
        建设值：{Math.floor(data.west.construction)} / {WEST_CONSTRUCTION_MAX}
      </p>
      <p className="package-text">支援点：{data.west.points}</p>
      {data.west.stage >= 1 ? (
        <p className="hint">镇子暂时不再继续坏下去。后续工程待第三学年。</p>
      ) : (
        <p className="hint">项目进度看地点描述。</p>
      )}
    </ModalShell>
  )
}

function AcademyBoardModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const year = currentYear(data.day)
  const examDay = isExamDay(data.day)
  const construction = isConstructionWeek(data.day)
  const classDay = isClassDay(data.day)
  const holiday = semesterState(data.day) === 'summer' || semesterState(data.day) === 'winter'
  const period = supportPeriodAt(data.day)
  const next = nextSupportPeriod(data.day)
  const examTotal = nextExamTotal(data.day, data.minutes)
  const examDays = examTotal === null ? null : daysUntil(examTotal, data.day, data.minutes)
  const courses = coursesForYear(year)

  return (
    <ModalShell title="学院告示板" onClose={() => setModal(null)}>
      <div className="section-title">今日课程</div>
      {examDay ? (
        <p className="hint">今日月考，课程暂停。</p>
      ) : holiday ? (
        <p className="hint">假期无课。</p>
      ) : construction ? (
        <p className="hint">本周建设周，停课。</p>
      ) : !classDay ? (
        <p className="hint">今日无课。</p>
      ) : (
        <div className="board-lines">
          {courses.map((course) => (
            <div className="board-line" key={course.id}>
              <span>
                {formatTime(course.start)}–{formatTime(course.end)}
              </span>
              <span>{course.name}</span>
              <span className="muted">{getLocation(courseLocationOn(course, data.day)).name}</span>
            </div>
          ))}
        </div>
      )}

      {year === 1 && data.day <= CHANGMING_DAY && (
        <>
          <div className="section-title">长明夜</div>
          <p className="package-text">
            {formatDate(CHANGMING_DAY)} · {formatTime(CHANGMING_START_MINUTES)} · 学院前庭
          </p>
          <div className="board-lines">
            {CHANGMING_ROLES.map((role) => (
              <div className="board-line" key={role}>
                <span>{CHANGMING_ROLE_LABEL[role]}</span>
                <span className="muted">{CHANGMING_ROLE_ROOM_LABEL[role]}</span>
              </div>
            ))}
          </div>
          <p className="hint">
            准备需 1 小时，最晚在长明夜当天 17:00 前完成。之后还能再花 30 分钟练一次。
          </p>
          {data.changming.done ||
          (data.day === CHANGMING_DAY && data.minutes >= CHANGMING_END_MINUTES) ? (
            <p className="hint">长明夜已经结束。</p>
          ) : data.changming.role ? (
            <p className="hint">
              你已选定：{CHANGMING_ROLE_LABEL[data.changming.role]}。角色确认后不能更改。
            </p>
          ) : data.day === CHANGMING_DAY && data.minutes >= CHANGMING_PREP_DEADLINE ? (
            <p className="hint">准备已经结束。今晚 18:00 到学院前庭。</p>
          ) : (
            <p className="hint">到对应地点开始准备。角色确认后不能更改。</p>
          )}
        </>
      )}

      {year >= 2 && (
        <>
          <div className="section-title">本周支援</div>
          {period ? (
            <>
              <p className="package-text">{period.label}</p>
              <p className="hint">镇口委托板已更新。</p>
            </>
          ) : (
            <>
              <p className="hint">本周无支援安排。</p>
              {next && <p className="hint">下次支援：{next.label}</p>}
            </>
          )}
        </>
      )}

      <div className="section-title">学期与考核</div>
      <p className="package-text">{semesterLabel(data.day)}</p>
      <p className="hint">
        距离下一次考试：
        {examDays === null ? '本学期已结束' : examDays === 0 ? '今天' : `${examDays} 天`}
      </p>
    </ModalShell>
  )
}

function ExamModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const examCourseId = useGame((s) => s.examCourseId)
  const takeExam = useGame((s) => s.takeExam)
  const [step, setStep] = useState<'pre' | 'during'>('pre')
  const [prep, setPrep] = useState(false)
  const year = currentYear(data.day)
  const course = examCourseId
    ? examCoursesForYear(year).find((c) => c.id === examCourseId)
    : undefined
  if (!course) return null
  const physical = course.kind === 'physical'
  const intro = physical
    ? '演武场清空了，格里高利把木桩摆成一排。'
    : course.id === 'y1_nature' || course.id === 'y2_advanced_nature'
      ? '讲堂里比平时安静。阿尔文站在窗边，看着你们低头答题。'
      : course.id === 'y1_literature' || course.id === 'y2_history'
        ? '伊莲娜把试卷一份份发下去，教室里很安静。'
        : course.id === 'y2_course_4'
          ? '讲堂里摆着几盆药草。赛拉·莫恩站在讲台边，手里拿着一份名单。'
          : '长桌上摆着试卷，窗外的光落在纸边。'
  const canPrep = physical ? data.stamina >= 2 : data.spirit >= 1
  const duration = course.end - course.start
  const durationText = (m: number) => (m % 60 === 0 ? `${m / 60} 小时` : `${m} 分钟`)

  return (
    <ModalShell title={`${course.name} · 考试`} onClose={() => setModal(null)}>
      {step === 'pre' ? (
        <>
          <p className="package-text">{intro}</p>
          <div className="choice-list">
            <button
              className="choice-btn"
              disabled={!canPrep}
              onClick={() => {
                setPrep(true)
                setStep('during')
              }}
            >
              {physical ? '热身' : '翻一遍笔记'}
              <small>
                {physical
                  ? '多花 30 分钟 · 体力 -2 · 本门判定 +0.5'
                  : '多花 30 分钟 · 精神 -1 · 本门判定 +0.5'}
              </small>
            </button>
            <button
              className="choice-btn"
              onClick={() => {
                setPrep(false)
                setStep('during')
              }}
            >
              {physical ? '直接上场' : '直接进考场'}
              <small>不额外消耗 · 正常判定</small>
            </button>
          </div>
          {!canPrep && (
            <p className="hint">
              {physical ? '体力不足，无法热身。' : '精神不足，无法翻笔记。'}
            </p>
          )}
        </>
      ) : (
        <>
          <p className="package-text">{physical ? '考核开始。' : '考试开始。'}</p>
          <div className="choice-list">
            <button
              className="choice-btn"
              onClick={() => takeExam(course.id, prep, false)}
            >
              {physical ? '正常完成' : '正常作答'}
              <small>{durationText(duration)} · 正常判定</small>
            </button>
            <button
              className="choice-btn"
              onClick={() => takeExam(course.id, prep, true)}
            >
              {physical ? '提前收手' : '提前交卷'}
              <small>{durationText(Math.round(duration / 2))} · 本门判定 -1</small>
            </button>
          </div>
        </>
      )}
    </ModalShell>
  )
}

function ExamHandoffModal() {
  const data = useGame((s) => s.data)
  const activePackageId = useGame((s) => s.activePackageId)
  const receiveExamPackage = useGame((s) => s.receiveExamPackage)
  const pkg = data.examPackages.find((p) => p.id === activePackageId)
  if (!pkg) return null
  return (
    <ModalShell title="诺拉" onClose={() => receiveExamPackage(pkg.id)}>
      <p className="package-text">
        诺拉叫住你，把一个用牛皮纸包着的小包裹递过来。
      </p>
      <p className="package-text">“学院寄来的，写着你的名字。”</p>
      <p className="package-text">
        细绳捆得很整齐，封口压着学院的蜡印。
      </p>
      <button className="primary-btn" onClick={() => receiveExamPackage(pkg.id)}>
        收下
      </button>
    </ModalShell>
  )
}

function ExamOpenModal() {
  const data = useGame((s) => s.data)
  const activePackageId = useGame((s) => s.activePackageId)
  const closeExamPackage = useGame((s) => s.closeExamPackage)
  const pkg = data.examPackages.find((p) => p.id === activePackageId)
  if (!pkg) return null

  if (pkg.kind === 'monthly') {
    const courses = examCoursesForYear(currentYear(pkg.day))
    const rows = courses.map((course) => ({
      course,
      result: pkg.results[course.id] ?? 'absent',
    }))
    const allPass = rows.every((r) => r.result === 'pass')
    return (
      <ModalShell
        title={`成绩单 · ${formatMonthDay(pkg.day).split(' · ')[0]}`}
        onClose={closeExamPackage}
      >
        <div className="report-list">
          {rows.map(({ course, result }) => (
            <div className="report-row" key={course.id}>
              <span className="report-name">{course.name}</span>
              <span
                className={`report-status ${result === 'pass' ? 'pass' : 'fail'}`}
              >
                {result === 'pass' ? '通过' : result === 'absent' ? '缺考' : '不及格'}
              </span>
            </div>
          ))}
        </div>
        <p className="report-result">
          {allPass
            ? '你把成绩单折好，放回纸袋里。'
            : '你把成绩单折好，坐在床边看了一会儿窗外。'}
        </p>
        <button className="primary-btn" onClick={closeExamPackage}>
          继续
        </button>
      </ModalShell>
    )
  }

  const year = pkg.year ?? 1
  const semester = pkg.semester ?? 1
  const threshold = examThresholdForDay(semesterLastExamDay(year, semester))
  const courses = coursesForYear(year)
  const rows = courses.map((course) => {
    const value = data.courseMastery[course.id] ?? 0
    return { course, value, pass: value >= threshold }
  })
  const allPass = rows.every((r) => r.pass)
  return (
    <ModalShell
      title={`${yearLabel(year)} · ${semester === 1 ? '第一学期' : '第二学期'}成绩单`}
      onClose={closeExamPackage}
    >
      <div className="report-list">
        {rows.map(({ course, value, pass }) => (
          <div className="report-row" key={course.id}>
            <span className="report-name">{course.name}</span>
            <span className="report-value">掌握度 {Math.floor(value)}</span>
            <span className={`report-status ${pass ? 'pass' : 'fail'}`}>
              {pass ? '及格' : '不及格'}
            </span>
          </div>
        ))}
      </div>
      <p className="report-result">{allPass ? '全部及格。' : '有课程未及格。'}</p>
      <button className="primary-btn" onClick={closeExamPackage}>
        继续
      </button>
    </ModalShell>
  )
}

function EventPickerModal() {
  const data = useGame((s) => s.data)
  const setModal = useGame((s) => s.setModal)
  const debugEvent = useGame((s) => s.debugEvent)
  const [filter, setFilter] = useState<'all' | 'npc'>('all')
  const filtered = EVENTS.filter((e) => filter === 'all' || !!e.requires?.npc)

  const triggerLabel = (event: (typeof EVENTS)[number]) => {
    if (event.trigger.type === 'enter') return '进入地点'
    const labels: Record<string, string> = {
      class: '上课结束',
      study: '自习结束',
      practice: '练习结束',
      work: '打工结束',
      pray: '祷告结束',
      eat: '吃饭结束',
      backyard: '帮后院结束',
    }
    const base = labels[event.trigger.action] ?? '行动结束'
    if (event.trigger.type === 'after' && event.trigger.action === 'class') {
      const course = courseById(event.trigger.courseId)
      return `${base} · ${course?.name ?? event.trigger.courseId}`
    }
    return base
  }

  const groups = LOCATIONS.map((loc) => ({
    loc,
    events: filtered.filter((e) => e.locations[0] === loc.id),
  })).filter((g) => g.events.length > 0)

  return (
    <ModalShell title="事件调试" wide onClose={() => setModal(null)}>
      <div className="event-picker-tabs">
        <button
          className={`event-picker-tab ${filter === 'all' ? 'on' : ''}`}
          onClick={() => setFilter('all')}
        >
          全部
        </button>
        <button
          className={`event-picker-tab ${filter === 'npc' ? 'on' : ''}`}
          onClick={() => setFilter('npc')}
        >
          NPC 线
        </button>
      </div>
      <div className="event-picker-list">
        {groups.map((group) => (
          <div className="event-group" key={group.loc.id}>
            <div className="event-group-title">
              {group.loc.kind === 'room' && group.loc.parent
                ? `${getLocation(group.loc.parent).name} · ${group.loc.name}`
                : group.loc.name}
            </div>
            {group.events.map((event) => {
              const seen = data.events.seen.includes(event.id)
              const locations = event.locations
                .map((id) => getLocation(id).name)
                .join(' / ')
              const times = event.mealWindows
                ? `用餐时段：${event.mealWindows.join(' / ')}`
                : event.timeRanges
                  ? event.timeRanges
                      .map(([start, end]) => `${formatTime(start)}–${formatTime(end)}`)
                      .join('，')
                  : '全天'
              const days =
                event.days === 'workday' ? '工作日' : event.days === 'weekend' ? '周末' : '每天'
              return (
                <button className="event-pick-row" key={event.id} onClick={() => debugEvent(event.id)}>
                  <div className="event-pick-head">
                    <span className="event-pick-title">{event.title}</span>
                    {seen && <span className="event-seen">已触发</span>}
                  </div>
                  <div className="event-pick-meta">
                    {triggerLabel(event)} · {locations} · {days} {times}
                  </div>
                  <div className="event-pick-id">{event.id}</div>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </ModalShell>
  )
}

function DebugModal() {
  const setModal = useGame((s) => s.setModal)
  const money = useGame((s) => s.debugMoney)
  const exp = useGame((s) => s.debugExp)
  const hour = useGame((s) => s.debugHour)
  const day = useGame((s) => s.debugDay)
  const birthday = useGame((s) => s.debugBirthday)
  const spell = useGame((s) => s.debugSpell)
  const heal = useGame((s) => s.debugHeal)
  const reset = useGame((s) => s.resetGame)
  const [contentIssues, setContentIssues] = useState<ContentIssue[] | null>(null)
  const [checking, setChecking] = useState(false)
  const errors = contentIssues?.filter((i) => i.level === 'error').length ?? 0
  const warnings = contentIssues?.filter((i) => i.level === 'warning').length ?? 0
  const runContentCheck = async () => {
    setChecking(true)
    try {
      const { validateContent } = await import('./game/content/validate')
      setContentIssues(validateContent())
    } finally {
      setChecking(false)
    }
  }
  return (
    <ModalShell title="调试" onClose={() => setModal(null)}>
      <p className="hint">“选择事件…”会忽略地点、时间、好感与一次性记录。</p>
      <div className="btn-grid">
        <button className="choice-btn" onClick={money}>金钱 +100</button>
        <button className="choice-btn" onClick={exp}>全技能经验 +50</button>
        <button className="choice-btn" onClick={hour}>时间 +1 小时</button>
        <button className="choice-btn" onClick={day}>跳到第二天早上</button>
        <button className="choice-btn" onClick={birthday}>跳到生日当天</button>
        <button className="choice-btn" onClick={spell}>学会火球术</button>
        <button className="choice-btn" onClick={heal}>生命回满</button>
        <button className="choice-btn" onClick={() => setModal('eventPicker')}>选择事件…</button>
        <button className="choice-btn" onClick={runContentCheck} disabled={checking}>
          {checking ? '内容检查中…' : '内容自检（开发）'}
        </button>
        <button className="choice-btn danger" onClick={reset}>回到标题</button>
      </div>
      {contentIssues && (
        <div className="content-check">
          <p className="hint">
            {contentIssues.length === 0
              ? '内容自检通过：0 错误 / 0 警告'
              : `内容自检：${errors} 错误 / ${warnings} 警告`}
          </p>
          {contentIssues.map((issue, index) => (
            <div key={`${issue.area}-${index}`} className={`content-issue ${issue.level}`}>
              <span>{issue.level === 'error' ? 'ERROR' : 'WARN'}</span> [{issue.area}] {issue.message}
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  )
}
