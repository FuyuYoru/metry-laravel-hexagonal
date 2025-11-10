<?php
namespace App\Domain\ApartmentWork\Services;

use App\Domain\Entities\ApartmentWork;
use App\Domain\Ports\ApartmentWorkRepositoryInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ApartmentWorkService
{
    public function __construct(private readonly ApartmentWorkRepositoryInterface $apartmentWorkRepository) {}

    public function get(int $id): ApartmentWork
    {
        $work = $this->apartmentWorkRepository->findById($id);
        if (!$work) throw new NotFoundHttpException('Apartment work not found');
        return $work;
    }

    public function getAll(array $filters = [], \OrderBy $orderBy = null, int $offset = 0, int $count = 50): array
    {
        return $this->apartmentWorkRepository->findAll($filters, null, $offset, $count);
    }

    public function assign(array $data): ApartmentWork
    {
        $work = new ApartmentWork(
            id: null,
            apartmentId: $data['apartment_id'],
            workId: $data['work_id'],
            executorId: $data['executor_id'] ?? null,
            status: $data['status'] ?? 'pending',
            performedAt: $data['performed_at'] ?? null,
            price: $data['price'] ?? null,
            note: $data['note'] ?? null
        );

        return $this->apartmentWorkRepository->save($work);
    }

    public function update(int $id, array $data): ApartmentWork
    {
        $work = $this->get($id);

        $work->executorId = $data['executor_id'] ?? $work->executorId;
        $work->status = $data['status'] ?? $work->status;
        $work->performedAt = $data['performed_at'] ?? $work->performedAt;
        $work->price = $data['price'] ?? $work->price;
        $work->note = $data['note'] ?? $work->note;

        return $this->apartmentWorkRepository->save($work);
    }

    public function delete(int $id): void
    {
        $work = $this->get($id);
        $this->apartmentWorkRepository->delete($work);
    }
}
