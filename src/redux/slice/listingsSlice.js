import { createSlice } from "@reduxjs/toolkit";

const listingsSlice = createSlice({
  name: "listings",
  initialState: {
    listings: [],
  },
  reducers: {
    setListings: (state, action) => {
      state.listings = action.payload;
    },
    addListing: (state, action) => {
      state.listings.push(action.payload);
    },
    clearListings: (state) => {
      state.listings = [];
    },
  },
});

export const { setListings, addListing, clearListings } = listingsSlice.actions;
export const selectListings = (state) => state.listings.listings;
export default listingsSlice.reducer;
