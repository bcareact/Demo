import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export const FetchProduct = (createAsyncThunk(
  'product/fechProduct',
  async ({ skip = 0, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await fetch('')
      if (!response.ok) throw new Error("eror in fetching data");
      const data = = await response.jason()
      return data
    } catch (error) {
      console.log(error);
    }

  }
))

export const productSlice = createSlice({
  name: 'product',
  initialState: {
    product: [],
    limit: 10,
    skip: 0,
    hasMore: true,
    total: 0
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(FetchProduct.pending, (state) => {

    }).addAsyncThunk

  }
})

export default productSlice.reducer