<?php
namespace App\Domain\Entities;

class ApartmentWork
{
    public function __construct(
        public ?int $id,
        public int $apartmentId,
        public int $workId,
        public ?int $executorId = null,
        public string $status = 'pending',
        public ?string $performedAt = null,
        public ?float $price = null,
        public ?string $note = null,
        public ?Work $work = null,
        public ?User $executor = null
    ) {}
}
