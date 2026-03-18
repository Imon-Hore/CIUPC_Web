<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    protected $table = 'galleries';

    protected $fillable = [
        'title',
        'description',
        'image_url',
        'additional_images',
        'category',
        'event_id',
        'activity_date',
        'views_count',
    ];

    protected $casts = [
        'additional_images' => 'json',
        'activity_date' => 'datetime',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class)->nullable();
    }

    public function incrementViews()
    {
        $this->increment('views_count');
    }
}
