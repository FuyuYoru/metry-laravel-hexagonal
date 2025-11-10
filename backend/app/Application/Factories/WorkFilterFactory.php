<?php

namespace App\Application\Factories;

use App\Domain\Common\FilterOperator;

class WorkFilterFactory extends AbstractFilterFactory
{
    protected static function allowedFields(): array
    {
        return ['id', 'price'];
    }

    protected static function allowedOperators(): array
        // Для простоты реализации - только 4 варианта оператора
    {
        return [
            FilterOperator::EQ, FilterOperator::NE, FilterOperator::IN, FilterOperator::NIN
        ];
    }
}
