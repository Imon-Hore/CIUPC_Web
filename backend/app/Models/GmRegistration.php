<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GmRegistration extends Model
{
    protected $fillable = [
        'user_id',
        'registration_fee',
        'fee_paid',
        'payment_method',
        'transaction_id',
        'paid_at',
        'verified_by',
        'verification_notes',
        'verified_at',
    ];

    protected $casts = [
        'fee_paid' => 'boolean',
        'paid_at' => 'datetime',
        'verified_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
