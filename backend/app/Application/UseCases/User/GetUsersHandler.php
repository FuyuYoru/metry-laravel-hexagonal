<?php
namespace App\Application\UseCases\User;

use App\Application\Factories\UserFilterFactory;
use App\Domain\User\ValueObjects\UserListResult;
use App\Domain\User\Services\UserService;
use App\Domain\Entities\User;

class GetUsersHandler
{
    public function __construct(private UserService $service) {}

    public function execute(array $filters = [], array $orderBy = [], int $offset = 0, int $count = 50): UserListResult
    {
        $filterObjects = UserFilterFactory::fromArray($filters);
        return $this->service->getUsers($filterObjects, null, $offset, $count);
    }
}
