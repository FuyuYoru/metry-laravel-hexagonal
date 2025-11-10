<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Apartment extends Model
{
    protected $fillable = ['address','number','note'];

    public function works()
    {
        return $this->hasMany(ApartmentWork::class);
    }
}
