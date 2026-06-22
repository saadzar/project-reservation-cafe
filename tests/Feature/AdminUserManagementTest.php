<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminUserManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_users_and_roles(): void
    {
        $admin = User::factory()->create([
            'name' => 'Main Admin',
            'role' => User::ROLE_ADMIN,
        ]);
        User::factory()->create([
            'name' => 'Client User',
            'role' => User::ROLE_CUSTOMER,
        ]);

        $this->actingAs($admin);

        $this->getJson('/api/admin/users')
            ->assertOk()
            ->assertJsonPath('summary.all', 2)
            ->assertJsonPath('summary.admins', 1)
            ->assertJsonPath('summary.customers', 1)
            ->assertJsonPath('users.0.role', 'customer');
    }

    public function test_admin_can_update_another_user_role(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);
        $customer = User::factory()->create([
            'role' => User::ROLE_CUSTOMER,
        ]);

        $this->actingAs($admin);

        $this->patchJson("/api/admin/users/{$customer->id}/role", [
            'role' => 'admin',
        ])
            ->assertOk()
            ->assertJsonPath('user.role', 'admin');

        $this->assertDatabaseHas('users', [
            'id' => $customer->id,
            'role' => 'admin',
        ]);
    }

    public function test_admin_cannot_remove_admin_role_from_current_account(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $this->actingAs($admin);

        $this->patchJson("/api/admin/users/{$admin->id}/role", [
            'role' => 'customer',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('role');

        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'role' => 'admin',
        ]);
    }

    public function test_non_admin_cannot_access_admin_users_api(): void
    {
        $customer = User::factory()->create([
            'role' => User::ROLE_CUSTOMER,
        ]);

        $this->actingAs($customer);

        $this->getJson('/api/admin/users')->assertForbidden();
    }
}
