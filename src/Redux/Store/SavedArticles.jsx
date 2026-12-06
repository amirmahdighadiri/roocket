import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {supabase} from "../../Lib/supabaseClient.js";

// ------------------------------------------
// 1. Check if article is saved
// ------------------------------------------

export const checkArticleSaved = createAsyncThunk(
    "savedArticles/checkArticleSaved",
    async ({userId, articleId}, {rejectWithValue}) => {
        if (!userId || !articleId) {
            return rejectWithValue("شناسه کاربر یا مقاله معتبر نیست.");
        }

        const {data, error} = await supabase
            .from("saved_articles")
            .select("id")
            .eq("user_id", userId)
            .eq("article_id", articleId)
            .maybeSingle();

        if (error) return rejectWithValue(error.message);

        return {
            userId,
            articleId,
            isSaved: !!data,
        };
    }
);

// ------------------------------------------
// 2. Save or remove article
// ------------------------------------------

export const syncArticleSavedWithServer = createAsyncThunk(
    "savedArticles/syncArticleSavedWithServer",
    async ({userId, articleId, isSaved}, {rejectWithValue}) => {
        if (!userId || !articleId) {
            return rejectWithValue("شناسه کاربر یا مقاله معتبر نیست.");
        }

        if (isSaved) {
            const {error} = await supabase
                .from("saved_articles")
                .upsert(
                    {
                        user_id: userId,
                        article_id: articleId,
                    },
                    {
                        onConflict: "user_id,article_id",
                    }
                );

            if (error) return rejectWithValue(error.message);
        } else {
            const {error} = await supabase
                .from("saved_articles")
                .delete()
                .eq("user_id", userId)
                .eq("article_id", articleId);

            if (error) return rejectWithValue(error.message);
        }

        return {
            userId,
            articleId,
            isSaved,
        };
    }
);

// ------------------------------------------
// 3. Get all saved articles (Admin)
// ------------------------------------------

export const getAllSavedArticlesFromServer = createAsyncThunk(
    "savedArticles/getAllSavedArticlesFromServer",
    async (articleId, {rejectWithValue}) => {
        let query = supabase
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
            .order("created_at", {ascending: false});

        if (articleId) {
            query = query.eq("article_id", articleId);
        }

        const {data, error} = await query;

        if (error) return rejectWithValue(error.message);

        return data;
    }
);

// ------------------------------------------
// Get Saved Item Count
// ------------------------------------------

export const getArticleSavedCountFromServer = createAsyncThunk(
    "savedArticles/getArticleSavedCountFromServer",
    async (articleId, {rejectWithValue}) => {
        if (!articleId) {
            return rejectWithValue("شناسه مقاله معتبر نیست.");
        }

        const {count, error} = await supabase
            .from("saved_articles")
            .select("*", {count: "exact", head: true})
            .eq("article_id", articleId);

        if (error) return rejectWithValue(error.message);

        return count;
    }
);

// ------------------------------------------
// Initial State
// ------------------------------------------

const initialState = {
    // Current article
    articleIsSaved: null,
    articleIsSavedOnServer: null,
    articleIsSavedLoading: false,
    articleIsSavedError: null,

    // Save / Remove article
    saveArticleLoading: false,
    saveArticleError: null,

    // All saved articles (Admin)
    savedArticles: [],
    savedArticlesLoading: false,
    savedArticlesError: null,
    savedArticlesHasFetched: false,

    // Saved Item Count
    articleSavedCount: 0,
    articleSavedCountLoading: false,
    articleSavedCountError: null,

    // Active user and article
    activeUserId: null,
    activeArticleId: null,

    // Request IDs
    checkArticleSavedRequestId: null,
    saveArticleRequestId: null,
};

// ------------------------------------------
// Slice
// ------------------------------------------

