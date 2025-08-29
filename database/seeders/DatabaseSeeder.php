<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();
        \App\Models\User::create([
            "full_name" => "Landz Dev",
            "email_address" => "landz@dev.com",
            "roles" => ["Author", "Editor", "Subscriber", "Administrator"]
        ]);
    }
}
