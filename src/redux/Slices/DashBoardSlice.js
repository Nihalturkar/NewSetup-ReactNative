import { createApi } from "@reduxjs/toolkit/query/react";
import http from "../../services/rtkApi";

export const DashBoardApiSlice = createApi({
    reducerPath: 'DashboardApi',
    baseQuery: http,
    endpoints: (builder) => ({
        getuserData: builder.query({
            query: ({ userPage = 1, loginPage = 1 }) => {
                return {
                    url: 'getUserCountByDate',
                    params: {
                        userLimit: 10,
                        loginLimit: 10,
                        userPage,
                        loginPage,
                    },
                }
            },
        }),
        SearchUserDetail: builder.query({
            query: ({ field, value }) => {
                let queryParam = "";

                if (field === "name") {
                    queryParam = `name=${encodeURIComponent(value)}`;
                } else if (field === "mobile") {
                    queryParam = `mobile=${encodeURIComponent(value)}`;
                } else if (field === "email") {
                    queryParam = `email=${encodeURIComponent(value)}`;
                } else {
                    throw new Error("Invalid search field! Must be name, mobile, or email.");
                }
                return {
                    url: `userFilter?${queryParam}`,
                };
            },
        }),

        getAllBooking: builder.query({
            query: (params = {}) => {
                const queryString = new URLSearchParams({
                    limit: '50',
                    ...Object.fromEntries(
                        Object.entries(params).map(([key, value]) => [key, String(value)])
                    ),
                });
                return {
                    url: `getReceipts?${queryString.toString()}`,
                };
            },
        }),
        getAllUserCalender: builder.query({
            query: (params) => {
                const { filter, page, ...rest } = params;
                return {
                    url: `/fetchLogs`,
                    params: {
                        limit: 20,
                        filter,
                        page,
                        ...rest
                    }
                };
            }

        }),
        getPlanAndVideoSummary: builder.query({
            query: (params) => {
                return {
                    url: `/getPlanAndVideoSummary?filterBy=${params}`,

                };
            }

        }),
        getPlanAndVideoSummaryForSearch: builder.query({
            query: ({ type, search }) => {
                console.log("cvfg", type, search)
                return {
                    url: `/getPlanAndVideoSummaryForSearch`,
                    params: {
                        type,
                        search
                    }

                };
            }

        }),
        getCourseContentList: builder.query({
            query: ({ categoryId, userId }) => {
                return {
                    url: `/getAllVideoByCourseId/${categoryId}/${userId}`
                }
            }
        }),
        getAllChatStaff: builder.query({
            query: (params = {}) => {
                const queryParams = new URLSearchParams({limit:200});
                Object.entries(params).forEach(([key, value]) => {
                    if (value !== null && value !== undefined && value !== '' && value !== 0) {
                        queryParams.append(key, String(value));
                    }
                });
                return {
                    url: `chat/getStaffChats?${queryParams.toString()}`,
                };
            },
        }),
        getAllChatByStaffId: builder.query({
            query: (staffId, month) => ({
                url: `chat/getStaffMonthlyAvg?staffId=${staffId}`
            })
        }),

    })
})

export const {
    useLazyGetuserDataQuery,
    useSearchUserDetailQuery,
    useGetAllBookingQuery,
    useLazyGetAllUserCalenderQuery,
    useGetPlanAndVideoSummaryQuery,
    useGetPlanAndVideoSummaryForSearchQuery,
    useGetCourseContentListQuery,
    useGetAllChatStaffQuery,
    useGetAllChatByStaffIdQuery
} = DashBoardApiSlice;