import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, message } from 'antd';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { Work } from '@entities/Work/model/types';
import { updateWorkThunk } from '@entities/Work/model/thunks';

interface EditWorkModalProps {
  visible: boolean;
  onClose: () => void;
  work: Work;
  onSuccess?: () => void;
}

export const EditWorkModal: React.FC<EditWorkModalProps> = ({
  visible,
  onClose,
  work,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    form.setFieldsValue({
      title: work.title,
      price: work.price,
      unit: work.unit,
    });
  }, [work, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      await dispatch(
        updateWorkThunk({ id: work.id!, data: {
          title: values.title,
          price: values.price ?? 0,
          unit: values.unit || null,
        }})
      ).unwrap();

      message.success('Работа обновлена');
      form.resetFields();
      onClose();
      onSuccess?.();
    } catch (err: any) {
      message.error(err.message || 'Ошибка при обновлении работы');
    }
  };

  return (
    <Modal title="Редактирование работы" open={visible} onOk={handleOk} onCancel={onClose}>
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
