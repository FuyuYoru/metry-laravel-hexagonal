<?php
namespace App\Domain\Ports;

use App\Domain\Entities\Work;
use OrderBy;

interface WorkRepositoryInterface
{
    public function findById(int $id): ?Work;
    public function findAll(array $filters = [], ?OrderBy $orderBy = null, int $offset = 0, int $count = 50): array;
    public function save(Work $work): Work;
    public function delete(Work $work): void;
}
