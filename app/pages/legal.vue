<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
  title: () => t('seo.legal.title'),
  description: () => t('seo.legal.description'),
  ogTitle: () => t('seo.legal.og_title'),
  ogDescription: () => t('seo.legal.og_description'),
  twitterCard: 'summary',
});
</script>

<template>
  <div class="bg-white py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold leading-tight text-gray-900 mb-4">
        Mentions légales
      </h1>
      <p class="text-gray-700 mb-8">
        En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé aux utilisateurs du site internet <a class="text-blue-600 hover:underline" href="https://yannick-burkard.eu.org/">https://yannick-burkard.eu.org/</a> l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi:
      </p>
      <ul class="list-disc list-inside text-gray-700 mb-8">
        <li>
          Propriétaire du site : Yannick Burkard - Contact : yannick.b443<Icon name="uil:at" class="text-gray-700 size-3.5" />gmail.com
        </li>
        <li>
          Identification de l'entreprise : Entrepreneur individuel Yannick Burkard - SIREN : 881411060
        </li>
        <li>
          Directeur de la publication : Yannick Burkard
        </li>
      </ul>
      <p class="text-gray-700 mb-8">
        Le Site est hébergé par la société Cloudflare, situé 101 Townsend St., San Francisco, California 94107, United States of America.
      </p>
      <h2 class="text-2xl font-bold leading-tight text-gray-900 mb-4">
        Propriété intellectuelle et contrefaçons
      </h2>
      <p class="text-gray-700 mb-8">
        Yannick Burkard est propriétaire des droits de propriété intellectuelle et détient les droits d’usage sur tous les éléments accessibles sur le site internet, notamment les textes, images, graphismes, logos, vidéos, architecture, icônes et sons.
      </p>
      <p class="text-gray-700 mb-8">
        Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de Yannick Burkard.
      </p>
      <p class="text-gray-700 mb-8">
        Toute exploitation non autorisée du site ou de l’un quelconque des éléments qu’il contient sera considérée comme constitutive d’une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.
      </p>
      <h2 class="text-2xl font-bold leading-tight text-gray-900 mb-4">
        Limitations de responsabilité
      </h2>
      <p class="text-gray-700 mb-8">
        Yannick Burkard ne pourra être tenu pour responsable des dommages directs et indirects causés au matériel de l’utilisateur, lors de l’accès au site <a class="text-blue-600 hover:underline" href="https://yannick-burkard.eu.org/">https://yannick-burkard.eu.org/</a>.
      </p>
      <p class="text-gray-700 mb-8">
        Yannick Burkard décline toute responsabilité quant à l’utilisation qui pourrait être faite des informations et contenus présents sur <a class="text-blue-600 hover:underline" href="https://yannick-burkard.eu.org/">https://yannick-burkard.eu.org/</a>.
      </p>
      <p class="text-gray-700 mb-8">
        Yannick Burkard s’engage à sécuriser au mieux le site <a class="text-blue-600 hover:underline" href="https://yannick-burkard.eu.org/">https://yannick-burkard.eu.org/</a>, cependant sa responsabilité ne pourra être mise en cause si des données indésirables sont importées et installées sur son site à son insu.
      </p>
      <p class="text-gray-700">
        Des espaces interactifs (espace contact ou commentaires) sont à la disposition des utilisateurs. Yannick Burkard se réserve le droit de supprimer, sans mise en demeure préalable, tout contenu déposé dans cet espace qui contreviendrait à la législation applicable en France, en particulier aux dispositions relatives à la protection des données.
      </p>
      <p class="text-gray-700">
        Le cas échéant, Yannick Burkard se réserve également la possibilité de mettre en cause la responsabilité civile et/ou pénale de l’utilisateur, notamment en cas de message à caractère raciste, injurieux, diffamant, ou pornographique, quel que soit le support utilisé (texte, photographie …).
      </p>
    </div>
  </div>
</template>
