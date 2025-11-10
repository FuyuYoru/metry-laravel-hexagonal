import React, { useEffect, useMemo, useState } from 'react';
import { Table, TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '@app/store/rootStore';
import { Work, WorkFilter, WorkOrder } from '@entities/Work/model/types';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { getListWorksThunk } from '@entities/Work/model/thunks';
import { useModal } from '@app/providers/ModalProvider';

interface WorksTableProps {
  filter?: WorkFilter;
}

export const WorksTable: React.FC<WorksTableProps> = ({ filter = {} }) => {
  const dispatch = useAppDispatch();
  const { entities, lists, loading } = useSelector((state: RootState) => state.works);
  const { openModal } = useModal();

  // Сортировка и пагинация
  const [order, setOrder] = useState<WorkOrder | undefined>();
  const [pagination, setPagination] = useState<{ current: number; pageSize: number }>({
    current: 1,
    pageSize: 50,
  });

  // Ключ для списка в сторе
  const key = useMemo(() => {
    return JSON.stringify({
      filter,
      order,
      offset: (pagination.current - 1) * pagination.pageSize,
      count: pagination.pageSize,
    });
  }, [filter, order, pagination]);

  const listData = lists[key];
  const dataSource: Work[] = useMemo(() => {
    if (!listData) return [];
    return listData.ids.map(id => entities[id]).filter(Boolean);
  }, [listData, entities]);

  // Колонки
  const columns: ColumnsType<Work> = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Название', dataIndex: 'title', key: 'title' },
    { title: 'Цена', dataIndex: 'price', key: 'price' },
    { title: 'Ед. изм.', dataIndex: 'unit', key: 'unit' },
  ];

  useEffect(() => {
    dispatch(
      getListWorksThunk({
        filter,
        order,
        offset: (pagination.current - 1) * pagination.pageSize,
        count: pagination.pageSize,
      })
    );
  }, [dispatch, key, filter, order, pagination.current, pagination.pageSize]);

  const handleTableChange: TableProps<Work>['onChange'] = (tablePagination, _filters, sorter: any) => {
    // Сортировка
    let newOrder: WorkOrder | undefined;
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

    // Пагинация
    setPagination({
      current: tablePagination.current || 1,
      pageSize: tablePagination.pageSize || 10,
    });
  };

  return (
    <Table<Work>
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
          openModal('EditWork', { work: record });
        },
      })}
    />
  );
};
