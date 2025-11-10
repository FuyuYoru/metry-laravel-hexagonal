import React, { useState, useCallback } from 'react';
import { Input, Card, Space, Button } from 'antd';
import { FilterOperator } from '@shared/types/Filter';
import { useModal } from '@app/providers/ModalProvider';
import { ApartmentFilter } from '@entities/Apartment/model/types';
import { ApartmentsTable } from '@features/Apartment/ui/ApartmentsTable';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { getListApartmentsThunk } from '@entities/Apartment/model/thunks';

export const ApartmentsPage: React.FC = () => {
    const [filter, setFilter] = useState<ApartmentFilter>({});
    const { openModal } = useModal();
    const dispatch = useAppDispatch();

    const handleSearch = (value: string) => {
        setFilter(prev => {
            if (!value.trim()) {
                const { address, ...rest } = prev;
                return rest;
            }
            return { ...prev, address: { operator: FilterOperator.EQ, value } };
        });
    };

    const handleRefresh = useCallback(() => {
        dispatch(getListApartmentsThunk({ filter }));
    }, [dispatch, filter]);

    return (
        <Card title="Таблица объектов">
            <Space style={{ marginBottom: 16 }}>
                <Input.Search
                    placeholder="Поиск по адресу"
                    allowClear
                    onSearch={handleSearch}
                    style={{ width: 300 }}
                />
                <Button
                    type="primary"
                    onClick={() =>
                        openModal('CreateApartment', {
                            onSuccess: handleRefresh,
                        })
                    }
                >
                    Создать объект
                </Button>
            </Space>

            <ApartmentsTable filter={filter} />
        </Card>
    );
};
