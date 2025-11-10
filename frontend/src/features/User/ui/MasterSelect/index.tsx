import React, { useEffect } from 'react';
import { Select, Spin } from 'antd';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { RootState } from '@app/store/rootStore';
import { getListUsersThunk } from '@entities/User/model/thunks';
import { FilterOperator } from '@shared/types/Filter';

export const MasterSelect: React.FC<{ value?: number; onChange?: (value: number) => void }> = ({ value, onChange }) => {
    const dispatch = useAppDispatch();
    const { entities, lists, loading } = useSelector((state: RootState) => state.users);
    const filter = {
        role: {
            operator: FilterOperator.EQ,
            value: 'master'
        }
    }
    const listKey = JSON.stringify({ filter, order: undefined, offset: 0, count: 100 });
    const list = lists[listKey];

    useEffect(() => {
        if (!list) {
            dispatch(getListUsersThunk({
                filter,
                offset: 0,
                count: 100
            }));
        }
    }, [dispatch, list]);

    const data = list?.ids.map((id) => entities[id]).filter(Boolean) || [];

    return (
        <Select
            value={value}
            onChange={onChange}
            placeholder="Выберите исполнителя"
            loading={loading}
            style={{ width: '100%' }}
            allowClear
            notFoundContent={loading ? <Spin size="small" /> : 'Нет данных'}
        >
            {data.map((u) => (
                <Select.Option key={u.id} value={u.id}>
                    {u.lastname + ' ' + u.firstname}
                </Select.Option>
            ))}
        </Select>
    );
};
