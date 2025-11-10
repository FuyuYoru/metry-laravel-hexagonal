import { updateUserThunk } from "@entities/User/model/thunks";
import { User } from "@entities/User/model/types";
import { useAppDispatch } from "@shared/hooks/useAppDispatch";
import { Form, Modal, Input, Select, Checkbox, message } from "antd";
import { useEffect } from "react";

interface EditUserModalProps {
  visible: boolean;
  onClose: () => void;
  user: User;
  onSuccess?: () => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({
  visible,
  onClose,
  user,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    form.setFieldsValue({
      login: user.login,
      role: user.role,
      is_blocked: user.is_blocked,
      firstname: user.firstname,
      lastname: user.lastname,
    });
  }, [user, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await dispatch(updateUserThunk({ id: user.id, data: values })).unwrap();
      message.success("Пользователь изменён");
      onClose();
      onSuccess?.();
    } catch (err: any) {
      message.error(err.message || "Ошибка при изменении пользователя");
    }
  };

  return (
    <Modal title="Редактирование пользователя" open={visible} onOk={handleOk} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item
          name="login"
          label="Логин"
          rules={[{ required: true, message: "Логин обязателен" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="firstname"
          label="Имя"
          rules={[
            { required: true, message: "Обязательно для заполнения" },
            { min: 2, message: "Имя должно быть не менее 2-х символов" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="lastname"
          label="Фамилия"
          rules={[
            { required: true, message: "Обязательно для заполнения" },
            { min: 2, message: "Фамилия должна быть не менее 2-х символов" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="role" label="Роль" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="admin">Админ</Select.Option>
            <Select.Option value="master">Мастер</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="is_blocked"
          label="Заблокирован"
          valuePropName="checked"
        >
          <Checkbox />
        </Form.Item>
      </Form>
    </Modal>
  );
};
