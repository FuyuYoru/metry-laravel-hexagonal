<?php

namespace App\Application\UseCases\Apartment;

use App\Domain\Apartment\Services\ApartmentService;

class DeleteApartmentHandler
{

    public function __construct(private readonly ApartmentService $service) {}

    public function execute(int $id): void
    {
        $this->service->deleteApartment($id);
    }
}
