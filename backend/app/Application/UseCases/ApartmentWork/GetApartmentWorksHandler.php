<?php

namespace App\Application\UseCases\ApartmentWork;

use App\Application\Factories\ApartWorkFilterFactory;
use App\Domain\ApartmentWork\Services\ApartmentWorkService;

class GetApartmentWorksHandler
{
    public function __construct(private readonly ApartmentWorkService $service) {}

    public function execute(array $filters = [], array $orderBy = [], int $offset = 0, int $count = 50): array
    {
        $filterObjects = ApartWorkFilterFactory::fromArray($filters);
        return $this->service->getAll($filterObjects, null, $offset, $count);
    }
}
