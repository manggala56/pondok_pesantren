<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Candidate;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class CandidateController extends Controller
{
    public function register()
    {
        return Inertia::render('Register');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:candidates',
            'phone' => 'required|string|max:20',
            'password' => 'required|string|min:8|confirmed',
            'school_origin' => 'nullable|string|max:255',
            'nisn' => 'nullable|string|max:20',
            'address' => 'required|string',
        ]);

        $candidate = Candidate::create([
            'registration_number' => 'PSB-' . date('Y') . '-' . rand(1000, 9999),
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'password' => Hash::make($validated['password']),
            'school_origin' => $validated['school_origin'],
            'nisn' => $validated['nisn'],
            'address' => $validated['address'],
            'status' => 'pending',
            'payment_status' => 'unpaid',
        ]);

        Auth::guard('candidate')->login($candidate);

        return redirect()->route('candidate.dashboard');
    }

    public function login()
    {
        return Inertia::render('Candidate/Login');
    }

    public function authenticate(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::guard('candidate')->attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->intended(route('candidate.dashboard'));
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ]);
    }

    public function dashboard()
    {
        return Inertia::render('Candidate/Dashboard', [
            'candidate' => Auth::guard('candidate')->user(),
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('candidate')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }

    public function downloadCard()
    {
        $candidate = Auth::guard('candidate')->user();

        if ($candidate->payment_status !== 'paid') {
            return back()->withErrors(['message' => 'Pembayaran belum lunas.']);
        }

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.candidate-card', ['candidate' => $candidate]);
        return $pdf->download('kartu-pendaftaran-' . $candidate->registration_number . '.pdf');
    }
}
