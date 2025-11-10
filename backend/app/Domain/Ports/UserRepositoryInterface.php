<?php

namespace App\Domain\Ports;

use App\Domain\Entities\User;
use App\Domain\User\ValueObjects\UserListResult;

interface UserRepositoryInterface
{
    public function findById(int $id): ?User;

    public function findByLogin(string $login): ?User;

    public function findAll(array $filters, \OrderBy|null $orderBy, int $offset, int $count): UserListResult;

    public function save(User $user): User;

    public function delete(User $user): void;
}

