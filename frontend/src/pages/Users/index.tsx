import React, { useState } from 'react';
import { Input, Card, Space, Button } from 'antd';
import { UserFilter } from '@entities/User/model/types';
import { UsersTable } from '@features/User/ui/UsersTable';
import { FilterOperator } from '@shared/types/Filter';
import { useModal } from '@app/providers/ModalProvider';

export const UsersPage: React.FC = () => {
    const [filter, setFilter] = useState<UserFilter>({});
    const { openModal } = useModal();

    const handleSearch = (value: string) => {
        setFilter(prev => {
            if (!value.trim()) {
                const { login, ...rest } = prev;
                return rest;
            }

            return { ...prev, login: { operator: FilterOperator.EQ, value } };
        });
    };

    return (
        <Card title="Таблица пользователей">
            <Space style={{ marginBottom: 16 }}>
                <Input.Search
                    placeholder="Поиск по логину"
                    allowClear
                    onSearch={handleSearch}
                    style={{ width: 300 }}
                />
                <Button type="primary" onClick={() => openModal('CreateUser')}>
                    Создать пользователя
                </Button>
            </Space>

            <UsersTable filter={filter} />
        </Card>
    );
};
