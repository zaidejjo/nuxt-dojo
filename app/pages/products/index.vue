<script setup lang="ts">
// SEO & Meta
useSeoMeta({
    title: "Products | Nuxt dojo",
});

definePageMeta({
    layout: "products",
});

const { data: products } = await useFetch("https://fakestoreapi.com/products");
</script>

<template>
    <div>
        <div class="grid grid-cols-4 gap-5">
            <div v-for="product in products" :key="product.id" class="">
                <ProductCard :product="product" />
            </div>
        </div>
    </div>
</template>
