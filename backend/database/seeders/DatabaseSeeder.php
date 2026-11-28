<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * A single admin account for the Filament panel, then the Mastermind
     * demo catalogue (electronics + digital products).
     */
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@mastermind.test'],
            [
                'name' => 'Mastermind Admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ],
        );

        $this->call(CatalogSeeder::class);
    }
}
