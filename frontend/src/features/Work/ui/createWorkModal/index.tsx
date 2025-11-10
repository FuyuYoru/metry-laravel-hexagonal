import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, message } from 'antd';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { createWorkThunk } from '@entities/Work/model/thunks';

interface CreateWorkModalProps {
  visible: boolean;
  onClose: () => void;
}

export const CreateWorkModal: React.FC<CreateWorkModalProps> = ({ visible, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      await dispatch(
        createWorkThunk({
          title: values.title,
          price: values.price ?? 0,
          unit: values.unit || null,
        })
      ).unwrap();

      message.success('Работа создана успешно');
      form.resetFields();
      onClose();
    } catch (err: any) {
      message.error(err.message || 'Ошибка при создании работы');
    }
  };

  useEffect(() => {
    if (!visible) form.resetFields();
  }, [visible, form]);

  return (
    <Modal title="Создание работы" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Название"
          rules={[{ required: true, message: 'Название работы обязательно' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="price"
          label="Цена"
          rules={[{ type: 'number', min: 0, message: 'Цена не может быть отрицательной' }]}
        >
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="unit" label="Единица измерения">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
