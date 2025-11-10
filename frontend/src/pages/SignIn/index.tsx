import React from 'react';
import { Form, Input, Button, Typography } from 'antd';
import styles from './styles.module.scss';
import { login } from '@features/auth/model/authSlice';
import { RootState } from '@app/store/rootStore';
import { useAppSelector } from '@shared/hooks/useAppSelector';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';

const { Title } = Typography;

export const SignIn = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state: RootState) => state.auth);

  const onFinish = (values: { login: string; password: string }) => {
    dispatch(login({ login: values.login, password: values.password }));
  };

  return (
    <div className={styles.container}>
      <Form
        name="sign-in"
        className={styles.form}
        onFinish={onFinish}
        layout="vertical"
      >
        <Title level={3} className={styles.title}>
          Вход
        </Title>

        <Form.Item
          label="Логин"
          name="login"
          rules={[{ required: true, message: 'Введите логин' }]}
        >
          <Input placeholder="Введите логин" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password placeholder="Введите пароль" />
        </Form.Item>

        {error && <div className={styles.error}>{error}</div>}

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
          >
            Войти
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
