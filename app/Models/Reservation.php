<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reservation extends Model
{
    public const STATUS_PENDING = 'pending';

    public const STATUS_CONFIRMED = 'confirmed';

    public const STATUS_CANCELLED = 'cancelled';

    public const STATUS_COMPLETED = 'completed';

    public const ADMIN_STATUSES = [
        self::STATUS_PENDING,
        self::STATUS_CONFIRMED,
        self::STATUS_CANCELLED,
        self::STATUS_COMPLETED,
    ];

    public const BLOCKING_STATUSES = [
        self::STATUS_PENDING,
        self::STATUS_CONFIRMED,
    ];

    protected $fillable = [
        'user_id',
        'table_id',
        'customer_name',
        'phone',
        'reservation_date',
        'reservation_time',
        'guests',
        'table_area',
        'notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'reservation_date' => 'date:Y-m-d',
            'guests' => 'integer',
        ];
    }

    public function scopeUpcoming(Builder $query): Builder
    {
        $today = now()->toDateString();
        $currentTime = now()->format('H:i');

        return $query->where(function (Builder $builder) use ($today, $currentTime) {
            $builder
                ->whereDate('reservation_date', '>', $today)
                ->orWhere(function (Builder $nestedBuilder) use ($today, $currentTime) {
                    $nestedBuilder
                        ->whereDate('reservation_date', $today)
                        ->where('reservation_time', '>=', $currentTime);
                });
        });
    }

    public function scopeVisibleToGuests(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_CONFIRMED);
    }

    public function scopeBlocking(Builder $query): Builder
    {
        return $query->whereIn('status', self::BLOCKING_STATUSES);
    }

    public function table(): BelongsTo
    {
        return $this->belongsTo(CafeTable::class, 'table_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
