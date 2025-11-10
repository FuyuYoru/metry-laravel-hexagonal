import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Table, Button, Descriptions, Space } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "@app/store/rootStore";
import { ApartmentWork } from "@entities/ApartmentWork/model/types";
import { useAppDispatch } from "@shared/hooks/useAppDispatch";
import { getListApartmentWorksThunk } from "@entities/ApartmentWork/model/thunks";
// import { getApartmentThunk } from "@entities/Apartment/model/thunks";
import { useModal } from "@app/providers/ModalProvider";
import { FilterOperator } from "@shared/types/Filter";
import { getApartmentThunk } from "@entities/Apartment/model/thunks";

export const ApartmentDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const { openModal } = useModal();

    const apartment = useSelector((state: RootState) => state.apartments.entities[Number(id)]);

    const { entities, lists, loading } = useSelector((state: RootState) => state.apartmentWorks);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 50 });

    const listKey = JSON.stringify({
        filter: {
            apartment_id: { operator: FilterOperator.EQ, value: Number(id) },
        },
        offset: (pagination.current - 1) * pagination.pageSize,
        count: pagination.pageSize,
    });

    const listData = lists[listKey];
    const dataSource: ApartmentWork[] = listData
        ? listData.ids.map((id) => entities[id]).filter(Boolean)
        : [];

    useEffect(() => {
        if (id) dispatch(getApartmentThunk(Number(id)));
    }, [dispatch, id]);

    useEffect(() => {
        if (!id) return;
        dispatch(
            getListApartmentWorksThunk({
                filter: {
                    apartment_id: { operator: FilterOperator.EQ, value: Number(id) },
                },
                offset: (pagination.current - 1) * pagination.pageSize,
                count: pagination.pageSize,
            })
        );
    }, [dispatch, id, pagination.current, pagination.pageSize]);

    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        { title: "Работа", dataIndex: ["work", "title"], key: "workTitle", render: (_: any, r: ApartmentWork) => r.work?.title || "-" },
        { title: "Исполнитель", dataIndex: ["executor"], key: "executor", render: (_: any, r: ApartmentWork) => `${r.executor?.firstname} ${r.executor?.lastname}` || "-" },
        { title: "Цена", dataIndex: "price", key: "price" },
        { title: "Заметка", dataIndex: "note", key: "note" },
        { title: "Статус", dataIndex: "status", key: "status" },
    ];

    return (
        <Space direction="vertical" style={{ width: "100%" }} size="large">
            {/* --- Apartment Info --- */}
            <Card
                title={`Объект #${id}`}
                extra={
                    <Button
                        type="primary"
                        onClick={() => openModal("EditApartment", { apartment })}
                    >
                        Редактировать
                    </Button>
                }
                loading={!apartment}
            >
                {apartment && (
                    <Descriptions column={1} bordered size="small">
                        <Descriptions.Item label="Адрес">{apartment.address || "—"}</Descriptions.Item>
                        <Descriptions.Item label="Номер">{apartment.number || "—"}</Descriptions.Item>
                        <Descriptions.Item label="Заметка">{apartment.note || "—"}</Descriptions.Item>
                    </Descriptions>
                )}
            </Card>

            <Card
                title="Работы по объекту"
                extra={
                    <Button
                        type="primary"
                        onClick={() => openModal("CreateApartmentWork", { apartmentId: Number(id) })}
                    >
                        Добавить работу
                    </Button>
                }
            >
                <Table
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
                    onChange={(tablePagination) =>
                        setPagination({
                            current: tablePagination.current || 1,
                            pageSize: tablePagination.pageSize || 10,
                        })
                    }
                    onRow={(record) => ({
                        onClick: () => openModal("EditApartmentWork", { apartmentWork: record }),
                    })}
                />
            </Card>
        </Space>
    );
};
