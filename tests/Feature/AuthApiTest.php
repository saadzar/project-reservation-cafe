<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_registers_a_new_user_and_starts_a_session(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Nora El Idrissi',
            'email' => 'nora@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('user.email', 'nora@example.com');

        $this->assertAuthenticated();
        $this->assertDatabaseHas('users', [
            'email' => 'nora@example.com',
            'name' => 'Nora El Idrissi',
        ]);
    }

    public function test_it_logs_in_an_existing_user(): void
    {
        $user = User::factory()->create([
            'email' => 'guest@example.com',
            'password' => 'password123',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'password123',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('user.email', 'guest@example.com');

        $this->assertAuthenticatedAs($user);
    }
}
