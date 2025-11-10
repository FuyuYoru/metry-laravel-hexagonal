<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'login' => 'admin',
            'firstname' => 'Админ',
            'lastname'  => 'Главный',
            'password' => Hash::make('admin'),
            'role' => 'admin',
            'is_blocked' => false
        ]);

        User::create([
            'login' => 'master1',
            'firstname' => 'Мастер',
            'lastname'  => '1',
            'password' => Hash::make('master1'),
            'role' => 'master',
            'is_blocked' => false
        ]);

        User::create([
            'login' => 'master2',
            'firstname' => 'Мастер',
            'lastname'  => '2',
            'password' => Hash::make('master2'),
            'role' => 'master',
            'is_blocked' => false
        ]);

    }
}
