<?php

namespace App\Application\UseCases\Work;

use App\Application\Factories\WorkFilterFactory;
use App\Domain\Work\Services\WorkService;

class GetWorksHandler
{
    public function __construct(private readonly WorkService $service) {}

    public function execute(array $filters = [], array $orderBy = [], int $offset = 0, int $count = 50): array
    {
        $filterObject = WorkFilterFactory::fromArray($filters);
        return $this->service->getWorks($filterObject, null, $offset, $count);
    }
}
