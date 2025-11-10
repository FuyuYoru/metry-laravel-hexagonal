<?php

namespace App\Infrastructure\Http\Middleware;

use Closure;

class EnsureAdmin
{
    public function handle($request, Closure $next)
    {
        if (!$request->user() || $request->user()->role !== 'admin') {
            return response()->json(['message' => 'Forbidden resource'], 403);
        }
        return $next($request);
    }
}
