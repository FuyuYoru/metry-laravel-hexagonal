<?php

namespace App\Application\UseCases\Apartment;

use App\Domain\Apartment\Services\ApartmentService;

class UpdateApartmentHandler
{
    public function __construct(private readonly ApartmentService $service) {}

    public function execute(int $id, array $all): \App\Domain\Entities\Apartment
    {
        return $this->service->updateApartment($id, $all);
    }
}
