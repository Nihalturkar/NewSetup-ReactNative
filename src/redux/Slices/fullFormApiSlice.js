import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import http from "../../services/rtkApi";

export const fullFormApi = createApi({
    reducerPath: "fullFormApi",
    baseQuery: http,
    tagTypes: ['fullFormType'],
    endpoints: (builder) => ({
        getAllFullForm: builder.query({
            query: (search) => {
                return {
                    url: `getAllFullForm?shortName=${search}`,
                }
            },
            providesTags: ["fullFormType"]
        }),
        createFullForm: builder.mutation({
            query: ({data}) => {
                return {
                    url: `createFullForm`,
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ['fullFormType']
        }),
        updateFullForm: builder.mutation({
            query: ({ data,CatId }) => {
                console.log(data,CatId)
                return {
                    url: `updateFullForm/${CatId}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ['fullFormType']
        }),
        deleteFullform: builder.mutation({
            query: (id) => {
                return {
                    url: `deleteFullForm/${id}`,
                    method:'DELETE'
                }
            }
        }),
    })
})

export const {
    useGetAllFullFormQuery,
    useCreateFullFormMutation,
    useUpdateFullFormMutation,
    useDeleteFullformMutation
} = fullFormApi;