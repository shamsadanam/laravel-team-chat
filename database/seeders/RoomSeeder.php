<?php

namespace Database\Seeders;

use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Seeder;

class RoomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $owner = User::factory()->create();

        Room::factory()->for($owner, 'owner')->create(['name' => 'General', 'slug' => 'general']);
        Room::factory()->for($owner, 'owner')->create(['name' => 'Random', 'slug' => 'random']);
    }
}
