<?php

namespace App\Infrastructure\Repositories;

use App\Domain\Ports\UserRepositoryInterface;
use App\Domain\Entities\User;
use App\Domain\User\ValueObjects\UserListResult;
use App\Infrastructure\Helpers\EloquentFilterMapper;
use App\Models\User as EloquentUser;

class EloquentUserRepository implements UserRepositoryInterface
{
    public function findById(int $id): ?User
    {
        $model = EloquentUser::find($id);
        return $model ? $this->mapModelToEntity($model) : null;
    }

    public function findByLogin(string $login): ?User
    {
        $model = EloquentUser::where('login', $login)->first();
        return $model ? $this->mapModelToEntity($model) : null;
    }

    public function findAll(array $filters, \OrderBy|null $orderBy = null, int $offset, int $count): UserListResult
    {
        $query = EloquentUser::query();

        $query = EloquentFilterMapper::applyFilters($query, $filters);
        $query = EloquentFilterMapper::applyOrder($query, $orderBy);

        $total = $query->count();

        $models = $query->offset($offset)->limit($count)->get();

        $items = $models->map(fn($model) => $this->mapModelToEntity($model))->toArray();

        return new UserListResult($items, $total);
    }

    public function save(User $user): User
    {
        $model = $user->id ? EloquentUser::find($user->id) : new EloquentUser();

        $model->login = $user->login;
        $model->email = $user->email;
        $model->firstname = $user->firstname;
        $model->lastname = $user->lastname;
        $model->password = $user->password;
        $model->role = $user->role;
        $model->is_blocked = $user->isBlocked;

        $model->save();

        return $this->mapModelToEntity($model);
    }

    public function delete(User $user): void
    {
        $model = EloquentUser::find($user->id);
        if ($model) {
            $model->delete();
        }
    }

    private function mapModelToEntity(EloquentUser $model): User
    {
        return new User(
            id: $model->id,
            login: $model->login,
            email: $model->email,
            firstname: $model->firstname,
            lastname: $model->lastname,
            password: $model->password,
            role: $model->role,
            isBlocked: $model->is_blocked
        );
    }
}
