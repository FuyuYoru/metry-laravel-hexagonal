<?php

namespace App\Application\UseCases\Work;

use App\Domain\Work\Services\WorkService;
use Illuminate\Support\Facades\Validator;
use App\Domain\Entities\Work;

class CreateWorkHandler
{
    public function __construct(private WorkService $service) {}

    public function execute(array $data): Work
    {
        $validated = Validator::make($data, [
            'title' => 'required|string|min:2|max:255',
            'price' => 'required|numeric|min:0',
            'unit'  => 'nullable|string|max:50',
        ])->validate();

        return $this->service->createWork($validated);
    }
}
