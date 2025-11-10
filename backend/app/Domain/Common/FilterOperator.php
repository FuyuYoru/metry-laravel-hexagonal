<?php

namespace App\Domain\Common;

enum FilterOperator: string
{
    case EQ = 'eq';
    case NE = 'ne';
    case IN = 'in';
    case NIN = 'nin';
    case GT = 'gt';
    case GTE = 'gte';
    case LT = 'lt';
    case LTE = 'lte';
    case LIKE = 'like';
}
