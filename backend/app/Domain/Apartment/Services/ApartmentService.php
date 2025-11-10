<?php
namespace App\Domain\Apartment\Services;

use App\Domain\Entities\Apartment;
use App\Domain\Ports\ApartmentRepositoryInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ApartmentService
{
    public function __construct(private ApartmentRepositoryInterface $apartmentRepository) {}

    public function getApartment(int $id): Apartment
    {
        $apartment = $this->apartmentRepository->findById($id);
        if (!$apartment) throw new NotFoundHttpException('Apartment not found');
        return $apartment;
    }

    public function getApartments(array $filters = [], \OrderBy $orderBy = null, int $offset = 0, int $count = 50): array
    {
        return $this->apartmentRepository->findAll($filters, $orderBy, $offset, $count);
    }

    public function createApartment(array $data): Apartment
    {
        $apartment = new Apartment(
            id: null,
            address: $data['address'] ?? null,
            number: $data['number'] ?? null,
            note: $data['note'] ?? null
        );
        return $this->apartmentRepository->save($apartment);
    }

    public function updateApartment(int $id, array $data): Apartment
    {
        $apartment = $this->getApartment($id);

        $apartment->address = $data['address'] ?? $apartment->address;
        $apartment->number = $data['number'] ?? $apartment->number;
        $apartment->note = $data['note'] ?? $apartment->note;

        return $this->apartmentRepository->save($apartment);
    }

    public function deleteApartment(int $id): void
    {
        $apartment = $this->getApartment($id);
        $this->apartmentRepository->delete($apartment);
    }
}
