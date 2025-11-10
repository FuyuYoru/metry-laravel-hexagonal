// shared/ui/WorkSelect.tsx
import React, { useEffect } from 'react';
import { Select, Spin } from 'antd';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { RootState } from '@app/store/rootStore';
import { getListWorksThunk } from '@entities/Work/model/thunks';

export const WorkSelect: React.FC<{ value?: number; onChange?: (value: number) => void }> = ({ value, onChange }) => {
    const dispatch = useAppDispatch();
    const { entities, lists, loading } = useSelector((state: RootState) => state.works);
    const filter = {}
    const listKey = JSON.stringify({ filter, order: undefined, offset: 0, count: 100 });
    const list = lists[listKey];

    useEffect(() => {
        if (!list) {
            dispatch(getListWorksThunk({ filter, offset: 0, count: 100 }));
        }
    }, [dispatch, list]);

    const data = list?.ids.map((id) => entities[id]).filter(Boolean) || [];

    return (
        <Select
            value={value}
            onChange={onChange}
            placeholder="Выберите работу"
            loading={loading}
            style={{ width: '100%' }}
            notFoundContent={loading ? <Spin size="small" /> : 'Нет данных'}
        >
            {data.map((w) => (
                <Select.Option key={w.id} value={w.id}>
                    {w.title}
                </Select.Option>
            ))}
        </Select>
    );
};
