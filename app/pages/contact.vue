<script setup lang="ts">
import { ref } from "vue";
const toast = useToast();
const { t } = useI18n();

useSeoMeta({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
  ogTitle: () => t('seo.contact.og_title'),
  ogDescription: () => t('seo.contact.og_description'),
  twitterCard: 'summary',
});

const { public: { turnstile: { siteKey: turnstileSiteKey } } } = useRuntimeConfig();

// Form fields
const firstName = ref("");
const lastName = ref("");
const company = ref("");
const email = ref("");
const phoneNumber = ref("");
const message = ref("");
const website = ref(""); // honeypot: hidden input that must stay empty
const sending = ref(false);

// Cloudflare Turnstile
const turnstile = ref<{ reset: () => void } | null>(null);
const turnstileToken = ref("");

// Validation errors
const errors = ref<string[]>([]);

// Function to show success and error toasts
function showSuccessToast(title: string) {
  toast.add({ title: title, color: "success", icon: "uil:check" });
}

function showErrorToast(title: string, description?: string) {
  toast.add({ title: title, description: description, color: "error", icon: "uil:exclamation-circle" });
}

// Form submission handler
async function submitForm() {
  errors.value = [];

  if (!firstName.value) errors.value.push("First name is required.");
  if (!lastName.value) errors.value.push("Last name is required.");
  if (!email.value) errors.value.push("Email is required.");
  if (!message.value) errors.value.push("Message is required.");

  if (errors.value.length > 0) {
    showErrorToast("Please fill in all required fields.", errors.value.join(" "));
    return;
  }

  const token = turnstileToken.value;
  if (turnstileSiteKey && !token) {
    showErrorToast(t("contact.captcha"));
    return;
  }

  sending.value = true;

  try {
    const details: string[] = [];
    if (company.value) details.push(`Company: ${company.value}`);
    if (phoneNumber.value) details.push(`Phone: ${phoneNumber.value}`);

    // Send POST request
    const res = await fetch("https://mail-worker.yannick-burkard.eu.org", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `${firstName.value} ${lastName.value}`.trim(),
        email: email.value,
        subject: "Contact from yannick-burkard.eu.org",
        message: details.length > 0 ? `${details.join("\n")}\n\n${message.value}` : message.value,
        website: website.value, // honeypot: hidden input that must stay empty
        turnstileToken: token,
      }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(body?.error ?? `Request failed with status ${res.status}`);
    }

    showSuccessToast("Thanks for reaching out!");

    // Reset form fields
    firstName.value = "";
    lastName.value = "";
    company.value = "";
    email.value = "";
    phoneNumber.value = "";
    message.value = "";
    website.value = "";
  } catch (error) {
    console.log(error);
    showErrorToast("Something went wrong. Please try again later.");
  } finally {
    // Turnstile tokens are single-use: always reset the widget.
    sending.value = false;
    turnstileToken.value = "";
    turnstile.value?.reset();
  }
}
</script>

<template>
  <section>
    <div class="isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h1 class="text-center text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">{{ $t('contact.title') }}</h1>
        <p class="mt-2 text-lg/8 text-gray-600">{{ $t('contact.subtitle') }}</p>
      </div>

      <form class="mx-auto mt-16 max-w-xl sm:mt-20" @submit.prevent="submitForm">
        <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <label for="first-name" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.first_name') }}*</label>
            <div class="mt-2.5">
              <input id="first-name" v-model="firstName" type="text" name="first-name" autocomplete="given-name" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" placeholder="John">
            </div>
          </div>
          <div>
            <label for="last-name" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.last_name') }}*</label>
            <div class="mt-2.5">
              <input id="last-name" v-model="lastName" type="text" name="last-name" autocomplete="family-name" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" placeholder="Doe">
            </div>
          </div>
          <div class="sm:col-span-2">
            <label for="company" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.company') }}</label>
            <div class="mt-2.5">
              <input id="company" v-model="company" type="text" name="company" autocomplete="organization" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" placeholder="My Company">
            </div>
          </div>
          <div class="sm:col-span-2">
            <label for="email" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.email') }}*</label>
            <div class="mt-2.5">
              <input id="email" v-model="email" type="email" name="email" autocomplete="email" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" placeholder="your@email.com">
            </div>
          </div>
          <div class="sm:col-span-2">
            <label for="phone-number" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.phone') }}</label>
            <div class="mt-2.5">
              <div class="flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-500">
                <input id="phone-number" v-model="phoneNumber" type="text" name="phone-number" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" placeholder="1234567890">
              </div>
            </div>
          </div>
          <div class="sm:col-span-2">
            <label for="message" class="block text-sm/6 font-semibold text-gray-900">{{ $t('contact.message') }}*</label>
            <div class="mt-2.5">
              <textarea id="message" v-model="message" name="message" rows="4" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500" />
            </div>
          </div>
          <!-- Honeypot: hidden from users, bots may fill it -->
          <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden">
        </div>
        <div v-if="turnstileSiteKey" class="mt-8 flex justify-center">
          <NuxtTurnstile ref="turnstile" v-model="turnstileToken" :options="{ theme: 'auto' }" />
        </div>
        <div class="mt-10">
          <button type="submit" :disabled="sending" class="block w-full rounded-md bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 px-3.5 py-2.5 text-center font-bold text-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60">
            {{ $t('contact.send') }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
