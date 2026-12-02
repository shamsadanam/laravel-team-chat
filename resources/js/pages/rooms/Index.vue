<script setup lang="ts">
import { show } from "@/actions/App/Http/Controllers/RoomController";
import AppLayout from "@/lib/layouts/AppLayout.vue";
import { Link, usePage } from "@inertiajs/vue3";
// import { show } from "@/routes/rooms";

defineOptions({ layout: AppLayout });
defineProps<{ rooms: { id: number; name: string }[] }>();
const page = usePage();
</script>

<template>
    <h1 class="text-2xl font-bold">Rooms Page</h1>
    <ul>
        <li v-for="room in rooms" :key="room.id">
            <Link :href="show(room.id)">
                {{ room.name }}
            </Link>
        </li>
    </ul>
    <div>
        {{ page.props.name }}
    </div>
</template>
