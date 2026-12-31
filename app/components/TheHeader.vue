<template>
  <header class="bg-gray-900 text-white">
    <div class="mx-auto flex h-16 max-w-screen-xl items-center gap-8 px-4 sm:px-6 lg:px-8">
      <NuxtLink class="block" :to="localePath('/')">
        <span class="sr-only">Home</span>
        <img class="h-7" src="/img/yb_solo.svg" alt="logo">
      </NuxtLink>

      <div class="flex flex-1 items-center justify-end">
        <div ref="languageMenu" class="relative">
          <button
              type="button"
              class="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-gray-200 shadow-sm transition hover:border-white/20 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
              aria-label="Choose language"
              aria-haspopup="listbox"
              :aria-expanded="isLanguageMenuOpen"
              @click.stop="isLanguageMenuOpen = !isLanguageMenuOpen"
              @keydown.escape="isLanguageMenuOpen = false"
          >
            <span class="text-base leading-none" aria-hidden="true">{{ localeFlag(locale) }}</span>
            <span class="hidden sm:inline">{{ currentLocale?.name }}</span>
            <Icon name="uil:angle-down" class="size-4 text-gray-400 transition" :class="{ 'rotate-180': isLanguageMenuOpen }" aria-hidden="true" />
          </button>

          <div
              v-if="isLanguageMenuOpen"
              class="absolute end-0 top-[calc(100%+0.5rem)] z-20 min-w-40 overflow-hidden rounded-2xl border border-white/10 bg-gray-800 p-1.5 shadow-xl shadow-black/20"
              role="listbox"
              aria-label="Languages"
              @click.stop
          >
            <NuxtLink
                v-for="l in availableLocales"
                :key="l.code"
                :to="switchLocalePath(l.code)"
                class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-white/10"
                :class="locale === l.code ? 'bg-white/10 text-white' : 'text-gray-300'"
                role="option"
                :aria-selected="locale === l.code"
                @click="isLanguageMenuOpen = false"
            >
              <span class="text-base leading-none" aria-hidden="true">{{ localeFlag(l.code) }}</span>
              <span>{{ l.name }}</span>
              <Icon v-if="locale === l.code" name="uil:check" class="ms-auto size-4 text-teal-300" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const { locale, locales } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();

const availableLocales = computed(() => locales.value);
const currentLocale = computed(() => availableLocales.value.find((l) => l.code === locale.value));
const isLanguageMenuOpen = ref(false);
const languageMenu = ref<HTMLElement | null>(null);

const localeFlag = (code: string) => code === 'fr' ? '🇫🇷' : '🇬🇧';

const closeLanguageMenuOnOutsideClick = (event: MouseEvent) => {
  if (languageMenu.value && !languageMenu.value.contains(event.target as Node)) {
    isLanguageMenuOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', closeLanguageMenuOnOutsideClick));
onBeforeUnmount(() => document.removeEventListener('click', closeLanguageMenuOnOutsideClick));
</script>
