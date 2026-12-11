import { describe, expect, it } from 'vitest'
import { heldAttackPose, guardHandOffset } from './heldAttackPose.ts'

describe('held attack pose', () => {
  const weapon = { attackElapsedMs: 80, attackDurationMs: 200, weaponAttackDistance: 30 }
  it('mirrors dagger rotation and body movement but keeps a spear horizontal', () => {
    const right = heldAttackPose(weapon, undefined, 0, 240, false)
    const left = heldAttackPose(weapon, undefined, 0, 240, true)
    expect(right.active).toBe(true)
    expect(right.angle).not.toBe(0)
    expect(left.angle).toBe(-right.angle)
    expect(left.lunge).toBe(-right.lunge)
    const spear = heldAttackPose(weapon, 'spear', 0, 240, false)
    expect(spear.angle).toBe(0)
    expect(spear.lunge).toBeGreaterThan(0)
  })
  it('does not replay a completed weapon animation from lingering combat feedback', () => {
    const pose = heldAttackPose({ attackDurationMs: 0, attackElapsedMs: 0 }, undefined, 180, 240, false)
    expect(pose.active).toBe(false)
    expect(pose.lunge).toBe(0)
    expect(pose.angle).toBe(0)
  })
  it('uses feedback only when the weapon has no animation clock', () => {
    expect(heldAttackPose({}, undefined, 80, 240, false).active).toBe(true)
    expect(heldAttackPose({}, undefined, undefined, 240, false).active).toBe(false)
  })
  it('scales and mirrors guard hand offsets with the character', () => {
    const right = guardHandOffset(0.2, 32, 32, false)
    const left = guardHandOffset(0.2, 64, 64, true)
    expect(left.x).toBe(-right.x * 2)
    expect(left.y).toBe(right.y * 2)
  })
})
