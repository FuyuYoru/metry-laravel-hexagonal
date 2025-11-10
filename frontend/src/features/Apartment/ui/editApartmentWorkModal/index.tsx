import React, { useEffect } from "react";
import { Modal, Form, Input, InputNumber, Select, DatePicker, message } from "antd";
import { useAppDispatch } from "@shared/hooks/useAppDispatch";
import { updateApartmentWorkThunk } from "@entities/ApartmentWork/model/thunks";
import { ApartmentWork } from "@entities/ApartmentWork/model/types";
import dayjs from "dayjs";

interface EditApartmentWorkModalProps {
    visible: boolean;
    onClose: () => void;
    apartmentWork: ApartmentWork;
    onSuccess?: () => void;
}

export const EditApartmentWorkModal: React.FC<EditApartmentWorkModalProps> = ({
    visible,
    onClose,
    apartmentWork,
    onSuccess,
}) => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();

    useEffect(() => {
        form.setFieldsValue({
            work_id: apartmentWork.work_id,
            executor_id: apartmentWork.executor_id,
            status: apartmentWork.status,
            performed_at: apartmentWork.performed_at ? dayjs(apartmentWork.performed_at) : null,
            price: apartmentWork.price,
            note: apartmentWork.note,
        });
    }, [apartmentWork, form]);

    const handleOk = async () => {
        try {
            const values = await form.validateFields();

            await dispatch(
                updateApartmentWorkThunk({
                    id: apartmentWork.id!,
                    data: {
                        work_id: values.work_id,
                        executor_id: values.executor_id || null,
                        status: values.status,
                        performed_at: values.performedAt ? values.performedAt.format("YYYY-MM-DD") : null,
                        price: values.price ?? null,
                        note: values.note || null,
                    },
                })
            ).unwrap();

            message.success("Работа успешно обновлена");
            onClose();
            onSuccess?.();
        } catch (err: any) {
            message.error(err.message || "Ошибка при обновлении работы");
        }
    };

    return (
        <Modal title="Редактировать работу" open={visible} onOk={handleOk} onCancel={onClose}>
            <Form form={form} layout="vertical">
                <Form.Item
                    name="work_id"
                    label="Работа"
                    rules={[{ required: true, message: "Выберите работу" }]}
                >
                    <Select placeholder="Выберите работу">
                        {/* TODO: заменить на реальные данные из стора */}
                    </Select>
                </Form.Item>

                <Form.Item name="executor_id" label="Исполнитель">
                    <InputNumber style={{ width: "100%" }} placeholder="ID исполнителя (опционально)" />
                </Form.Item>

                <Form.Item name="price" label="Цена">
                    <InputNumber style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item name="status" label="Статус">
                    <Select
                        options={[
                            { label: "Ожидание", value: "pending" },
                            { label: "В работе", value: "in_progress" },
                            { label: "Завершено", value: "done" },
                        ]}
                    />
                </Form.Item>

                <Form.Item name="performed_at" label="Дата выполнения">
                    <DatePicker style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item name="note" label="Заметка">
                    <Input.TextArea rows={3} />
                </Form.Item>
            </Form>
        </Modal>
    );
};
