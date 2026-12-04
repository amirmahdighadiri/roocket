import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../Lib/supabaseClient";

// دریافت مقاله‌های ذخیره‌شده توسط کاربر واردشده
export const getSavedArticlesFromServer = createAsyncThunk(
    "savedArticles/getSavedArticlesFromServer",
    async (_, { rejectWithValue }) => {
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError) {
            return rejectWithValue(userError.message);
        }

        if (!user) {
            return rejectWithValue("برای مشاهده مقاله‌های ذخیره‌شده ابتدا وارد حساب کاربری شوید.");
        }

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
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

// دریافت افرادی که یک مقاله مشخص را ذخیره کرده‌اند (فقط ادمین)
export const getArticleSaversFromServer = createAsyncThunk(
    "savedArticles/getArticleSaversFromServer",
    async (articleId, { rejectWithValue }) => {
        if (!articleId) {
            return rejectWithValue("شناسه مقاله معتبر نیست.");
        }

        const { data, error } = await supabase
            .from("saved_articles")
            .select("id, user_id, article_id, created_at")
            .eq("article_id", articleId)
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

        articleSavers: [],
        articleSaversLoading: false,
        articleSaversError: null,
        articleSaversHasFetched: false,
    },
    reducers: {
        clearArticleSavers: (state) => {
            state.articleSavers = [];
            state.articleSaversError = null;
            state.articleSaversHasFetched = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSavedArticlesFromServer.pending, (state) => {
                state.savedArticlesLoading = true;
                state.savedArticlesError = null;
            })
            .addCase(getSavedArticlesFromServer.fulfilled, (state, action) => {
                state.savedArticlesLoading = false;
                state.savedArticles = action.payload;
                state.savedArticlesHasFetched = true;
            })
            .addCase(getSavedArticlesFromServer.rejected, (state, action) => {
                state.savedArticlesLoading = false;
                state.savedArticlesError = action.payload || action.error.message;
                state.savedArticlesHasFetched = true;
            })
            .addCase(getArticleSaversFromServer.pending, (state) => {
                state.articleSaversLoading = true;
                state.articleSaversError = null;
            })
            .addCase(getArticleSaversFromServer.fulfilled, (state, action) => {
                state.articleSaversLoading = false;
                state.articleSavers = action.payload;
                state.articleSaversHasFetched = true;
            })
            .addCase(getArticleSaversFromServer.rejected, (state, action) => {
                state.articleSaversLoading = false;
                state.articleSaversError = action.payload || action.error.message;
                state.articleSaversHasFetched = true;
            });
    },
});

export const { clearArticleSavers } = savedArticlesSlice.actions;
export default savedArticlesSlice.reducer;
