import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../Lib/supabaseClient";

export const getArticlesFromServer = createAsyncThunk(
    "getArticlesFromServer",
    async (_, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("articles")
            .select(` *,
                teacher:teachers (name , avatar_url)`)
            .order("id", { ascending: true });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

export const getArticleByTitle = createAsyncThunk(
    "articles/getArticleByTitle",
    async (title_en, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("articles")
            .select(` *,
                teacher:teachers (name, avatar_url,description,title)`)
            .eq("title_en", title_en)
            .single();

        if (error) return rejectWithValue(error.message);

        return data;
    }
);

const slice = createSlice({
    name: "articles",
    initialState: {
        articles: [],
        articleLoading: false,
        articleError: null,
        articleHasFetched: false,

        article: null,
        articleByTitleLoading: false,
        articleByTitleError: null,
        articleByTitleHasFetched: false,
    },
    reducers: {},

    extraReducers: (builder) => {
        // ! Get Articles

        builder.addCase(getArticlesFromServer.pending, (state) => {
            state.articleLoading = true;
            state.articleError = null;
        });

        builder.addCase(getArticlesFromServer.fulfilled, (state, action) => {
            state.articleLoading = false;
            state.articles = action.payload;
            state.articleHasFetched = true;
        });

        builder.addCase(getArticlesFromServer.rejected, (state, action) => {
            state.articleLoading = false;
            state.articleError = action.payload || action.error.message;
        });

        // ! Get Article By Id

        builder.addCase(getArticleByTitle.pending, (state) => {
            state.articleByTitleLoading = true;
            state.articleByTitleError = null;
            state.articleByTitleHasFetched = false;
        });

        builder.addCase(getArticleByTitle.fulfilled, (state, action) => {
            state.articleByTitleLoading = false;
            state.article = action.payload;
            state.articleByTitleHasFetched = true;
        });

        builder.addCase(getArticleByTitle.rejected, (state, action) => {
            state.articleByTitleLoading = false;
            state.articleByTitleError = action.payload || action.error.message;
            state.articleByTitleHasFetched = true;
        });
    },
});

export default slice.reducer;