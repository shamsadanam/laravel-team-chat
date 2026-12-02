<?php
namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class RoomController extends Controller
{
    /**
     * @return array<int, array{id: int, name: string}>
     */
    private function rooms(): array
    {
        return [
            ['id' => 1, 'name' => 'General'],
            ['id' => 2, 'name' => 'Random'],
        ];
    }

    public function index(): Response
    {
        return Inertia::render('rooms/Index', ['rooms' => $this->rooms()]);
    }

    public function show(string $id): Response {

        $found = collect($this->rooms())->firstWhere('id', (int) $id);

        abort_if($found === null, 404);

        return Inertia::render('rooms/Show', ['room' => $found]);    }
}
