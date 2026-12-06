<script lang="ts">
  import { CheckIcon, LanguagesIcon } from "@lucide/svelte"
  import { i18n, t, type Locale } from "$lib/i18n"
  import { buttonVariants } from "./ui/button"
  import * as DropdownMenu from "./ui/dropdown-menu"

  const options: { value: Locale; labelKey: "language.en" | "language.ja" }[] =
    [
      { value: "en", labelKey: "language.en" },
      { value: "ja", labelKey: "language.ja" },
    ]
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger
    class={buttonVariants({ variant: "outline", size: "icon" })}
  >
    <LanguagesIcon class="h-[1.2rem] w-[1.2rem]" />
    <span class="sr-only">{t("language.label")}</span>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    {#each options as { value, labelKey } (value)}
      <DropdownMenu.Item onclick={() => i18n.set(value)}>
        <span class="flex w-full items-center justify-between gap-4">
          {t(labelKey)}
          {#if i18n.locale === value}
            <CheckIcon class="size-4" />
          {/if}
        </span>
      </DropdownMenu.Item>
    {/each}
  </DropdownMenu.Content>
</DropdownMenu.Root>
