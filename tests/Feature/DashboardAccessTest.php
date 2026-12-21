<?php

namespace Tests\Feature;

use Tests\TestCase;

class DashboardAccessTest extends TestCase
{
    public function test_visitors_can_open_the_login_page(): void
    {
        $this->get('/admin/login')->assertOk();
    }

    public function test_dashboard_and_settings_require_authentication(): void
    {
        foreach (['/admin/dashboard', '/admin/settings'] as $url) {
            $this->get($url)->assertRedirect('/admin/login');
            $this->getJson($url)->assertUnauthorized();
        }
    }
}