const savedArticlesSlice = createSlice({
    name: "savedArticles",
    initialState,
    reducers: {
        // Initialize status from Supabase

        initializeArticleSaved: (state, action) => {
            state.articleIsSaved = action.payload;
            state.articleIsSavedOnServer = action.payload;
        },

        // Toggle status in Redux (Optimistic Update)
        toggleArticleSaved: (state) => {
            state.articleIsSaved = !state.articleIsSaved;

            if (state.articleIsSaved) {
                state.articleSavedCount += 1;
            } else {
                state.articleSavedCount = Math.max(0, state.articleSavedCount - 1);
            }
        },

        // Clear current article data
        clearArticleSaved: (state) => {
            state.articleIsSaved = false;
            state.articleIsSavedOnServer = false;
            state.articleIsSavedLoading = false;
            state.articleIsSavedError = null;

            state.activeUserId = null;
            state.activeArticleId = null;
            state.checkArticleSavedRequestId = null;
        },

        // Clear all saved articles
        clearSavedArticles: (state) => {
            state.savedArticles = [];
            state.savedArticlesLoading = false;
            state.savedArticlesError = null;
            state.savedArticlesHasFetched = false;
        },
    },

    extraReducers: (builder) => {

        // ----------------------------------
        // Check Article Saved
        // ----------------------------------

        builder.addCase(checkArticleSaved.pending, (state, action) => {
            state.articleIsSavedLoading = true;
            state.articleIsSavedError = null;

            state.activeUserId = action.meta.arg.userId;
            state.activeArticleId = action.meta.arg.articleId;

            state.checkArticleSavedRequestId = action.meta.requestId;
        })

        builder.addCase(checkArticleSaved.fulfilled, (state, action) => {
            if (
                state.checkArticleSavedRequestId !== action.meta.requestId ||
                state.activeUserId !== action.payload.userId ||
                state.activeArticleId !== action.payload.articleId
            ) return;

            state.articleIsSaved = action.payload.isSaved;
            state.articleIsSavedOnServer = action.payload.isSaved;

            state.articleIsSavedLoading = false;
            state.articleIsSavedError = null;
        })

        builder.addCase(checkArticleSaved.rejected, (state, action) => {
            if (state.checkArticleSavedRequestId !== action.meta.requestId) return;

            state.articleIsSavedLoading = false;
            state.articleIsSavedError = action.payload || action.error.message;
        })

        // ----------------------------------
        // Sync Article With Supabase
        // ----------------------------------

        builder.addCase(syncArticleSavedWithServer.pending, (state, action) => {
            state.saveArticleLoading = true;
            state.saveArticleError = null;
            state.saveArticleRequestId = action.meta.requestId;
        })

        builder.addCase(syncArticleSavedWithServer.fulfilled, (state, action) => {
            if (state.saveArticleRequestId !== action.meta.requestId) return;

            state.saveArticleLoading = false;
            state.saveArticleError = null;

            if (
                state.activeUserId === action.payload.userId &&
                state.activeArticleId === action.payload.articleId
            ) {
                state.articleIsSavedOnServer = action.payload.isSaved;
            }
        })

        builder.addCase(syncArticleSavedWithServer.rejected, (state, action) => {
            if (state.saveArticleRequestId !== action.meta.requestId) return;

            state.saveArticleLoading = false;
            state.saveArticleError = action.payload || action.error.message;
        })

        // ----------------------------------
        // Get All Saved Articles
        // ----------------------------------

        builder.addCase(getAllSavedArticlesFromServer.pending, (state) => {
            state.savedArticlesLoading = true;
            state.savedArticlesError = null;
        })

        builder.addCase(getAllSavedArticlesFromServer.fulfilled, (state, action) => {
            state.savedArticlesLoading = false;
            state.savedArticlesError = null;
            state.savedArticlesHasFetched = true;
            state.savedArticles = action.payload;
        })

        builder.addCase(getAllSavedArticlesFromServer.rejected, (state, action) => {
            state.savedArticlesLoading = false;
            state.savedArticlesError = action.payload || action.error.message;
            state.savedArticlesHasFetched = true;
        });

        // ----------------------------------
        // Get Saved Item Count
        // ----------------------------------

        builder.addCase(getArticleSavedCountFromServer.pending, (state) => {
            state.articleSavedCountLoading = true;
            state.articleSavedCountError = null;
        })

        builder.addCase(getArticleSavedCountFromServer.fulfilled, (state, action) => {
            state.articleSavedCountLoading = false;
            state.articleSavedCount = action.payload;
        })

        builder.addCase(getArticleSavedCountFromServer.rejected, (state, action) => {
            state.articleSavedCountLoading = false;
            state.articleSavedCountError = action.payload || action.error.message;
        })
    },
});

// ------------------------------------------
// Exports
// ------------------------------------------

export const {
    initializeArticleSaved,
    toggleArticleSaved,
    clearArticleSaved,
    clearSavedArticles,
} = savedArticlesSlice.actions;

export default savedArticlesSlice.reducer;
