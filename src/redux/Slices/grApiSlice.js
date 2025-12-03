import { createApi } from "@reduxjs/toolkit/query/react";
import http from "../../services/rtkApi";
import objectToFormData from "../../utils/objectToFormData";
import { grToFormData } from "../../utils/updateGrFormadata";



export const grApi = createApi({
  reducerPath: "grApi",
  baseQuery: http,
  tagTypes: ["grtype", "grCategory", "grBrands", "grModels"],
  endpoints: (builder) => ({
    getAllGrCategory: builder.query({
      query: (disable) => {
        let value;
        if (disable !== undefined) {
          value = disable;
        }
        console.log("params", value)
        return {
          url: "getAllCategory",
          params: {
            disable: value
          }
        };
      },
      providesTags: ["grCategory"],
    }),

    createGrCategory: builder.mutation({
      query: ({ adminId, data }) => {
        const object = objectToFormData(data);
        return {
          url: `createCategory/${adminId}`,
          method: "POST",
          body: object,

        };
      },
      invalidatesTags: ["grCategory"],
    }),

    updateGrCategory: builder.mutation({
      query: ({ adminId, categoryId, data }) => {
        console.log("xcvb", adminId, categoryId, data)
        const object = objectToFormData(data);
        return {
          url: `updateCategory/${categoryId}/${adminId}`,
          method: "PUT",
          body: object,

        };
      },
      invalidatesTags: ["grCategory"],
    }),
     getAllModalsByCategoryId: builder.query({
      query: (categoryId) => ({
        url: `getAllMappingModels?categoryId=${categoryId}`
      })
    }),

    // brands 

    getAllGrBrands: builder.query({
      query: ({ disable, search, page }) => {
        return {
          url: "getAllGrBrand",
          params: {
            disable: disable,
            search: search,
            limit: 10,
            page: page || 1
          }
        }
      },
      providesTags: ["grBrands"],
    }),

    createGrBrands: builder.mutation({
      query: ({ adminId, data }) => {
        const object = objectToFormData(data);
        return {
          url: `createGrBrand/${adminId}`,
          method: "POST",
          body: object,
        };
      },
      invalidatesTags: ["grBrands"],
    }),

    updateGrBrands: builder.mutation({
      query: ({ BrandsId, data }) => {
        return {
          url: `disableGrBrand/${BrandsId}`,
          method: "PUT",
        };
      },
      invalidatesTags: ["grBrands"],
    }),

    //  Modals

    getAllGrModels: builder.query({
      query: ({ pId, disable, search, page }) => {
        return {
          url: "getAllGrSubBrandByPBrand",
          params: {
            pBrand: pId,
            disable: disable,
            search: search,
            limit: 10,
            page: page || 1
          }
        }
      },
      providesTags: ["grModels"],
    }),

    createGrModel: builder.mutation({
      query: ({ adminId, data }) => {
       
        const object = objectToFormData(data);
        return {
          url: `createModel/${adminId}`,
          method: "POST",
          body: object,
        };
      },
      invalidatesTags: ["grModels"],
    }),
    disableGrModels: builder.mutation({
      query: ({ BrandsId, data }) => {
        return {
          url: `disableGrBrand/${BrandsId}`,
          method: "PUT",
        };
      },
      invalidatesTags: ["grModels"],
    }),

    // --------------------------
    // ModelCategory
     getAllGrModelsCategory: builder.query({
      query: ({ pId, disable, search, page }) => {
        console.log("s",pId)
        return {
          url: "getAllCategoryByModelId",
          params: {
            modelId: pId,
            disable: disable,
            search: search,
            limit: 10,
            page: page || 1
          }
        }
      },
    }),

    // -------------------------
   
    getAllGr: builder.query({
      query: () => ({
        url: "getAllGr",
      }),
      providesTags: ["grtype"],
    }),

    createGr: builder.mutation({
      query: ({ staffId, data }) => {
        const object = objectToFormData(data);
        return {
          url: `createGrDetail/${staffId}`,
          method: "POST",
          body: object,

        };
      },
      invalidatesTags: ["grtype"],
    }),

    updateGr: builder.mutation({
      query: ({ CatId, staffId, data }) => {
        const object = objectToFormData(data);
        return {
          url: `updateGr/${CatId}/${staffId}`,
          method: "PUT",
          body: object,

        };
      },
      invalidatesTags: ["grtype"],
    }),

    getAllSubGr: builder.query({
      query: (id) => ({
        url: `getAllGr?parentId=${id}`,
      }),
    }),
  }),
});

export const {
  useGetAllGrCategoryQuery,
  useCreateGrCategoryMutation,
  useUpdateGrCategoryMutation,
  useGetAllModalsByCategoryIdQuery,
  //  Brands
  useLazyGetAllGrBrandsQuery,
  useCreateGrBrandsMutation,
  useUpdateGrBrandsMutation,
  // Models
  useLazyGetAllGrModelsCategoryQuery,

  useLazyGetAllGrModelsQuery,
  useCreateGrModelMutation,
  useGetAllGrQuery,
  useCreateGrMutation,
  useUpdateGrMutation,
  useGetAllSubGrQuery,
} = grApi;
