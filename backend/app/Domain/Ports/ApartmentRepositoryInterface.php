<?php
namespace App\Domain\Ports;

use App\Domain\Entities\Apartment;
use OrderBy;

interface ApartmentRepositoryInterface
{
    public function findById(int $id): ?Apartment;
    public function findAll(array $filters = [], ?OrderBy $orderBy = null, int $offset = 0, int $count = 50): array;
    public function save(Apartment $apartment): Apartment;
    public function delete(Apartment $apartment): void;
}
