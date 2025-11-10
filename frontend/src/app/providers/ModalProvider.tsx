import { Apartment } from '@entities/Apartment/model/types';
import { User } from '@entities/User/model/types';
import { Work } from '@entities/Work/model/types';
import { ApartmentWork } from '@entities/ApartmentWork/model/types';

import { CreateApartmentModal } from '@features/Apartment/ui/createApartmentModal';
import { EditApartmentModal } from '@features/Apartment/ui/editApartmentModal';
import { CreateUserModal } from '@features/User/ui/createUserModal';
import { EditUserModal } from '@features/User/ui/editUserModal';
import { CreateWorkModal } from '@features/Work/ui/createWorkModal';
import { EditWorkModal } from '@features/Work/ui/editWorkModal';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { CreateApartmentWorkModal } from '@features/Apartment/ui/createApartmentWorkModal';
import { EditApartmentWorkModal } from '@features/Apartment/ui/editApartmentWorkModal';

export type ModalType =
    | 'CreateUser'
    | 'EditUser'
    | 'EditWork'
    | 'CreateWork'
    | 'EditApartment'
    | 'CreateApartment'
    | 'CreateApartmentWork'
    | 'EditApartmentWork';

export type ModalPropsMap = {
    CreateUser: { onSuccess?: () => void };
    EditUser: { user: User; onSuccess?: () => void };

    CreateWork: { onSuccess?: () => void };
    EditWork: { work: Work; onSuccess?: () => void };

    CreateApartment: { onSuccess?: () => void };
    EditApartment: { apartment: Apartment; onSuccess?: () => void };

    CreateApartmentWork: { apartmentId: number; onSuccess?: () => void };
    EditApartmentWork: { apartmentWork: ApartmentWork; onSuccess?: () => void };
};

type ModalItem<T extends ModalType = ModalType> = {
    type: T;
    props?: ModalPropsMap[T];
};

interface IModalContext {
    modals: ModalItem[];
    openModal: <T extends ModalType>(type: T, props?: ModalPropsMap[T]) => void;
    closeModal: () => void;
    closeAll: () => void;
}

const ModalContext = createContext<IModalContext>({
    modals: [],
    openModal: () => { },
    closeModal: () => { },
    closeAll: () => { },
});

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [modals, setModals] = useState<ModalItem[]>([]);
    const scrollYRef = useRef(0);

    const openModal = <T extends ModalType>(type: T, props?: ModalPropsMap[T]) => {
        setModals(prev => [...prev, { type, props }]);
    };

    const closeModal = () => setModals(prev => prev.slice(0, -1));
    const closeAll = () => setModals([]);

    // блокировка скролла при открытии
    useEffect(() => {
        if (modals.length > 0) {
            scrollYRef.current = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollYRef.current}px`;
            document.body.style.width = '100%';
        } else {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            window.scrollTo(0, scrollYRef.current);
        }
    }, [modals]);

    // Escape для закрытия
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && modals.length > 0) {
                e.preventDefault();
                closeModal();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [modals]);

    return (
        <ModalContext.Provider value={{ modals, openModal, closeModal, closeAll }}>
            {children}

            {modals.map((modal, index) => {
                const key = `${modal.type}-${index}`;

                switch (modal.type) {
                    case 'CreateUser': {
                        const props = modal.props as ModalPropsMap['CreateUser'];
                        return <CreateUserModal key={key} visible onClose={closeModal} {...props} />;
                    }
                    case 'EditUser': {
                        const props = modal.props as ModalPropsMap['EditUser'];
                        return <EditUserModal key={key} visible onClose={closeModal} {...props} />;
                    }

                    case 'CreateWork': {
                        const props = modal.props as ModalPropsMap['CreateWork'];
                        return <CreateWorkModal key={key} visible onClose={closeModal} {...props} />;
                    }
                    case 'EditWork': {
                        const props = modal.props as ModalPropsMap['EditWork'];
                        return <EditWorkModal key={key} visible onClose={closeModal} {...props} />;
                    }

                    case 'CreateApartment': {
                        const props = modal.props as ModalPropsMap['CreateApartment'];
                        return <CreateApartmentModal key={key} visible onClose={closeModal} {...props} />;
                    }
                    case 'EditApartment': {
                        const props = modal.props as ModalPropsMap['EditApartment'];
                        return <EditApartmentModal key={key} visible onClose={closeModal} {...props} />;
                    }

                    case 'CreateApartmentWork': {
                        const props = modal.props as ModalPropsMap['CreateApartmentWork'];
                        return <CreateApartmentWorkModal key={key} visible onClose={closeModal} {...props} />;
                    }
                    case 'EditApartmentWork': {
                        const props = modal.props as ModalPropsMap['EditApartmentWork'];
                        return <EditApartmentWorkModal key={key} visible onClose={closeModal} {...props} />;
                    }

                    default:
                        return null;
                }
            })}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) throw new Error('useModal должен использоваться внутри ModalProvider');
    return context;
};
