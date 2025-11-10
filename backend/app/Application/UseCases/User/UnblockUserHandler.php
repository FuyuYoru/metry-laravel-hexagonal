<?php
namespace App\Application\UseCases\User;

use App\Domain\User\Services\UserService;

class UnblockUserHandler
{
    public function __construct(private UserService $service) {}

    public function execute(int $id): void
    {
        $this->service->unblockUser($id);
    }
}
