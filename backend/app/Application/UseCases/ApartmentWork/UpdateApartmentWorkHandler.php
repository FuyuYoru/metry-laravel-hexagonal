<?php

namespace App\Application\UseCases\ApartmentWork;

use App\Domain\ApartmentWork\Services\ApartmentWorkService;
use App\Domain\Entities\ApartmentWork;

class UpdateApartmentWorkHandler
{

    public function __construct(private ApartmentWorkService $service) {}

    public function execute(int $id, array $data): ApartmentWork
    {
        return $this->service->update($id, $data);
    }
}
