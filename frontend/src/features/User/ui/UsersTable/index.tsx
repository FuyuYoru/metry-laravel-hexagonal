import React, { useEffect, useMemo, useState } from 'react';
import { Table, TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '@app/store/rootStore';
import { User, UserFilter, UserOrder } from '@entities/User/model/types';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { getListUsersThunk } from '@entities/User/model/thunks';
import { useModal } from '@app/providers/ModalProvider';

interface UsersTableProps {
  filter?: UserFilter;
}

interface UsersTableProps {
  filter?: UserFilter;
}

export const UsersTable: React.FC<UsersTableProps> = ({ filter = {} }) => {
  const dispatch = useAppDispatch();
  const { entities, lists, loading } = useSelector((state: RootState) => state.users);
  const { openModal } = useModal()
  // сортировка и пагинация
  const [order, setOrder] = useState<UserOrder | undefined>();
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
  const dataSource: User[] = useMemo(() => {
    if (!listData) return [];
    return listData.ids.map(id => entities[id]).filter(Boolean);
  }, [listData, entities]);

  // Колонки
  const columns: ColumnsType<User> = [
    { title: 'ID', dataIndex: 'id', key: 'id', sorter: false },
    { title: 'Login', dataIndex: 'login', key: 'login', sorter: false },
    { title: 'Имя', dataIndex: 'firstname', key: 'firstname', sorter: false },
    { title: 'Фамилия', dataIndex: 'lastname', key: 'lastname', sorter: false },
    { title: 'Роль', dataIndex: 'role', key: 'role' },
    { title: 'Блокировка', dataIndex: 'is_blocked', key: 'is_blocked', render: val => (val ? 'Да' : 'Нет') },
  ];

  useEffect(() => {
    dispatch(
      getListUsersThunk({
        filter,
        order,
        offset: (pagination.current - 1) * pagination.pageSize,
        count: pagination.pageSize,
      })
    );
  }, [dispatch, key, filter, order, pagination.current, pagination.pageSize]);

  const handleTableChange: TableProps<User>['onChange'] = (tablePagination, _filters, sorter: any) => {
    // Сортировка
    let newOrder: UserOrder | undefined;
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
    <Table<User>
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
          openModal('EditUser', { user: record });
        },
      })}
    />
  );
};