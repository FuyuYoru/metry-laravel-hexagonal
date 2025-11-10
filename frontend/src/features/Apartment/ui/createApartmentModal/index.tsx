import React, { useEffect } from 'react';
import { Modal, Form, Input, message } from 'antd';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { createApartmentThunk } from '@entities/Apartment/model/thunks';

interface CreateApartmentModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateApartmentModal: React.FC<CreateApartmentModalProps> = ({ visible, onClose, onSuccess }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      await dispatch(
        createApartmentThunk({
          address: values.address || null,
          number: values.number || null,
          note: values.note || null,
        })
      ).unwrap();

      message.success('Апартамент создан успешно');
      form.resetFields();
      onClose();
      onSuccess?.();
    } catch (err: any) {
      message.error(err.message || 'Ошибка при создании апартамента');
    }
  };

  useEffect(() => {
    if (!visible) form.resetFields();
  }, [visible, form]);

  return (
    <Modal title="Создание объекта" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="address"
          label="Адрес"
          rules={[{ required: true, message: 'Адрес обязателен' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="number" label="Номер">
          <Input />
        </Form.Item>
        <Form.Item name="note" label="Примечание">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
