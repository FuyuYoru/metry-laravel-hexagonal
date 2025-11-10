<?php

class OrderBy
{
    public function __construct(
        public readonly string $field,
        public readonly string $direction // 'asc' | 'desc'
    ) {}
}
