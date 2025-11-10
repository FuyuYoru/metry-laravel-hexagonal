import React, { useEffect } from 'react';
import { Modal, Form, Input, message } from 'antd';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { Apartment } from '@entities/Apartment/model/types';
import { updateApartmentThunk } from '@entities/Apartment/model/thunks';

interface EditApartmentModalProps {
  visible: boolean;
  onClose: () => void;
  apartment: Apartment;
  onSuccess?: () => void;
}

export const EditApartmentModal: React.FC<EditApartmentModalProps> = ({
  visible,
  onClose,
  apartment,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    form.setFieldsValue({
      address: apartment.address,
      number: apartment.number,
      note: apartment.note,
    });
  }, [apartment, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      await dispatch(
        updateApartmentThunk({
          id: apartment.id!,
          data: {
            address: values.address || null,
            number: values.number || null,
            note: values.note || null,
          },
        })
      ).unwrap();

      message.success('Апартамент обновлён');
      form.resetFields();
      onClose();
      onSuccess?.();
    } catch (err: any) {
      message.error(err.message || 'Ошибка при обновлении апартамента');
    }
  };

  return (
    <Modal title="Редактирование объекта" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="address"
          label="Адрес"
          rules={[{ required: true, message: 'Адрес обязателен' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="number"
          label="Номер"
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="note"
          label="Примечание"
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
