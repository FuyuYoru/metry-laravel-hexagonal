<?php
namespace App\Domain\Entities;

class User
{
    public function __construct(
        public ?int $id,
        public string $login,
        public ?string $email,
        public string $firstname,
        public string $lastname,
        public string $password,
        public string $role = 'master',
        public bool $isBlocked = false,
    ) {}

    public function block(): void
    {
        $this->isBlocked = true;
    }

    public function unblock(): void
    {
        $this->isBlocked = false;
    }
}
