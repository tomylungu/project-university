// packages/app/src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
// add slices as you build them
export const store = configureStore({
  reducer: { /* e.g. user: userReducer */ },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
