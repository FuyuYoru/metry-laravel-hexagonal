<?php
namespace App\Infrastructure\Repositories;

use App\Domain\Entities\Apartment;
use App\Domain\Ports\ApartmentRepositoryInterface;
use App\Infrastructure\Helpers\EloquentFilterMapper;
use App\Models\Apartment as EloquentApartment;

class EloquentApartmentRepository implements ApartmentRepositoryInterface
{
    public function findById(int $id): ?Apartment
    {
        $model = EloquentApartment::find($id);
        return $model ? $this->mapModelToEntity($model) : null;
    }

    public function findAll(array $filters = [], \OrderBy|null $orderBy = null, int $offset = 0, int $count = 50): array
    {
        $query = EloquentApartment::query();

        $query = EloquentFilterMapper::applyFilters($query, $filters);
        $query = EloquentFilterMapper::applyOrder($query, $orderBy);

        return $query->offset($offset)->limit($count)->get()->map(fn($m) => $this->mapModelToEntity($m))->all();
    }

    public function save(Apartment $apartment): Apartment
    {
        $model = $apartment->id ? EloquentApartment::find($apartment->id) : new EloquentApartment();

        $model->address = $apartment->address;
        $model->number = $apartment->number;
        $model->note = $apartment->note;

        $model->save();
        return $this->mapModelToEntity($model);
    }

    public function delete(Apartment $apartment): void
    {
        $model = EloquentApartment::find($apartment->id);
        if ($model) $model->delete();
    }

    private function mapModelToEntity(EloquentApartment $model): Apartment
    {
        return new Apartment(
            id: $model->id,
            address: $model->address,
            number: $model->number,
            note: $model->note
        );
    }
}
