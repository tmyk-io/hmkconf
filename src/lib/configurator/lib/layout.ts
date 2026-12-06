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

import {
  CombineIcon,
  CrosshairIcon,
  Gamepad2Icon,
  GaugeIcon,
  Grid2x2Icon,
  PencilIcon,
  SettingsIcon,
  SquareChevronUpIcon,
} from "@lucide/svelte"
import type { MessageKey } from "$lib/i18n"
import type { Feature } from "$lib/libhmk"
import type { Component } from "svelte"
import type { ConfiguratorTabs } from "../context.svelte"

export const MIN_WINDOW_WIDTH = 1024
export const MIN_WINDOW_HEIGHT = 768

export type SidebarTabGroup = {
  groupKey: MessageKey
  tabs: {
    labelKey: MessageKey
    value: ConfiguratorTabs
    icon: Component
    feature?: Feature
  }[]
}

export const sidebarTabGroups: SidebarTabGroup[] = [
  {
    groupKey: "nav.group.profiles",
    tabs: [{ labelKey: "nav.profiles", value: "profiles", icon: Grid2x2Icon }],
  },
  {
    groupKey: "nav.group.keyboard",
    tabs: [
      { labelKey: "nav.remap", value: "remap", icon: PencilIcon },
      { labelKey: "nav.performance", value: "performance", icon: GaugeIcon },
      {
        labelKey: "nav.advancedKeys",
        value: "advanced-keys",
        icon: SquareChevronUpIcon,
      },
      {
        labelKey: "nav.combos",
        value: "combos",
        icon: CombineIcon,
        feature: "combos",
      },
      { labelKey: "nav.gamepad", value: "gamepad", icon: Gamepad2Icon },
      {
        labelKey: "nav.calibration",
        value: "calibration",
        icon: CrosshairIcon,
      },
    ],
  },
  {
    groupKey: "nav.group.settings",
    tabs: [{ labelKey: "nav.settings", value: "settings", icon: SettingsIcon }],
  },
]
