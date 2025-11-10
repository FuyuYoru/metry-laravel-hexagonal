<?php
namespace App\Application\UseCases\User;

use App\Domain\Entities\User;
use App\Domain\Exceptions\UserNotFoundException;
use App\Domain\User\Services\UserService;

class GetUserHandler
{
    public function __construct(private UserService $service) {}

    public function execute(int $id): User
    {
        $user = $this->service->getUser($id);
        if (!$user) {
            throw new UserNotFoundException("User with ID $id not found");
        }
        return $user;
    }
}
