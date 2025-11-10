<?php
namespace App\Domain\Work\Services;

use App\Domain\Ports\WorkRepositoryInterface;
use App\Domain\Entities\Work;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class WorkService
{
    public function __construct(private WorkRepositoryInterface $workRepository) {}

    public function getWork(int $id): Work
    {
        $work = $this->workRepository->findById($id);
        if (!$work) {
            throw new NotFoundHttpException('Work not found');
        }
        return $work;
    }

    public function getWorks(array $filters = [],\OrderBy|null $orderBy = null, int $offset = 0, int $count = 50): array
    {
        return $this->workRepository->findAll($filters, $orderBy, $offset, $count);
    }

    public function createWork(array $data): Work
    {
        $work = new Work(
            id: null,
            title: $data['title'],
            price: $data['price'] ?? 0,
            unit: $data['unit'] ?? null
        );
        return $this->workRepository->save($work);
    }

    public function updateWork(int $id, array $data): Work
    {
        $work = $this->getWork($id);

        $work->title = $data['title'] ?? $work->title;
        $work->price = $data['price'] ?? $work->price;
        $work->unit = $data['unit'] ?? $work->unit;

        return $this->workRepository->save($work);
    }

    public function deleteWork(int $id): void
    {
        $work = $this->getWork($id);
        $this->workRepository->delete($work);
    }
}
