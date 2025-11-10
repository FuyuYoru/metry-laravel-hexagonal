<?php
namespace App\Domain\Entities;

class Work
{
    public function __construct(
        public ?int $id,
        public string $title,
        public float $price = 0,
        public ?string $unit = null
    ) {}
}
