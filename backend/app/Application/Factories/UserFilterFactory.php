<?php

namespace App\Application\Factories;

use App\Domain\Common\FilterOperator;

class UserFilterFactory extends AbstractFilterFactory
// Фильтр поиска для сущности "Пользователь"
{
    protected static function allowedFields(): array
    {
        return ["id",'login', 'email', 'firstname', 'lastname', 'role', 'is_blocked'];
    }

    protected static function allowedOperators(): array
    // Для простоты реализации - только 4 варианта оператора
    {
        return [
            FilterOperator::EQ->value, FilterOperator::NE->value, FilterOperator::IN->value, FilterOperator::NIN->value
        ];
    }
}
