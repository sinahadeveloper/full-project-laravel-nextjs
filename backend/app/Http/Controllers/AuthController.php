<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (! Auth::attempt($credentials, remember: false)) {
            return response()->json(['message' => 'Invalid credentials'], 422);
        }

        $request->session()->regenerate();
        $request->session()->put('last_activity', now()->timestamp);

        return response()->json([
            'message' => 'Authenticated',
            'user' => $request->user(),
            'expires_in' => config('session.lifetime') * 60,
        ]);
    }

    public function refresh(Request $request): JsonResponse
    {
        $request->session()->migrate(true);
        $request->session()->put('last_activity', now()->timestamp);

        return response()->json([
            'message' => 'Session refreshed',
            'expires_in' => config('session.lifetime') * 60,
        ]);
    }

    public function session(Request $request): JsonResponse
    {
        return response()->json([
            'authenticated' => true,
            'user' => $request->user(),
            'expires_in' => config('session.lifetime') * 60,
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => $request->user()]);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logged out']);
    }
}
