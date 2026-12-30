import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/services/api';
import ui from '@/features/ui/uiSlice';

export const makeStore = () =>
  configureStore({ reducer: { ui, [api.reducerPath]: api.reducer }, middleware: (gdm) => gdm().concat(api.middleware) });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export const store = makeStore();
