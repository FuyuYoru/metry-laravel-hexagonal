<?php
namespace App\Domain\Ports;

use App\Domain\Entities\ApartmentWork;
use OrderBy;

interface ApartmentWorkRepositoryInterface
{
    public function findById(int $id): ?ApartmentWork;
    public function findAll(array $filters = [], ?OrderBy $orderBy = null, int $offset = 0, int $count = 50): array;
    public function save(ApartmentWork $apartmentWork): ApartmentWork;
    public function delete(ApartmentWork $apartmentWork): void;
}
