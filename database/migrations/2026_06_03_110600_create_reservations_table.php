<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->string('customer_name');
            $table->string('phone', 30);
            $table->date('reservation_date');
            $table->string('reservation_time', 5);
            $table->unsignedTinyInteger('guests');
            $table->string('table_area', 40);
            $table->text('notes')->nullable();
            $table->string('status', 20)->default('confirmed');
            $table->timestamps();

            $table->index(['reservation_date', 'reservation_time']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
