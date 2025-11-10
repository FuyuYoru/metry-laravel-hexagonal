<?php

namespace App\Application\UseCases\Work;

use App\Domain\Work\Services\WorkService;
use App\Domain\Entities\Work;

class GetWorkHandler
{
    public function __construct(private readonly WorkService $service) {}

    public function execute(int $id): Work
    {
        return $this->service->getWork($id);
    }
}
