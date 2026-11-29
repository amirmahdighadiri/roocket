import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../Lib/supabaseClient";

export const getPodcastCommentsFromServer = createAsyncThunk(
    "podcastComments/getPodcastCommentsFromServer",
    async (_, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("podcast_comments")
            .select("*")
            .order("created_at", { ascending: true })
            .order("id", { ascending: true });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);


export const getUserPodcastCommentsFromServer = createAsyncThunk(
    "podcastComments/getUserPodcastCommentsFromServer",
    async (userId, { rejectWithValue }) => {
        const { data, error } = await supabase
            .from("podcast_comments")
            .select(`*, commentData:episodes(*)`)
            .eq("auth_user_id", userId)
            .order("created_at", { ascending: false });

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

const podcastCommentsSlice = createSlice({
    name: "podcastComments",
    initialState: {
        podcastComments: [],
        podcastCommentsLoading: false,
        podcastCommentsError: null,
        podcastCommentsHasFetched: false,

        userPodcastComments: [],
        userPodcastCommentsLoading: false,
        userPodcastCommentsError: null,
        userPodcastCommentsHasFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        // ! Get Comments

        builder.addCase(getPodcastCommentsFromServer.pending, (state) => {
            state.podcastCommentsLoading = true;
            state.podcastCommentsError = null;
        });

        builder.addCase(getPodcastCommentsFromServer.fulfilled, (state, action) => {
            state.podcastCommentsLoading = false;
            state.podcastComments = action.payload;
            state.podcastCommentsHasFetched = true;
        });

        builder.addCase(getPodcastCommentsFromServer.rejected, (state, action) => {
            state.podcastCommentsLoading = false;
            state.podcastCommentsError = action.payload || action.error.message;
        });

        // ! Get User Comments

        builder.addCase(getUserPodcastCommentsFromServer.pending, (state) => {
            state.userPodcastCommentsLoading = true;
            state.userPodcastCommentsError = null;
        });

        builder.addCase(getUserPodcastCommentsFromServer.fulfilled, (state, action) => {
            state.userPodcastCommentsLoading = false;
            state.userPodcastComments = action.payload;
            state.userPodcastCommentsHasFetched = true;
        });

        builder.addCase(getUserPodcastCommentsFromServer.rejected, (state, action) => {
            state.userPodcastCommentsLoading = false;
            state.userPodcastCommentsError = action.payload || action.error.message;
        });
    },
});

export default podcastCommentsSlice.reducer;
