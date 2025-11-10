<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ApartmentWork extends Model
{
    protected $table = 'apartment_work';
    protected $fillable = ['apartment_id','work_id','executor_id','status','performed_at','price','note'];

    public function apartment()
    {
        return $this->belongsTo(Apartment::class);
    }

    public function work()
    {
        return $this->belongsTo(Work::class);
    }

    public function executor()
    {
        return $this->belongsTo(User::class, 'executor_id');
    }
}
