<?php
namespace App\Domain\Entities;

class Apartment
{
    public function __construct(
        public ?int $id,
        public ?string $address = null,
        public ?string $number = null,
        public ?string $note = null,
    ) {}
}
