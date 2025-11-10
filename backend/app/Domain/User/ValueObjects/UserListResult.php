<?php
namespace App\Domain\User\ValueObjects;

use App\Domain\Entities\User;
final class UserListResult
{
    /** @var User[] */
    public array $items;
    public int $total;

    public function __construct(array $items, int $total)
    {
        $this->items = $items;
        $this->total = $total;
    }
}
