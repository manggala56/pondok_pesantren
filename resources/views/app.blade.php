<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ isset($site_settings) && $site_settings->site_name ? $site_settings->site_name : config('app.name', 'Laravel') }}</title>

        <!-- Favicon -->
        <link rel="icon" type="image/png" href="{{ isset($site_settings) && $site_settings->site_favicon ? asset('storage/' . $site_settings->site_favicon) : asset('favicon.ico') }}" />

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">

        @php
            $theme = \App\Models\ThemeSetting::first();
            $primary = $theme->primary_color ?? '#1A3C34';
            $secondary = $theme->secondary_color ?? '#D4AF37';
            $font = $theme->font_family ?? 'Figtree';
        @endphp
        <style>
            :root {
                --color-primary: {{ $primary }};
                --color-secondary: {{ $secondary }};
            }
            body {
                font-family: '{{ $font }}', sans-serif !important;
            }
        </style>

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
