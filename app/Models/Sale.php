<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Sale extends Model
{
    use HasFactory;

    protected $fillable = [
        'status',
        'pack',
        'world',
        'buy_total_wl',
        'sell_total_wl',
        'tax_total_wl',
    ];
}
