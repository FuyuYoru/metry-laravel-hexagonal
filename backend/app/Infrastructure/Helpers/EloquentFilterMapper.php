<?php

namespace App\Infrastructure\Helpers;

use App\Domain\Common\FilterOperator;
use App\Domain\Common\ValueObjects\Filter;
use Illuminate\Database\Eloquent\Builder;

class EloquentFilterMapper
{
    /**
     * Преобразует фильтрый из доменного слоя в Eloquent-запрос
     */
    public static function applyFilters(Builder $query, array $filters): Builder
    {
        foreach ($filters as $filter) {
            if (!$filter instanceof Filter) {
                continue;
            }

            switch ($filter->operator) {
                case FilterOperator::EQ:
                    $query->where($filter->field, '=', $filter->value);
                    break;

                case FilterOperator::NE:
                    $query->where($filter->field, '!=', $filter->value);
                    break;

                case FilterOperator::IN:
                    $query->whereIn($filter->field, is_array($filter->value) ? $filter->value : [$filter->value]);
                    break;

                case FilterOperator::NIN:
                    $query->whereNotIn($filter->field, is_array($filter->value) ? $filter->value : [$filter->value]);
                    break;

                case FilterOperator::LIKE:
                    $query->where($filter->field, 'like', "%{$filter->value}%");
                    break;

                case FilterOperator::GT:
                    $query->where($filter->field, '>', $filter->value);
                    break;

                case FilterOperator::LT:
                    $query->where($filter->field, '<', $filter->value);
                    break;

                case FilterOperator::GTE:
                    $query->where($filter->field, '>=', $filter->value);
                    break;

                case FilterOperator::LTE:
                    $query->where($filter->field, '<=', $filter->value);
                    break;

                default:
                    break;
            }
        }

        return $query;
    }

    /**
     * Применяет сортировку
     */
    public static function applyOrder(Builder $query, ?\OrderBy $orderBy): Builder
    {
        if (!$orderBy) {
            return $query;
        }

        $query->orderBy($orderBy->field, $orderBy->direction);
        return $query;
    }
}
