<?php

namespace App\Infrastructure\Http\Controllers;

use App\Application\UseCases\ApartmentWork\{
    GetApartmentWorkHandler,
    GetApartmentWorksHandler,
    AssignApartmentWorkHandler,
    UpdateApartmentWorkHandler,
    DeleteApartmentWorkHandler
};
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class ApartmentWorkController extends Controller
{
    public function __construct(
        private GetApartmentWorkHandler    $getHandler,
        private GetApartmentWorksHandler   $getAllHandler,
        private AssignApartmentWorkHandler $assignHandler,
        private UpdateApartmentWorkHandler $updateHandler,
        private DeleteApartmentWorkHandler $deleteHandler
    ){}

    public function show(int $id)
    {
        return response()->json(['success' => true, 'data' => $this->getHandler->execute($id)]);
    }

    public function index(Request $request)
    {
        $filters = $request->input('filter', []);
        $orderBy = $request->input('order_by', []);
        $offset = (int)$request->input('offset', 0);
        $count = (int)$request->input('count', 50);
        return response()->json(['success' => true, 'data' => $this->getAllHandler->execute($filters, $orderBy, $offset, $count)]);
    }

    public function store(Request $request)
    {
        return response()->json(['success' => true, 'data' => $this->assignHandler->execute($request->all())], 201);
    }

    public function update(Request $request, int $id)
    {
        return response()->json(['success' => true, 'data' => $this->updateHandler->execute($id, $request->all())]);
    }

    public function destroy(int $id): \Illuminate\Http\JsonResponse
    {
        $this->deleteHandler->execute($id);
        return response()->json(['success' => true]);
    }
}
