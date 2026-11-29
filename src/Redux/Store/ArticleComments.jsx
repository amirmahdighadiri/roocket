import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../Lib/supabaseClient";

export const getArticleCommentsFromServer = createAsyncThunk(
    "articleComments/getArticleCommentsFromServer",
    async (articleId, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("article_comments")
            .select("*")
            .order("created_at", { ascending: true })
            .order("id", { ascending: true });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);


export const getUserArticleCommentsFromServer = createAsyncThunk(
    "articleComments/getUserArticleCommentsFromServer",
    async (userId, {rejectWithValue}) => {
        const {data, error} = await supabase
            .from("article_comments")
            .select(`*, commentData:articles(*)`)
            .eq("auth_user_id", userId)
            .order("created_at", {ascending: false});

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
)

const articleCommentsSlice = createSlice({
    name: "articleComments",
    initialState: {
        articleComments: [],
        articleCommentsLoading: false,
        articleCommentsError: null,
        articleCommentsHasFetched: false,

        userArticleComments: [],
        userArticleCommentsLoading: false,
        userArticleCommentsError: null,
        userArticleCommentsHasFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        // ! Get Comment
        builder.addCase(getArticleCommentsFromServer.pending, (state) => {
            state.articleCommentsLoading = true;
            state.articleCommentsError = null;
        });

        builder.addCase(getArticleCommentsFromServer.fulfilled, (state, action) => {
            state.articleCommentsLoading = false;
            state.articleComments = action.payload;
            state.articleCommentsHasFetched = true;
        });

        builder.addCase(getArticleCommentsFromServer.rejected, (state, action) => {
            state.articleCommentsLoading = false;
            state.articleCommentsError = action.payload || action.error.message;
        });

        // ! Get User Comment

        builder.addCase(getUserArticleCommentsFromServer.pending, (state) => {
            state.userArticleCommentsLoading = true;
            state.userArticleCommentsError = null;
        });

        builder.addCase(getUserArticleCommentsFromServer.fulfilled, (state, action) => {
            state.userArticleCommentsLoading = false;
            state.userArticleComments = action.payload;
            state.userArticleCommentsHasFetched = true;
        });

        builder.addCase(getUserArticleCommentsFromServer.rejected, (state, action) => {
            state.userArticleCommentsLoading = false;
            state.userArticleCommentsError = action.payload || action.error.message;
        });
    },
});

export default articleCommentsSlice.reducer;
