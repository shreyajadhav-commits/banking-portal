import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulated API call
export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, type: 'DEPOSIT', amount: 1500, date: '2026-04-20' },
          { id: 2, type: 'WITHDRAW', amount: 200, date: '2026-04-21' },
          { id: 3, type: 'DEPOSIT', amount: 3000, date: '2026-04-22' },
        ]);
      }, 1500);
    });
  }
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState: { items: [], status: 'idle' }, // 'idle' | 'loading' | 'succeeded'
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  },
});

export default transactionSlice.reducer;