<?php

namespace App\Application\Factories;

use App\Domain\Common\FilterOperator;
use App\Domain\Common\ValueObjects\Filter;
use InvalidArgumentException;

abstract class AbstractFilterFactory
{

    protected static function allowedOperators(): array
    {
        return array_map(fn($op) => $op->value, FilterOperator::cases());
    }

    /**
     * Каждый конкретный фильтр определяет свои доступные поля
     */
    abstract protected static function allowedFields(): array;

    public static function fromArray(array $filters): array
    {
        $allowedFields = static::allowedFields();
        $allowedOperators = static::allowedOperators();
        $result = [];

        foreach ($filters as $field => $data) {
            if (!in_array($field, $allowedFields, true)) {
                throw new InvalidArgumentException("Invalid filter field: {$field}", 400);
            }

            if (!isset($data['operator'], $data['value'])) {
                throw new InvalidArgumentException("Filter for '{$field}' must have 'operator' and 'value'", 400);
            }

            $operator = FilterOperator::tryFrom(strtolower($data['operator']));
            if (!$operator) {
                throw new InvalidArgumentException("Invalid operator: {$data['operator']}", 400);
            }

            $result[] = new Filter($field, $operator, $data['value']);
        }

        return $result;
    }
}
