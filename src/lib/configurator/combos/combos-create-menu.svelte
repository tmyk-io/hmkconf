<!--
This program is free software: you can redistribute it and/or modify it under
the terms of the GNU General Public License as published by the Free Software
Foundation, either version 3 of the License, or (at your option) any later
version.

This program is distributed in the hope that it will be useful, but WITHOUT
ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
FOR A PARTICULAR PURPOSE. See the GNU General Public License for more
details.

You should have received a copy of the GNU General Public License along with
this program. If not, see <https://www.gnu.org/licenses/>.
-->

<script lang="ts">
  import CommitSlider from "$lib/components/commit-slider.svelte"
  import FixedScrollArea from "$lib/components/fixed-scroll-area.svelte"
  import { KeyButton } from "$lib/components/key-button"
  import KeycodeAccordion from "$lib/components/keycode-accordion.svelte"
  import * as KeycodeButton from "$lib/components/keycode-button"
  import { Button } from "$lib/components/ui/button"
  import { t } from "$lib/i18n"
  import {
    COMBO_KEY_NONE,
    DEFAULT_COMBO_TERM,
    MAX_COMBO_TERM,
    MIN_COMBO_TERM,
  } from "$lib/libhmk/combos"
  import { Keycode } from "$lib/libhmk/keycodes"
  import { unitToStyle } from "$lib/ui"
  import { combosStateContext } from "../context.svelte"
  import { buildCombo, validateCombo } from "../lib/combos"
  import { advancedKeysQueryContext } from "../queries/advanced-keys-query.svelte"
  import { combosQueryContext } from "../queries/combos-query.svelte"
  import { keymapQueryContext } from "../queries/keymap-query.svelte"

  const combosState = combosStateContext.get()
  const { layer, create } = $derived(combosState)
  const { keys } = $derived(create!)

  let keycode = $state(Keycode.KC_NO)
  let termMs = $state(DEFAULT_COMBO_TERM)

  const combosQuery = combosQueryContext.get()
  const { current: combos } = $derived(combosQuery.combos)
  const { current: advancedKeys } = $derived(
    advancedKeysQueryContext.get().advancedKeys,
  )
  const { current: keymap } = $derived(keymapQueryContext.get().keymap)

  const draft = $derived(buildCombo({ layer, keys, keycode, termMs }))
  const issue = $derived(
    !combos || !advancedKeys
      ? "too-few-keys"
      : validateCombo({ combo: draft, advancedKeys, combos }),
  )
  const issueMessage = $derived.by(() => {
    switch (issue) {
      case "too-few-keys":
        return t("combos.error.tooFew")
      case "duplicate-keys":
        return t("combos.error.duplicate")
      case "advanced-key":
        return t("combos.error.advancedKey")
      case "invalid-keycode":
        return t("combos.error.invalidKeycode")
      case "duplicate-combo":
        return t("combos.error.duplicateCombo")
      default:
        return null
    }
  })
</script>

<div class="grid size-full grid-cols-[minmax(0,1fr)_24rem]">
  <FixedScrollArea class="flex flex-col gap-4 p-4">
    <div class="flex items-center justify-between gap-4">
      <div class="font-semibold">{t("combos.newTitle")}</div>
      <div class="flex items-center gap-2">
        <Button
          onclick={() => combosState.createClose()}
          size="sm"
          variant="outline"
        >
          {t("common.cancel")}
        </Button>
        <Button
          disabled={issue !== null || !combos}
          onclick={() => {
            if (!combos || issue !== null) return
            const index = combos.findIndex(
              (combo) => combo.keys[0] === COMBO_KEY_NONE,
            )
            if (index === -1) return
            combosQuery.set({ offset: index, data: [draft] })
            combosState.setIndex(index)
          }}
          size="sm"
        >
          {t("common.save")}
        </Button>
      </div>
    </div>
    <div class="grid text-sm">
      <span class="font-medium">{t("combos.selectInstruction")}</span>
      <span class="text-muted-foreground">
        {t("combos.advancedKeyWarning")}
      </span>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm text-muted-foreground">{t("common.keys")}</span>
      {#each { length: 4 }, i (i)}
        <div class="p-0.5" style={unitToStyle()}>
          {#if !keymap || keys[i] === undefined}
            <KeyButton class="border-dashed font-normal text-muted-foreground">
              <span>{i < 2 ? t("common.required") : t("common.optional")}</span>
            </KeyButton>
          {:else}
            <KeycodeButton.Root keycode={keymap[layer][keys[i]]} />
          {/if}
        </div>
      {/each}
    </div>
    <div class="flex items-center gap-4">
      <span class="text-sm text-muted-foreground">{t("common.result")}</span>
      <div class="p-0.5" style={unitToStyle()}>
        {#if keycode === Keycode.KC_NO}
          <KeyButton class="border-dashed font-normal text-muted-foreground">
            <span>{t("common.assign")}</span>
          </KeyButton>
        {:else}
          <KeycodeButton.Root {keycode} />
        {/if}
      </div>
    </div>
    <CommitSlider
      bind:committed={termMs}
      description={t("combos.termDescription")}
      display={(v) => `${v}ms`}
      min={MIN_COMBO_TERM}
      max={MAX_COMBO_TERM}
      step={10}
      title={t("combos.termTitle")}
    />
    {#if issueMessage}
      <p class="text-sm text-destructive">{issueMessage}</p>
    {/if}
  </FixedScrollArea>
  <FixedScrollArea class="p-4">
    <KeycodeAccordion
      onKeycodeSelected={(kc) => {
        keycode = kc
      }}
    />
  </FixedScrollArea>
</div>
