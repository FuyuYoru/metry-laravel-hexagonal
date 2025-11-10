<?php

namespace App\Infrastructure\Http\Controllers;

use App\Infrastructure\Http\Resources\UserResource;
use App\Application\UseCases\User\{
    GetUserHandler,
    RegisterUserHandler,
    UpdateUserHandler,
    BlockUserHandler,
    UnblockUserHandler,
    GetUsersHandler
};
use App\Domain\Exceptions\UserNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class UserController extends Controller
{
    public function __construct(
        private readonly GetUserHandler      $getUserHandler,
        private readonly RegisterUserHandler $registerUserHandler,
        private readonly UpdateUserHandler   $updateUserHandler,
        private readonly BlockUserHandler    $blockUserHandler,
        private readonly UnblockUserHandler  $unblockUserHandler,
        private readonly GetUsersHandler     $getUsersHandler,
    ) {}

    public function show(int $id): \Illuminate\Http\JsonResponse
    {
        try {
            $user = $this->getUserHandler->execute($id);
            return response()->json(['success' => true, 'data' => new UserResource($user)]);
        } catch (UserNotFoundException $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 404);
        }
    }

    public function current(Request $request): \Illuminate\Http\JsonResponse
    {
        $user = $request->user(); // получает текущего аутентифицированного пользователя через Sanctum

        if (!$user) {
            return response()->json(['success' => false, 'error' => 'Not authenticated'], 401);
        }

        return response()->json(['success' => true, 'data' => $user]);
    }

    public function index(Request $request): \Illuminate\Http\JsonResponse
    {
        $filters = $request->input('filter', []);
        $orderBy = $request->input('order_by', []);
        $offset = (int)$request->input('offset', 0);
        $count = (int)$request->input('count', 50);

        $users = $this->getUsersHandler->execute($filters, $orderBy, $offset, $count);
        return response()->json(['success' => true, 'data' => UserResource::collection($users->items), 'total' => $users->total]);
    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {
        $user = $this->registerUserHandler->execute($request->all());
        return response()->json(['success' => true, 'data' => new UserResource($user)], 201);
    }

    public function update(Request $request, int $id): \Illuminate\Http\JsonResponse
    {
        $user = $this->updateUserHandler->execute($id, $request->all());
        return response()->json(['success' => true, 'data' => new UserResource($user)]);
    }

}
