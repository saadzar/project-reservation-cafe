<?php

namespace Database\Seeders;

use App\Models\CafeTable;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'demo@cafereserve.test'],
            [
                'name' => 'Cafe Demo',
                'password' => 'password123',
                'role' => User::ROLE_CUSTOMER,
            ],
        );

        $tables = [
            [
                'name' => 'Terrace Bloom',
                'slug' => 'terrace-bloom',
                'area' => 'terrace',
                'seats' => 2,
                'short_description' => 'A bright duo table facing the garden planters and morning sun.',
                'availability_hint' => 'Best for coffee dates and quick brunch bookings.',
                'image_url' => '/images/tables/terrace-bloom.jpg',
                'price_note' => 'Sunset favorite',
                'is_featured' => true,
            ],
            [
                'name' => 'Window Duo',
                'slug' => 'window-duo',
                'area' => 'window',
                'seats' => 2,
                'short_description' => 'Quiet corner seats with a street view and soft afternoon light.',
                'availability_hint' => 'Ideal for laptop guests and calm meetups.',
                'image_url' => '/images/tables/window-duo.jpg',
                'price_note' => 'Calm and cozy',
                'is_featured' => true,
            ],
            [
                'name' => 'Lounge Four',
                'slug' => 'lounge-four',
                'area' => 'indoor',
                'seats' => 4,
                'short_description' => 'A central indoor table close to desserts and signature drinks.',
                'availability_hint' => 'Great for families and friends sharing pastries.',
                'image_url' => '/images/tables/lounge-four.jpg',
                'price_note' => 'Family pick',
                'is_featured' => false,
            ],
            [
                'name' => 'Coffee Bar Six',
                'slug' => 'coffee-bar-six',
                'area' => 'indoor',
                'seats' => 6,
                'short_description' => 'A larger communal table beside the coffee bar and open kitchen.',
                'availability_hint' => 'Perfect for team meetups and birthday groups.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Group table',
                'is_featured' => false,
            ],
            [
                'name' => 'Patio Pair',
                'slug' => 'patio-pair',
                'area' => 'terrace',
                'seats' => 2,
                'short_description' => 'A relaxed two-seat table near the plants and open air corner.',
                'availability_hint' => 'Nice for quiet coffee breaks and casual chats.',
                'image_url' => '/images/tables/terrace-bloom.jpg',
                'price_note' => 'Fresh air pick',
                'is_featured' => false,
            ],
            [
                'name' => 'Casablanca Corner',
                'slug' => 'casablanca-corner',
                'area' => 'window',
                'seats' => 2,
                'short_description' => 'Compact window seating with a cozy view for two guests.',
                'availability_hint' => 'Good for laptop work and calm afternoon visits.',
                'image_url' => '/images/tables/window-duo.jpg',
                'price_note' => 'City view',
                'is_featured' => false,
            ],
            [
                'name' => 'Dioir Four',
                'slug' => 'dioir-four',
                'area' => 'indoor',
                'seats' => 4,
                'short_description' => 'An easy indoor table for small groups sharing desserts and drinks.',
                'availability_hint' => 'Works well for family bookings and friends meeting up.',
                'image_url' => '/images/tables/lounge-four.jpg',
                'price_note' => 'Shared table',
                'is_featured' => false,
            ],
            [
                'name' => 'Roastery Line',
                'slug' => 'roastery-line',
                'area' => 'indoor',
                'seats' => 6,
                'short_description' => 'A larger table with the same cafe mood for team dinners and celebrations.',
                'availability_hint' => 'Helpful for bigger bookings that need more seats together.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Large group',
                'is_featured' => false,
            ],
            [
                'name' => 'Atlas Pair',
                'slug' => 'atlas-pair',
                'area' => 'terrace',
                'seats' => 2,
                'short_description' => 'A compact terrace table with the same warm styling for relaxed coffee moments.',
                'availability_hint' => 'Comfortable for couples and short catch-ups.',
                'image_url' => '/images/tables/terrace-bloom.jpg',
                'price_note' => 'Terrace edit',
                'is_featured' => false,
            ],
            [
                'name' => 'Studio Window',
                'slug' => 'studio-window',
                'area' => 'window',
                'seats' => 2,
                'short_description' => 'A second window setup for guests who want a calm seat with daylight.',
                'availability_hint' => 'Works well for reading, work, and quiet meetups.',
                'image_url' => '/images/tables/window-duo.jpg',
                'price_note' => 'Daylight spot',
                'is_featured' => false,
            ],
            [
                'name' => 'Medina Four',
                'slug' => 'medina-four',
                'area' => 'indoor',
                'seats' => 4,
                'short_description' => 'An indoor four-seat arrangement with the same cozy atmosphere for shared plates.',
                'availability_hint' => 'Great for small family dinners and dessert rounds.',
                'image_url' => '/images/tables/lounge-four.jpg',
                'price_note' => 'Indoor comfort',
                'is_featured' => false,
            ],
            [
                'name' => 'Late Roast Six',
                'slug' => 'late-roast-six',
                'area' => 'indoor',
                'seats' => 6,
                'short_description' => 'A larger evening table for groups that want the same cafe look with more seats.',
                'availability_hint' => 'Useful for birthdays, team breaks, and longer bookings.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Evening group',
                'is_featured' => false,
            ],
            [
                'name' => 'Birthday Garden Sixteen',
                'slug' => 'birthday-garden-sixteen',
                'area' => 'terrace',
                'seats' => 16,
                'short_description' => 'A larger birthday-ready setup with enough room for cake service, gifts, and shared cafe platters.',
                'availability_hint' => 'Designed for anniversaire dinners and private celebrations with a full group.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Birthday setup',
                'is_featured' => true,
            ],
            [
                'name' => 'Celebration Lounge Eighteen',
                'slug' => 'celebration-lounge-eighteen',
                'area' => 'indoor',
                'seats' => 18,
                'short_description' => 'An expanded indoor table plan for birthday nights, family parties, and cafe events that need more seating.',
                'availability_hint' => 'Best for anniversaire groups who want to stay together in one warm space.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Party lounge',
                'is_featured' => true,
            ],
            [
                'name' => 'Dioir Party Twenty',
                'slug' => 'dioir-party-twenty',
                'area' => 'indoor',
                'seats' => 20,
                'short_description' => 'A full large-group reservation layout for birthdays, company dinners, and special celebrations above fifteen guests.',
                'availability_hint' => 'Perfect when the anniversaire group needs one table zone for 20 people.',
                'image_url' => '/images/tables/coffee-bar-six.jpg',
                'price_note' => 'Large birthday group',
                'is_featured' => true,
            ],
        ];

        foreach ($tables as $table) {
            CafeTable::query()->updateOrCreate(
                ['slug' => $table['slug']],
                $table,
            );
        }
    }
}
