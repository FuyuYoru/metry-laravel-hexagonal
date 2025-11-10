<?php

namespace App\Domain\User\Services;

use App\Domain\User\ValueObjects\UserListResult;
use App\Domain\Ports\UserRepositoryInterface;
use App\Domain\Entities\User;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class UserService
{
    public function __construct(private readonly UserRepositoryInterface $userRepository) {}
    public function register(array $data): User
    {
        $user = new User(
            id: null,
            login: $data['login'],
            email: $data['email'] ?? null,
            firstname: $data['firstname'],
            lastname: $data['lastname'],
            password: bcrypt($data['password']),
            role: $data['role'] ?? 'master',
        );

        return $this->userRepository->save($user);
    }

    public function blockUser(int $id): ?User
    {
        $user = $this->userRepository->findById($id);
        if ($user) {
            $user->block();
            return $this->userRepository->save($user);
        }

        return null;
    }

    public function unblockUser(int $id): ?User
    {
        $user = $this->userRepository->findById($id);
        if ($user) {
            $user->unblock();
            return $this->userRepository->save($user);
        }

        return null;
    }
    public function getUser(int $id): ?User
    {
        $user = $this->userRepository->findById($id);
        return $user;
    }

    public function updateUser(int $id, array $data): ?User
    {
        $user = $this->userRepository->findById($id);
        if (!$user) return null;

        $user->firstname = $data['firstname'] ?? $user->firstname;
        $user->lastname = $data['lastname'] ?? $user->lastname;
        $user->email = $data['email'] ?? $user->email;
        if (isset($data['password'])) {
            $user->password = bcrypt($data['password']);
        }
        if (isset($data['role'])) {
            $user->role = $data['role'];
        }
        $user->isBlocked = $data['is_blocked'] ?? $user->isBlocked;

        return $this->userRepository->save($user);
    }

    public function getUsers(array $filters = [], \OrderBy $orderBy = null, int $offset = 0, int $count = 50): UserListResult
    {
        return $this->userRepository->findAll($filters, $orderBy, $offset, $count);
    }

}
