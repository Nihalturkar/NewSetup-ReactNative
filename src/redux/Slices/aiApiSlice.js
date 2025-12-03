import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import http1 from "../../utils/aiApi";

export const AIApi = createApi({
  reducerPath: "AIApi",
  baseQuery:http1,
  tagTypes: ['GetData'],
  endpoints: (builder) => ({
    
    // GET category data
    getCatData: builder.query({
      query: (catName) => `get/data_${catName}`,
      providesTags: ['GetData'],
    }),

    // CREATE new AI data
    createAiData: builder.mutation({
      query: ({ data, name }) => ({
        url: `insert/data_${name}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['GetData'],
    }),

    // UPDATE existing AI data
    updateAiData: builder.mutation({
      query: ({ data, name, id }) => ({
        url: `update/data_${name}/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['GetData'],
    }),

    // DELETE AI data
    deleteAiData: builder.mutation({
      query: ({ name, id }) => ({
        url: `delete/data_${name}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['GetData'],
    }),

    // Update knowledge base
    knowledgeBaseUpdate: builder.mutation({
      query: ({ name }) => ({
        url: `chatbot_llm/update_knowledgeBase/data_${name}`,
        method: 'POST',
      }),
      invalidatesTags: ['GetData'],
    }),
    testAiData: builder.mutation({
      query: ({ data,name }) => ({
        url: `chatbot_llm/chat/${name}`,
        body: data,
        method: 'POST',
      }),
      invalidatesTags: ['GetData'],
    }),
  }),
});

export const {
  useGetCatDataQuery,
  useCreateAiDataMutation,
  useUpdateAiDataMutation,
  useDeleteAiDataMutation,
  useKnowledgeBaseUpdateMutation,
  useTestAiDataMutation
} = AIApi;
