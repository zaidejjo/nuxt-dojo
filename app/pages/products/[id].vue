<script setup lang="ts">
const { id } = useRoute().params;
const url = `https://fakestoreapi.com/products/` + id;
const { data: product } = await useFetch(url, { key: id });

if (!product.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Product not found",
        fatal: true,
    });
}

definePageMeta({
    layout: "products",
});

useSeoMeta({
    title: () => product.value?.title || "Loading...",
    description: () => product.value?.description || "Loading...",
});
</script>

<template>
    <div>
        <ProductDetails :product="product" />
    </div>
</template>
