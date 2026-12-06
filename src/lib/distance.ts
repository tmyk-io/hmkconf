/*
 * This program is free software: you can redistribute it and/or modify it under
 * the terms of the GNU General Public License as published by the Free Software
 * Foundation, either version 3 of the License, or (at your option) any later
 * version.
 *
 * This program is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the GNU General Public License for more
 * details.
 *
 * You should have received a copy of the GNU General Public License along with
 * this program. If not, see <https://www.gnu.org/licenses/>.
 */

import { HMK_MAX_DISTANCE, HMK_MIN_DISTANCE } from "./libhmk"

export const SWITCH_DISTANCE_UNIT = 80

const DEFAULT_SWITCH_TRAVEL_MM = 4
// The configurator shows one keyboard at a time and sets this when it mounts.
let switchTravelMm = DEFAULT_SWITCH_TRAVEL_MM

export function setSwitchTravel(travelMm: number) {
  switchTravelMm = travelMm
}

export function unitToDistance(v: number) {
  return Math.max(
    HMK_MIN_DISTANCE,
    Math.round((v * HMK_MAX_DISTANCE) / SWITCH_DISTANCE_UNIT),
  )
}

export function distanceToUnit(v: number) {
  return Math.round((v * SWITCH_DISTANCE_UNIT) / HMK_MAX_DISTANCE)
}

export function displayUnitDistance(v: number, decimal = 2) {
  return ((v * switchTravelMm) / SWITCH_DISTANCE_UNIT).toFixed(decimal)
}

export function displayDistance(v: number, decimal = 2) {
  return displayUnitDistance(distanceToUnit(v), decimal)
}
