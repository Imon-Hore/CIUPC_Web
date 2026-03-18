<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EventRegistration extends Model
{
    protected $fillable = [
        'event_id',
        'user_id',
        'registered_at',
        'attendance_status',
        'certificate_issued',
        'feedback_provided',
        'feedback_text',
    ];

    protected $casts = [
        'registered_at' => 'datetime',
        'certificate_issued' => 'boolean',
        'feedback_provided' => 'boolean',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
