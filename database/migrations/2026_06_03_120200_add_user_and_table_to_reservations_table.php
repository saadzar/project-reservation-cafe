<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->foreignId('user_id')
                ->nullable()
                ->after('id')
                ->constrained()
                ->nullOnDelete();
            $table->foreignId('table_id')
                ->nullable()
                ->after('user_id')
                ->constrained('cafe_tables')
                ->nullOnDelete();

            $table->index(['table_id', 'reservation_date', 'reservation_time'], 'reservations_table_slot_index');
        });
    }

    
    public function down(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->dropIndex('reservations_table_slot_index');
            $table->dropConstrainedForeignId('table_id');
            $table->dropConstrainedForeignId('user_id');
        });
    }
};
