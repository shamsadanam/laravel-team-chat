<script setup lang="ts">
import { Link, usePage } from "@inertiajs/vue3";
import { onMounted, ref } from "vue";
import * as rooms from "@/routes/rooms";

const page = usePage();
const draft = ref("");

onMounted(() => console.log("AppLayout mounted"));
</script>

<template>
    <div class="min-h-screen">
        <header class="flex items-center gap-4 border-b p-4">
            <Link :href="rooms.index()" class="font-bold">{{
                page.props.name
            }}</Link>
            <input
                v-model="draft"
                placeholder="Type, then switch rooms…"
                class="border px-2 py-1"
            />
        </header>
        <main class="p-4 grid place-items-center">
            <slot />
        </main>
    </div>
</template>
