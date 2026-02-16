<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckSessionExpiry
{
    public function handle(Request $request, Closure $next): Response
    {
        $lastActivity = $request->session()->get('last_activity');
        $lifetimeInSeconds = config('session.lifetime') * 60;

        if ($lastActivity && (now()->timestamp - $lastActivity) > $lifetimeInSeconds) {
            auth()->guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return new JsonResponse([
                'message' => 'Session expired, please login again.',
            ], 401);
        }

        $request->session()->put('last_activity', now()->timestamp);

        return $next($request);
    }
}
