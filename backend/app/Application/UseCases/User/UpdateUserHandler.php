<?php
namespace App\Application\UseCases\User;

use App\Domain\Entities\User;
use App\Domain\User\Services\UserService;

class UpdateUserHandler
{
    public function __construct(private UserService $service) {}

    public function execute(int $id, array $data): User
    {
        return $this->service->updateUser($id, $data);
    }
}
