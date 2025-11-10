<?php

namespace App\Application\UseCases\ApartmentWork;


use App\Domain\ApartmentWork\Services\ApartmentWorkService;

class DeleteApartmentWorkHandler
{
    public function __construct(private ApartmentWorkService $service) {}
    public function execute(int $id)
    {
        $this->service->delete($id);
    }
}
