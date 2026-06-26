<script setup lang="ts">
// SEO & Meta
useSeoMeta({
    title: "Page Not Found",
});

defineProps({
    error: {
        type: Object,
        default: null,
    },
});
</script>

<template>
    <div class="min-h-[80vh] flex items-center justify-center px-4">
        <!-- Glass Card -->
        <div
            class="relative w-full max-w-lg bg-[#0a0b1f]/70 backdrop-blur-xl rounded-3xl border border-[#00dc82]/20 shadow-2xl shadow-[#00dc82]/10 p-10 text-center overflow-hidden transition-all duration-500 hover:shadow-[#00dc82]/20"
        >
            <!-- Background glow effect -->
            <div
                class="absolute -top-20 -right-20 w-40 h-40 bg-[#00dc82] opacity-20 blur-3xl rounded-full pointer-events-none"
            ></div>
            <div
                class="absolute -bottom-20 -left-20 w-40 h-40 bg-[#00dc82] opacity-10 blur-3xl rounded-full pointer-events-none"
            ></div>

            <!-- Error code with gradient -->
            <p
                class="relative text-[120px] font-black leading-none bg-gradient-to-br from-[#00dc82] via-[#00dc82] to-emerald-300 bg-clip-text text-transparent animate-pulse"
            >
                {{ error?.statusCode || "404" }}
            </p>

            <!-- Animated icon (you can replace with an SVG) -->
            <div class="flex justify-center my-4">
                <span class="text-6xl animate-bounce-slow">🚀</span>
            </div>

            <!-- Headline -->
            <h2 class="text-3xl font-bold text-white mt-2">Ooops!</h2>

            <!-- Error message -->
            <p
                class="text-lg text-gray-300 mt-3 leading-relaxed max-w-md mx-auto"
            >
                {{
                    error?.message ||
                    "We couldn't find the page you're looking for. It might have been moved or doesn't exist."
                }}
            </p>

            <!-- Divider with Nuxt green -->
            <div class="w-16 h-1 bg-[#00dc82] mx-auto my-6 rounded-full"></div>

            <!-- Action button -->
            <NuxtLink
                to="/"
                class="inline-flex items-center gap-2 px-8 py-3 mt-2 bg-[#00dc82] hover:bg-[#00c070] text-black font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-[#00dc82]/30"
            >
                <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 19l-7-7 7-7"
                    />
                </svg>
                Back to Home
            </NuxtLink>

            <!-- Subtle footer hint -->
            <p class="text-xs text-gray-500 mt-6">Nuxt.js • Keep building</p>
        </div>
    </div>
</template>

<style scoped>
/* Slow bounce animation for the icon */
@keyframes bounce-slow {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}
.animate-bounce-slow {
    animation: bounce-slow 3s ease-in-out infinite;
}
</style>
