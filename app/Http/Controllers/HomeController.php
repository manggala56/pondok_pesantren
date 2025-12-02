<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\HeroSection;
use App\Models\Stat;
use App\Models\Program;
use App\Models\Event;
use App\Models\Testimonial;
use App\Models\News;
use App\Models\Gallery;
use App\Models\HomeSetting;
use App\Models\AboutSetting;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('Welcome', [
            'heroSection' => HeroSection::first(),
            'stats' => Stat::all(),
            'programs' => Program::all(),
            'events' => Event::orderBy('date')->take(3)->get(),
            'testimonials' => Testimonial::all(),
            'homeSettings' => HomeSetting::first(),
        ]);
    }

    public function about()
    {
        return Inertia::render('About', [
            'aboutSettings' => AboutSetting::first(),
        ]);
    }

    public function news()
    {
        return Inertia::render('News/Index', [
            'news' => News::latest()->get()
        ]);
    }

    public function newsDetail($slug)
    {
        $news = News::where('slug', $slug)->firstOrFail();
        return Inertia::render('News/Show', [
            'news' => $news
        ]);
    }

    public function gallery()
    {
        return Inertia::render('Gallery', [
            'images' => Gallery::all()
        ]);
    }
}
