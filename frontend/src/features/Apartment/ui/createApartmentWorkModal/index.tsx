import React, { useEffect } from "react";
import { Modal, Form, Input, InputNumber, Select, DatePicker, message } from "antd";
import { useAppDispatch } from "@shared/hooks/useAppDispatch";
import { createApartmentWorkThunk } from "@entities/ApartmentWork/model/thunks";
import { MasterSelect } from "@features/User/ui/MasterSelect";
import { WorkSelect } from "@features/Work/ui/WorkSelect";

interface CreateApartmentWorkModalProps {
  visible: boolean;
  onClose: () => void;
  apartmentId: number;
  onSuccess?: () => void;
}

export const CreateApartmentWorkModal: React.FC<CreateApartmentWorkModalProps> = ({
  visible,
  onClose,
  apartmentId,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      await dispatch(
        createApartmentWorkThunk({
          apartment_id: apartmentId,
          work_id: values.work_id,
          executor_id: values.executor_id || null,
          status: values.status || "pending",
          performed_at: values.performed_at ? values.performed_at : null,
          price: values.price ?? null,
          note: values.note || null,
        })
      ).unwrap();

      message.success("Работа успешно добавлена к объекту");
      form.resetFields();
      onClose();
      onSuccess?.();
    } catch (err: any) {
      message.error(err.message || "Ошибка при добавлении работы");
    }
  };

  useEffect(() => {
    if (!visible) form.resetFields();
  }, [visible, form]);

  return (
    <Modal title="Добавить работу" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="work_id"
          label="Работа"
          rules={[{ required: true, message: "Выберите работу" }]}
        >
          <WorkSelect />
        </Form.Item>

        <Form.Item name="executor_id" label="Исполнитель">
          <MasterSelect />
        </Form.Item>

        <Form.Item name="price" label="Цена">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="status" label="Статус" initialValue="pending">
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
