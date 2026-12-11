import { computeAttackLungeOffset, computeDaggerSlashAngle, computeSpearThrustTranslation, GAME_WEAPON_CONFIG } from '../content/weaponConstants.ts'

interface WeaponPoseState {
  attackElapsedMs?: unknown
  attackDurationMs?: unknown
  weaponAttackDistance?: unknown
}

/** One clock for the body, hand socket, blade rotation and attack effects. */
export function heldAttackPose(
  weapon: WeaponPoseState,
  kind: unknown,
  fallbackAge: number | undefined,
  fallbackDuration: number,
  left: boolean,
) {
  const duration = typeof weapon.attackDurationMs === 'number'
    ? weapon.attackDurationMs : fallbackDuration
  const elapsed = typeof weapon.attackDurationMs === 'number'
    ? (typeof weapon.attackElapsedMs === 'number' ? weapon.attackElapsedMs : 0) : fallbackAge
  const active = elapsed !== undefined && elapsed >= 0 && elapsed < duration
  const age = active ? elapsed : 0
  const direction = left ? -1 : 1
  const distance = typeof weapon.weaponAttackDistance === 'number'
    ? weapon.weaponAttackDistance : GAME_WEAPON_CONFIG.attackDistance
  return {
    active,
    progress: active ? age / duration : 0,
    // A thrust carries the body and grip together; the blade cannot leave the hand.
    lunge: !active ? 0 : kind === 'spear'
      ? direction * computeSpearThrustTranslation(age, duration, distance)
      : computeAttackLungeOffset(age, duration, left),
    angle: active && kind !== 'spear' ? computeDaggerSlashAngle(age, duration, left) : 0,
  }
}

/** Hand socket offsets for the existing 32px guard strike/recovery frames. */
export function guardHandOffset(progress: number, width: number, height: number, left: boolean) {
  const strike = progress < 0.46
  return { x: (strike ? 6 : 0) * width / 32 * (left ? -1 : 1), y: (strike ? -3 : -1) * height / 32 }
}
