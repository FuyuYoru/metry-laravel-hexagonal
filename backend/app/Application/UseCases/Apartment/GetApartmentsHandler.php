<?php

namespace App\Application\UseCases\Apartment;

use App\Application\Factories\ApartmentFilterFactory;
use App\Domain\Apartment\Services\ApartmentService;

class GetApartmentsHandler
{
    public function __construct(private readonly ApartmentService $service) {}

    public function execute(array $filters = [], array $orderBy = [], int $offset = 0, int $count = 50): array
    {
        $filterObjects = ApartmentFilterFactory::fromArray($filters);

        return $this->service->getApartments($filterObjects, null, $offset, $count);
    }
}
