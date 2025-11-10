import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, message } from 'antd';
import { useAppDispatch } from '@shared/hooks/useAppDispatch'
import { createUserThunk } from '@entities/User/model/thunks';

interface CreateUserModalProps {
  visible: boolean;
  onClose: () => void;
}

export const CreateUserModal: React.FC<CreateUserModalProps> = ({ visible, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      if (values.password !== values.confirmPassword) {
        form.setFields([
          { name: 'confirmPassword', errors: ['Пароли не совпадают'] },
        ]);
        return;
      }

      await dispatch(
        createUserThunk({
          login: values.login,
          firstname: values.firstname,
          lastname: values.lastname,
          role: values.role,
          password: values.password,
        })
      ).unwrap();

      message.success('Пользователь создан успешно');
      form.resetFields();
      onClose();
    } catch (err: any) {
      message.error(err.message || 'Ошибка при создании пользователя');
    }
  };

  useEffect(() => {
    if (!visible) form.resetFields();
  }, [visible, form]);

  return (
    <Modal title="Создание пользователя" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="login"
          label="Логин"
          rules={[{ required: true, message: 'Логин обязателен' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="firstname"
          label="Имя"
          rules={[{ required: true, min: 2, message: 'Имя должно быть не менее 2-х символов' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="lastname"
          label="Фамилия"
          rules={[{ required: true, min: 2, message: 'Фамилия должна быть не менее 2-х символов' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="role"
          label="Роль"
          rules={[{ required: true, message: 'Выберите роль' }]}
        >
          <Select>
            <Select.Option value={'admin'}>Админ</Select.Option>
            <Select.Option value={'master'}>Мастер</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="password"
          label="Пароль"
          rules={[{ required: true, min: 6, message: 'Пароль должен быть не менее 6 символов' }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Подтвердите пароль"
          rules={[{ required: true, message: 'Пароли не совпадают' }]}
        >
          <Input.Password />
        </Form.Item>
      </Form>
    </Modal>
  );
};
