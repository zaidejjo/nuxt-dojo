<script setup lang="ts">
// SEO & Meta
useSeoMeta({
    title: "About | Nuxt dojo",
});

const { data } = await useFetch("/api/currency/GBP");
</script>

<template>
    <div>
        <h2>About</h2>

        <p>{{ data }}</p>
    </div>
</template>
