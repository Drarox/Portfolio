<template>
  <footer class="bg-gray-900 text-white">
    <div class="relative mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8 lg:pt-24">
      <div class="absolute end-4 top-4 sm:end-6 sm:top-6 lg:end-8 lg:top-8">
        <a
            class="inline-flex size-10 items-center justify-center rounded-full shadow-sm transition sm:size-12 lg:size-14 bg-gray-700 text-blue-500 hover:bg-gray-600 cursor-pointer"
            @click="scrollToTop"
        >
          <span class="sr-only">Back to top</span>

          <Icon name="uil:angle-up" class="size-5" aria-hidden="true" />
        </a>
      </div>

      <div class="lg:flex lg:items-end lg:justify-between">
        <div>
          <NuxtLink class="block" :to="localePath({ path: '/', hash: '#home' })">
            <div class="flex justify-center lg:justify-start text-teal-300">
              <img class="h-7" src="/img/yb_solo.svg" alt="logo">
            </div>
          </NuxtLink>

          <p class="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-400 lg:text-left" >
            {{ $t('footer.subtitle') }}
          </p>
        </div>

        <ul class="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:mt-0 lg:justify-end lg:gap-12" >
          <li>
            <NuxtLink class="text-white hover:text-white/75" :to="localePath('/')">{{ $t('footer.nav.home') }}</NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-white hover:text-white/75" :to="localePath({ path: '/', hash: '#about' })">{{ $t('footer.nav.about') }}</NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-white hover:text-white/75" :to="localePath({ path: '/', hash: '#projects' })">{{ $t('footer.nav.projects') }}</NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-white hover:text-white/75" :to="localePath('/contact')">{{ $t('footer.nav.contact') }}</NuxtLink>
          </li>
        </ul>
      </div>

      <ul class="flex flex-wrap items-center justify-center mt-12 text-sm text-gray-400">
        <li>
          <NuxtLink :to="localePath('/legal')" class="me-4 hover:underline md:me-1">{{ $t('footer.legal') }}</NuxtLink>
        </li>
        <li>
          • Copyright &copy; {{ new Date().getFullYear() }}
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath();

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>
