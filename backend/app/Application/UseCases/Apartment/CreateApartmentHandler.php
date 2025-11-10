<?php

namespace App\Application\UseCases\Apartment;

use App\Domain\Apartment\Services\ApartmentService;

class CreateApartmentHandler
{
    public function __construct(private readonly ApartmentService $service)
    {
    }

    public function execute(array $data): \App\Domain\Entities\Apartment
    {
        return $this->service->createApartment($data);
    }
}
