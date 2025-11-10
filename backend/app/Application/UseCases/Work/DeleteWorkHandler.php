<?php

namespace App\Application\UseCases\Work;

use App\Domain\Work\Services\WorkService;

class DeleteWorkHandler
{
    public function __construct(private WorkService $service) {}

    public function execute(int $id): void
    {
        $this->service->deleteWork($id);
    }
}
