import React, { useState } from 'react';
import { Input, Card, Space, Button } from 'antd';
import { UserFilter } from '@entities/User/model/types';
import { UsersTable } from '@features/User/ui/UsersTable';
import { FilterOperator } from '@shared/types/Filter';
import { useModal } from '@app/providers/ModalProvider';
import { WorkFilter } from '@entities/Work/model/types';
import { WorksTable } from '@features/Work/ui/WorksTable';

export const WorksPage: React.FC = () => {
    const [filter, setFilter] = useState<WorkFilter>({});
    const { openModal } = useModal();

    const handleSearch = (value: string) => {
        setFilter(prev => {
            if (!value.trim()) {
                const { title, ...rest } = prev;
                return rest;
            }

            return { ...prev, title: { operator: FilterOperator.EQ, value } };
        });
    };

    return (
        <Card title="Таблица работ">
            <Space style={{ marginBottom: 16 }}>
                <Input.Search
                    placeholder="Поиск по названию"
                    allowClear
                    onSearch={handleSearch}
                    style={{ width: 300 }}
                />
                <Button type="primary" onClick={() => openModal('CreateWork')}>
                    Создать работу
                </Button>
            </Space>

            <WorksTable filter={filter} />
        </Card>
    );
};
