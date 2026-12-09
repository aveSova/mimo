import { ref } from 'vue'

/**
 * Реактивное состояние каркаса панели «Haven».
 * Источник текстов и пунктов: AGENTS.md (ТЗ), п. 2 «Каркас экрана», п. 6 «Тексты».
 * Состояние хранится на уровне модуля (singleton), чтобы сайдбар,
 * таб-бар и view-компоненты работали с одним и тем же значением.
 */

/** Пункты навигации: ТЗ п. 2.1 (сайдбар) и п. 2.3 (таб-бар) — одинаковый набор и порядок. */
export const NAV_ITEMS = [
  { id: 'rooms', label: 'Rooms', icon: 'home' },
  { id: 'lighting', label: 'Lighting', icon: 'bulb' },
  { id: 'climate', label: 'Climate', icon: 'thermometer' },
  { id: 'security', label: 'Security', icon: 'shield' },
  { id: 'media', label: 'Media', icon: 'speaker' },
  { id: 'energy', label: 'Energy', icon: 'bolt' },
]

/** Чипы-сценарии: ТЗ п. 2.2 — «At home» активный, далее «Away mode», «Good night». */
export const SCENARIOS = ['At home', 'Away mode', 'Good night']

/** Комнаты: ТЗ п. 6 — Living room, Kitchen, Bedroom, Workspace, All rooms. */
export const ROOMS = ['Living room', 'Kitchen', 'Bedroom', 'Workspace', 'All rooms']

/** Активный пункт навигации (ТЗ 2.1: по умолчанию Rooms). */
export const activeNavId = ref('rooms')

/** Активный сценарий (ТЗ 2.2: по умолчанию «At home»). */
export const activeScenario = ref('At home')

/** Активная комната (ТЗ 2.2: по умолчанию Living room). */
export const activeRoom = ref('Living room')

/** Состояние устройств (ТЗ 3.7/3.8) — общий стейт для карточек и «All off» (ТЗ 4.8). */
export const floorLampOn = ref(true)
export const ambientLightOn = ref(false)

/**
 * Композабль каркаса: чтение и изменение активных состояний.
 * @returns {{
 *   NAV_ITEMS: typeof NAV_ITEMS,
 *   SCENARIOS: typeof SCENARIOS,
 *   ROOMS: typeof ROOMS,
 *   activeNavId: import('vue').Ref<string>,
 *   activeScenario: import('vue').Ref<string>,
 *   activeRoom: import('vue').Ref<string>,
 *   floorLampOn: import('vue').Ref<boolean>,
 *   ambientLightOn: import('vue').Ref<boolean>,
 *   selectNav: (id: string) => void,
 *   selectScenario: (name: string) => void,
 *   selectRoom: (name: string) => void,
 *   allDevicesOff: () => void,
 * }}
 */
export function useHavenState() {
  function selectNav(id) {
    activeNavId.value = id
  }

  function selectScenario(name) {
    activeScenario.value = name
  }

  function selectRoom(name) {
    activeRoom.value = name
  }

  /** ТЗ 4.8: «All off» — выключает устройства комнаты */
  function allDevicesOff() {
    floorLampOn.value = false
    ambientLightOn.value = false
  }

  return {
    NAV_ITEMS,
    SCENARIOS,
    ROOMS,
    activeNavId,
    activeScenario,
    activeRoom,
    floorLampOn,
    ambientLightOn,
    selectNav,
    selectScenario,
    selectRoom,
    allDevicesOff,
  }
}
