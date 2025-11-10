<?php

namespace App\Application\UseCases\Work;

use App\Domain\Work\Services\WorkService;
use Illuminate\Support\Facades\Validator;
use App\Domain\Entities\Work;

class UpdateWorkHandler
{
    public function __construct(private readonly WorkService $service) {}

    public function execute(int $id, array $data): Work
    {
        $validated = Validator::make($data, [
            'title' => 'sometimes|string|min:2|max:255',
            'price' => 'sometimes|numeric|min:0',
            'unit'  => 'sometimes|nullable|string|max:50',
        ])->validate();

        return $this->service->updateWork($id, $validated);
    }
}
