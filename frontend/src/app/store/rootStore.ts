import { apartmentReducer } from '@entities/Apartment/model/apartmentSlice';
import { apartmentWorksReducer } from '@entities/ApartmentWork/model/apartmentWorkSlice';
import { usersReducer } from '@entities/User/model/usersSlice';
import { worksReducer } from '@entities/Work/model/workSlice';
import { authReducer } from '@features/auth/model/authSlice';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    works: worksReducer,
    apartments: apartmentReducer,
    apartmentWorks: apartmentWorksReducer
    // сюда потом подключим users, works, apartments
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;