<?php
namespace App\Domain\Common\ValueObjects;

use App\Domain\Common\FilterOperator;

class Filter
{
    public function __construct(
        public readonly string $field,
        public readonly FilterOperator $operator,
        public readonly mixed $value
    ) {}
}
