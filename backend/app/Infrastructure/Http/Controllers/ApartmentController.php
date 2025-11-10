<?php

namespace App\Infrastructure\Http\Controllers;

use App\Application\UseCases\Apartment\{
    GetApartmentHandler,
    GetApartmentsHandler,
    CreateApartmentHandler,
    UpdateApartmentHandler,
    DeleteApartmentHandler
};
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class ApartmentController extends Controller
{
    public function __construct(
        private GetApartmentHandler    $getHandler,
        private GetApartmentsHandler   $getAllHandler,
        private CreateApartmentHandler $createHandler,
        private UpdateApartmentHandler $updateHandler,
        private DeleteApartmentHandler $deleteHandler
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
        return response()->json(['success' => true, 'data' => $this->createHandler->execute($request->all())], 201);
    }

    public function update(Request $request, int $id)
    {
        return response()->json(['success' => true, 'data' => $this->updateHandler->execute($id, $request->all())]);
    }

    public function destroy(int $id)
    {
        $this->deleteHandler->execute($id);
        return response()->json(['success' => true]);
    }
}
