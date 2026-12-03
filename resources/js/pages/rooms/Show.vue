<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import { index } from "@/actions/App/Http/Controllers/RoomController";
import AppLayout from "@/lib/layouts/AppLayout.vue";

defineOptions({ layout: AppLayout });
defineProps<{ room: { id: number; name: string; description: string } }>();
</script>
<template>
    <Link :href="index()" class="mb-4 inline-block">Back to Rooms Page</Link>
    <h1 class="font-bold text-2xl">{{ room.name }}</h1>
    <p class="text-lg">
        {{ room.description }}
    </p>
</template>
