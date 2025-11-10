<?php

namespace App\Infrastructure\Repositories;

use App\Domain\Entities\ApartmentWork;
use App\Domain\Entities\Work;
use App\Domain\Entities\User;
use App\Domain\Ports\ApartmentWorkRepositoryInterface;
use App\Infrastructure\Helpers\EloquentFilterMapper;
use App\Models\ApartmentWork as EloquentApartmentWork;
use Illuminate\Support\Carbon;
use OrderBy;

class EloquentApartmentWorkRepository implements ApartmentWorkRepositoryInterface
{
    public function findById(int $id): ?ApartmentWork
    {
        $model = EloquentApartmentWork::with(['work', 'executor'])->find($id);
        return $model ? $this->mapModelToEntity($model) : null;
    }

    public function findAll(array $filters = [], OrderBy|null $orderBy = null, int $offset = 0, int $count = 50): array
    {
        $query = EloquentApartmentWork::query()->with(['work', 'executor']);

        $query = EloquentFilterMapper::applyFilters($query, $filters);
        $query = EloquentFilterMapper::applyOrder($query, $orderBy);

        return $query->offset($offset)->limit($count)->get()->map(fn($m) => $this->mapModelToEntity($m))->all();
    }

    public function save(ApartmentWork $apartmentWork): ApartmentWork
    {
        $model = $apartmentWork->id ? EloquentApartmentWork::find($apartmentWork->id) : new EloquentApartmentWork();

        $model->apartment_id = $apartmentWork->apartmentId;
        $model->work_id = $apartmentWork->workId;
        $model->executor_id = $apartmentWork->executorId;
        $model->status = $apartmentWork->status;
        $model->performed_at = $apartmentWork->performedAt;
        $model->price = $apartmentWork->price;
        $model->note = $apartmentWork->note;

        $model->save();

        return $this->mapModelToEntity($model);
    }

    public function delete(ApartmentWork $apartmentWork): void
    {
        $model = EloquentApartmentWork::find($apartmentWork->id);
        if ($model) $model->delete();
    }

    private function mapModelToEntity(EloquentApartmentWork $model): ApartmentWork
    {
        return new ApartmentWork(
            id: $model->id,
            apartmentId: $model->apartment_id,
            workId: $model->work_id,
            executorId: $model->executor_id,
            status: $model->status,
            performedAt: $model->performed_at ? Carbon::parse($model->performed_at)->toDateTimeString() : null,
            price: $model->price,
            note: $model->note,
            work: $model->work ? new Work(
                id: $model->work->id,
                title: $model->work->title,
                price: (float)$model->work->price,
                unit: $model->work->unit
            ) : null,
            executor: $model->executor ? new User(
                id: $model->executor->id,
                login: $model->executor->login,
                firstname: $model->executor->firstname,
                lastname: $model->executor->lastname,
                email: $model->executor->email,
                password: '', // не отдаём
                role: $model->executor->role,
                isBlocked: $model->executor->is_blocked
            ) : null
        );
    }
}
