<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = ['name','login','email','password','role','is_blocked'];

    protected $hidden = ['password'];

    // поведение: мастер не может логиниться — проверяется при аутентификации
    public function assignedWorks()
    {
        return $this->hasMany(ApartmentWork::class, 'executor_id');
    }
}
