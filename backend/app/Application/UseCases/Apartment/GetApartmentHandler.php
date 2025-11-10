<?php

namespace App\Application\UseCases\Apartment;

use App\Domain\Apartment\Services\ApartmentService;
use App\Domain\Ports\ApartmentRepositoryInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class GetApartmentHandler
{
    public function __construct(private readonly ApartmentService $service) {}

    public function execute(int $id): \App\Domain\Entities\Apartment
    {
        $apartment = $this->service->getApartment($id);

        if (!$apartment) {
            throw new NotFoundHttpException("Apartment with id {$id} not found");
        }

        return $apartment;
    }
}
