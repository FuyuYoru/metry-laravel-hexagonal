<?php
namespace App\Infrastructure\Http\Controllers;

use App\Application\UseCases\Work\{
    GetWorkHandler, GetWorksHandler, CreateWorkHandler,
    UpdateWorkHandler, DeleteWorkHandler
};
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class WorkController extends Controller
{
    public function __construct(
        private GetWorkHandler $getWorkHandler,
        private GetWorksHandler $getWorksHandler,
        private CreateWorkHandler $createWorkHandler,
        private UpdateWorkHandler $updateWorkHandler,
        private DeleteWorkHandler $deleteWorkHandler
    ) {}

    public function show(int $id)
    {
        $work = $this->getWorkHandler->execute($id);
        return response()->json(['success' => true, 'data' => $work]);
    }

    public function index(Request $request)
    {
        $filters = $request->input('filter', []);
        $orderBy = $request->input('order_by', []);
        $offset = (int)$request->input('offset', 0);
        $count = (int)$request->input('count', 50);

        $works = $this->getWorksHandler->execute($filters, $orderBy, $offset, $count);
        return response()->json(['success' => true, 'data' => $works]);
    }

    public function store(Request $request)
    {
        $work = $this->createWorkHandler->execute($request->all());
        return response()->json(['success' => true, 'data' => $work], 201);
    }

    public function update(Request $request, int $id)
    {
        $work = $this->updateWorkHandler->execute($id, $request->all());
        return response()->json(['success' => true, 'data' => $work]);
    }

    public function destroy(int $id)
    {
        $this->deleteWorkHandler->execute($id);
        return response()->json(['success' => true]);
    }
}
