<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Inertia\Inertia;
use Inertia\Response;

class RoomController extends Controller
{
    public function index(): Response
    {
        $rooms = Room::query()->orderBy('name')->get(['id', 'name', 'slug']);

        return Inertia::render('rooms/Index', ['rooms' => $rooms]);
    }

    public function show(Room $room): Response
    {
        return Inertia::render('rooms/Show', [
            'room' => $room->only('id', 'name', 'slug', 'description'),
        ]);
    }
}
