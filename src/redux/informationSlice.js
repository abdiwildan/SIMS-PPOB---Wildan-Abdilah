import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  banners: [],
  service: [],
};

const informationSlice = createSlice({
  name: "information",
  initialState,
  reducers: {
    setBanners: (state, action) => {
      state.banners = action.payload;
    },
    setServices: (state, action) => {
      state.services = action.payload;
    },
  },
});

export const { setBanners, setServices } = informationSlice.actions;
export default informationSlice.reducer;
