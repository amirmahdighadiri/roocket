import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {supabase} from "../../Lib/supabaseClient";
// ! -------------------- Get All Comments -------------------- !
export const getPodcastCommentsFromServer = createAsyncThunk(
    "podcastComments/getPodcastCommentsFromServer",
    async (_, {rejectWithValue}) => {
        const {data, error} = await supabase
            .from("podcast_comments")
            .select("*")
            .order("created_at", {ascending: true})
            .order("id", {ascending: true});

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

// ! -------------------- Get User Comments -------------------- !
export const getUserPodcastCommentsFromServer = createAsyncThunk(
    "podcastComments/getUserPodcastCommentsFromServer",
    async (userId, {rejectWithValue}) => {
        const {data, error} = await supabase
            .from("podcast_comments")
            .select(`*, commentData:episodes(*)`)
            .eq("auth_user_id", userId)
            .order("created_at", {ascending: false});

        if (error) {
            return rejectWithValue(error.message);
        }

        return data;
    }
);

// ! -------------------- Delete Comment -------------------- !

export const deletePodcastCommentFromServer = createAsyncThunk(
    "podcastComments/deletePodcastCommentFromServer",
    async (commentId, {rejectWithValue}) => {
        const {data, error} = await supabase
            .from("podcast_comments")
            .delete()
            .eq("id", commentId)
            .select("id")
            .single();

        if (error) {
            return rejectWithValue(error.message);
        }

        return data.id;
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
        // ! -------------------- Delete Comment -------------------- !
        deleteCommentLoading: false,
        deleteCommentError: null,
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

        // ! Delete Comment

        builder.addCase(deletePodcastCommentFromServer.pending, (state) => {
            state.deleteCommentLoading = true;
            state.deleteCommentError = null;
        });

        builder.addCase(deletePodcastCommentFromServer.fulfilled, (state, action) => {
            state.deleteCommentLoading = false;
            state.deleteCommentError = null;

            const deletedIds = new Set([action.payload]);

            let hasNewDeletedComment = true;

            while (hasNewDeletedComment) {
                hasNewDeletedComment = false;

                state.userPodcastComments.forEach(comment => {
                    if (
                        deletedIds.has(comment.parent_id) &&
                        !deletedIds.has(comment.id)
                    ) {
                        deletedIds.add(comment.id);
                        hasNewDeletedComment = true;
                    }
                });
            }

            state.userPodcastComments = state.userPodcastComments.filter(
                comment => !deletedIds.has(comment.id)
            );
        });

        builder.addCase(deletePodcastCommentFromServer.rejected, (state, action) => {
            state.deleteCommentLoading = false;
            state.deleteCommentError = action.payload;
        });
    },
});

export default podcastCommentsSlice.reducer;
