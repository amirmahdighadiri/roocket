import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../Lib/supabaseClient";

export const getSavedArticlesFromServer = createAsyncThunk(
    "savedArticles/getSavedArticlesFromServer",
    async (userId, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("saved_articles")
            .select(`
                *,
                article:articles (
                    *,
                    teacher:teachers (
                        id,
                        name,
                        avatar_url
                    )
                )
            `)
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

const savedArticlesSlice = createSlice({
    name: "savedArticles",
    initialState: {
        savedArticles: [],
        savedArticlesLoading: false,
        savedArticlesError: null,
        savedArticlesHasFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getSavedArticlesFromServer.pending, (state) => {
            state.savedArticlesLoading = true;
            state.savedArticlesError = null;
        });

        builder.addCase(getSavedArticlesFromServer.fulfilled, (state, action) => {
            state.savedArticlesLoading = false;
            state.savedArticles = action.payload;
            state.savedArticlesHasFetched = true;
        });

        builder.addCase(getSavedArticlesFromServer.rejected, (state, action) => {
            state.savedArticlesLoading = false;
            state.savedArticlesError = action.payload || action.error.message;
        });
    },
});

export default savedArticlesSlice.reducer;
