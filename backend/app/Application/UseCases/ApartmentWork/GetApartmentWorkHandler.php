<?php

namespace App\Application\UseCases\ApartmentWork;

use App\Domain\ApartmentWork\Services\ApartmentWorkService;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class GetApartmentWorkHandler
{
    public function __construct(private readonly ApartmentWorkService $service) {}

    public function execute(int $id): \App\Domain\Entities\ApartmentWork
    {
        $data = $this->service->get($id);
        if (!$data) {
            throw new NotFoundHttpException("Apartment work with ID $id not found");
        }
        return $data;
    }
}
