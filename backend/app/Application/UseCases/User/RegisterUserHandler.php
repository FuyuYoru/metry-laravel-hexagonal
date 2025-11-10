<?php
namespace App\Application\UseCases\User;

use App\Domain\Entities\User;
use App\Domain\User\Services\UserService;

class RegisterUserHandler
{
    public function __construct(private UserService $service) {}

    public function execute(array $data): User
    {
        return $this->service->register($data);
    }
}
