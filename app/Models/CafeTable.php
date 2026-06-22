<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CafeTable extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'area',
        'seats',
        'short_description',
        'availability_hint',
        'image_url',
        'price_note',
        'is_featured',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'seats' => 'integer',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class, 'table_id');
    }
}
