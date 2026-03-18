<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Event extends Model
{
    protected $fillable = [
        'title',
        'description',
        'category',
        'event_date',
        'location',
        'event_cover_image',
        'event_images',
        'status',
        'capacity',
        'registered_count',
        'registration_deadline',
        'requirements',
        'highlights',
    ];

    protected $casts = [
        'event_date' => 'datetime',
        'registration_deadline' => 'datetime',
        'event_images' => 'json',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Event registrations
     */
    public function registrations(): HasMany
    {
        return $this->hasMany(EventRegistration::class);
    }

    /**
     * Gallery items for this event
     */
    public function galleryItems(): HasMany
    {
        return $this->hasMany(Gallery::class);
    }

    /**
     * Check if event is ongoing
     */
    public function isOngoing(): bool
    {
        return $this->status === 'ongoing';
    }

    /**
     * Check if registrations are open
     */
    public function isRegistrationOpen(): bool
    {
        return $this->status === 'upcoming' && 
               ($this->registration_deadline === null || $this->registration_deadline->isFuture());
    }

    /**
     * Get registration count
     */
    public function getRegistrationCount(): int
    {
        return $this->registrations()->count();
    }

    /**
     * Check if spots available
     */
    public function hasAvailableSpots(): bool
    {
        if ($this->capacity === null) return true;
        return $this->getRegistrationCount() < $this->capacity;
    }
}

