<?php

namespace App\Application\UseCases\ApartmentWork;

use App\Domain\ApartmentWork\Services\ApartmentWorkService;
use App\Domain\Entities\ApartmentWork;

class AssignApartmentWorkHandler
{
    public function __construct(private ApartmentWorkService $service) {}

    public function execute(array $all): ApartmentWork
    {
        return $this->service->assign($all);
    }
}
