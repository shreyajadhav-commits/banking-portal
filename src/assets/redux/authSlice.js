import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isAuthenticated: false, transactions: [] },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.transactions = [{
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        description: 'Initial Deposit',
        amount: Number(action.payload.balance) || 0,
        type: 'DEPOSIT'
      }];
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.transactions = [];
    },
    deposit: (state, action) => {
      if (state.user) {
        const amt = Number(action.payload);
        state.user.balance += amt;
        state.transactions.unshift({ id: Date.now(), description: 'Deposit', amount: amt, type: 'DEPOSIT' });
      }
    },
    withdraw: (state, action) => {
      if (state.user && state.user.balance >= action.payload) {
        const amt = Number(action.payload);
        state.user.balance -= amt;
        state.transactions.unshift({ id: Date.now(), description: 'Withdrawal', amount: amt, type: 'WITHDRAW' });
      }
    }
  }
});

export const { login, logout, deposit, withdraw } = authSlice.actions;
export default authSlice.reducer;