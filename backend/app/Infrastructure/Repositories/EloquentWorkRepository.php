<?php

namespace App\Infrastructure\Repositories;

use App\Domain\Entities\Work;
use App\Domain\Ports\WorkRepositoryInterface;
use App\Infrastructure\Helpers\EloquentFilterMapper;
use App\Models\Work as EloquentWork;

class EloquentWorkRepository implements WorkRepositoryInterface
{
    public function findById(int $id): ?Work
    {
        $model = EloquentWork::find($id);
        return $model ? $this->mapModelToEntity($model) : null;
    }

    public function findAll(array $filters = [], \OrderBy|null $orderBy = null, int $offset = 0, int $count = 50): array
    {
        $query = EloquentWork::query();

        $query = EloquentFilterMapper::applyFilters($query, $filters);
        $query = EloquentFilterMapper::applyOrder($query, $orderBy);

        return $query->offset($offset)->limit($count)->get()->map(fn($m) => $this->mapModelToEntity($m))->all();
    }

    public function save(Work $work): Work
    {
        $model = $work->id ? EloquentWork::find($work->id) : new EloquentWork();

        $model->title = $work->title;
        $model->price = $work->price;
        $model->unit = $work->unit;

        $model->save();

        return $this->mapModelToEntity($model);
    }

    public function delete(Work $work): void
    {
        $model = EloquentWork::find($work->id);
        if ($model) $model->delete();
    }

    private function mapModelToEntity(EloquentWork $model): Work
    {
        return new Work(
            id: $model->id,
            title: $model->title,
            price: (float)$model->price,
            unit: $model->unit
        );
    }
}
