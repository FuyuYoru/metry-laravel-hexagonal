import React, { useEffect, useMemo, useState } from 'react';
import { Table, TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '@app/store/rootStore';
import { Apartment, ApartmentFilter, ApartmentOrder } from '@entities/Apartment/model/types';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { getListApartmentsThunk } from '@entities/Apartment/model/thunks';
import { useModal } from '@app/providers/ModalProvider';
import { useNavigate } from 'react-router-dom';

interface ApartmentsTableProps {
  filter?: ApartmentFilter;
}

export const ApartmentsTable: React.FC<ApartmentsTableProps> = ({ filter = {} }) => {
  const dispatch = useAppDispatch();
  const { entities, lists, loading } = useSelector((state: RootState) => state.apartments);
  const { openModal } = useModal();
  const navigate = useNavigate()

  const [order, setOrder] = useState<ApartmentOrder | undefined>();
  const [pagination, setPagination] = useState<{ current: number; pageSize: number }>({
    current: 1,
    pageSize: 50,
  });

  const key = useMemo(() => {
    return JSON.stringify({
      filter,
      order,
      offset: (pagination.current - 1) * pagination.pageSize,
      count: pagination.pageSize,
    });
  }, [filter, order, pagination]);

  const listData = lists[key];
  const dataSource: Apartment[] = useMemo(() => {
    if (!listData) return [];
    return listData.ids.map(id => entities[id]).filter(Boolean);
  }, [listData, entities]);

  const columns: ColumnsType<Apartment> = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Адрес', dataIndex: 'address', key: 'address' },
    { title: 'Номер', dataIndex: 'number', key: 'number' },
    { title: 'Примечание', dataIndex: 'note', key: 'note' },
  ];

  useEffect(() => {
    dispatch(
      getListApartmentsThunk({
        filter,
        order,
        offset: (pagination.current - 1) * pagination.pageSize,
        count: pagination.pageSize,
      })
    );
  }, [dispatch, key, filter, order, pagination.current, pagination.pageSize]);

  const handleTableChange: TableProps<Apartment>['onChange'] = (tablePagination, _filters, sorter: any) => {
    let newOrder: ApartmentOrder | undefined;
    if (sorter) {
      newOrder = {};
      if (Array.isArray(sorter)) {
        sorter.forEach(s => {
          if (s.field) newOrder![s.field as string] = s.order === 'ascend' ? 'asc' : 'desc';
        });
      } else if (sorter.field) {
        newOrder = { [sorter.field as string]: sorter.order === 'ascend' ? 'asc' : 'desc' };
      }
    }
    setOrder(newOrder);

    setPagination({
      current: tablePagination.current || 1,
      pageSize: tablePagination.pageSize || 10,
    });
  };

  return (
    <Table<Apartment>
      columns={columns}
      dataSource={dataSource}
      rowKey="id"
      loading={loading}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: listData?.total,
        showSizeChanger: true,
      }}
      onChange={handleTableChange}
      onRow={(record) => ({
        onClick: () => {
          navigate(`/apartments/${record.id}`);
        },
      })}
      style={{ cursor: 'pointer' }}
    />
  );
};
