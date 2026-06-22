<?php

namespace Tests\Feature;

use App\Models\CafeTable;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReservationApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_returns_upcoming_reservations(): void
    {
        $table = CafeTable::create([
            'name' => 'Terrace Bloom',
            'slug' => 'terrace-bloom',
            'area' => 'terrace',
            'seats' => 2,
            'short_description' => 'Bright table for two.',
            'availability_hint' => 'Perfect for coffee dates.',
            'image_url' => '/images/tables/terrace-bloom.svg',
            'price_note' => 'Sunset favorite',
            'is_featured' => true,
            'is_active' => true,
        ]);

        Reservation::create([
            'table_id' => $table->id,
            'customer_name' => 'Salma Bennani',
            'phone' => '+212600000001',
            'reservation_date' => now()->addDay()->toDateString(),
            'reservation_time' => '18:30',
            'guests' => 3,
            'table_area' => 'terrace',
            'notes' => 'Needs a quiet table.',
            'status' => 'confirmed',
        ]);

        Reservation::create([
            'table_id' => $table->id,
            'customer_name' => 'Pending Guest',
            'phone' => '+212600000003',
            'reservation_date' => now()->addDays(2)->toDateString(),
            'reservation_time' => '19:30',
            'guests' => 2,
            'table_area' => 'terrace',
            'notes' => 'Waiting for approval.',
            'status' => 'pending',
        ]);

        $response = $this->getJson('/api/reservations');

        $response
            ->assertOk()
            ->assertJsonCount(1, 'reservations')
            ->assertJsonPath('reservations.0.customer_name', 'Salma Bennani')
            ->assertJsonPath('reservations.0.status', 'confirmed');
    }

    public function test_authenticated_user_can_store_a_reservation_for_an_available_table(): void
    {
        $user = User::factory()->create();
        $table = CafeTable::create([
            'name' => 'Window Duo',
            'slug' => 'window-duo',
            'area' => 'window',
            'seats' => 2,
            'short_description' => 'Quiet window seating.',
            'availability_hint' => 'Laptop friendly.',
            'image_url' => '/images/tables/window-duo.svg',
            'price_note' => 'Calm and cozy',
            'is_featured' => true,
            'is_active' => true,
        ]);

        $this->actingAs($user);

        $response = $this->postJson('/api/reservations', [
            'table_id' => $table->id,
            'customer_name' => 'Youssef Alaoui',
            'phone' => '+212600000002',
            'reservation_date' => now()->addDays(2)->toDateString(),
            'reservation_time' => '20:00',
            'guests' => 4,
            'notes' => 'Near the coffee bar.',
        ]);

        $response->assertStatus(422);

        $response = $this->postJson('/api/reservations', [
            'table_id' => $table->id,
            'customer_name' => 'Youssef Alaoui',
            'phone' => '+212600000002',
            'reservation_date' => now()->addDays(2)->toDateString(),
            'reservation_time' => '20:00',
            'guests' => 2,
            'notes' => 'Near the coffee bar.',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('reservation.customer_name', 'Youssef Alaoui')
            ->assertJsonPath('reservation.status', 'pending')
            ->assertJsonPath('reservation.user_id', $user->id)
            ->assertJsonPath('reservation.table_id', $table->id);

        $this->assertDatabaseHas('reservations', [
            'user_id' => $user->id,
            'table_id' => $table->id,
            'customer_name' => 'Youssef Alaoui',
            'phone' => '+212600000002',
            'table_area' => 'window',
            'status' => 'pending',
        ]);
    }

    public function test_it_returns_table_availability_for_a_selected_slot(): void
    {
        $table = CafeTable::create([
            'name' => 'Lounge Four',
            'slug' => 'lounge-four',
            'area' => 'indoor',
            'seats' => 4,
            'short_description' => 'Indoor family seating.',
            'availability_hint' => 'Great for dessert sharing.',
            'image_url' => '/images/tables/lounge-four.svg',
            'price_note' => 'Family pick',
            'is_featured' => false,
            'is_active' => true,
        ]);

        Reservation::create([
            'table_id' => $table->id,
            'customer_name' => 'Amina',
            'phone' => '+212600000099',
            'reservation_date' => now()->addDay()->toDateString(),
            'reservation_time' => '19:00',
            'guests' => 4,
            'table_area' => 'indoor',
            'notes' => null,
            'status' => 'pending',
        ]);

        $response = $this->getJson('/api/app?reservation_date='.now()->addDay()->toDateString().'&reservation_time=19:00');

        $response
            ->assertOk()
            ->assertJsonPath('tables.0.id', $table->id)
            ->assertJsonPath('tables.0.is_available', false)
            ->assertJsonPath('tables.0.status_label', 'Booked');
    }

    public function test_admin_can_view_and_update_reservation_statuses(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);
        $table = CafeTable::create([
            'name' => 'Admin Lounge',
            'slug' => 'admin-lounge',
            'area' => 'indoor',
            'seats' => 4,
            'short_description' => 'Admin review table.',
            'availability_hint' => 'For dashboard checks.',
            'image_url' => '/images/tables/lounge-four.svg',
            'price_note' => 'Admin pick',
            'is_featured' => false,
            'is_active' => true,
        ]);
        $reservation = Reservation::create([
            'table_id' => $table->id,
            'user_id' => $admin->id,
            'customer_name' => 'Board Guest',
            'phone' => '+212600000077',
            'reservation_date' => now()->addDay()->toDateString(),
            'reservation_time' => '21:00',
            'guests' => 4,
            'table_area' => 'indoor',
            'notes' => 'Admin review.',
            'status' => 'pending',
        ]);

        $this->actingAs($admin);

        $this->getJson('/api/admin/reservations')
            ->assertOk()
            ->assertJsonPath('summary.pending', 1)
            ->assertJsonPath('reservations.0.status', 'pending');

        $this->patchJson("/api/admin/reservations/{$reservation->id}/status", [
            'status' => 'confirmed',
        ])
            ->assertOk()
            ->assertJsonPath('reservation.status', 'confirmed');

        $this->assertDatabaseHas('reservations', [
            'id' => $reservation->id,
            'status' => 'confirmed',
        ]);
    }

    public function test_non_admin_cannot_access_admin_reservations_api(): void
    {
        $user = User::factory()->create([
            'role' => User::ROLE_CUSTOMER,
        ]);

        $this->actingAs($user);

        $this->getJson('/api/admin/reservations')->assertForbidden();
    }
}
