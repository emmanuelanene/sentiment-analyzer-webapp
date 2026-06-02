import axios from "axios"
import { BASE_URL } from "./baseUrl"
import {toast} from "react-hot-toast";


export const sendFeedbackToSpringBootAndFastApi = async (data) => {
    try {
        const response = await axios.post(`${BASE_URL}/api/v1/feedback`, data, { withCredentials: true })
        toast.success("✅ Feedback sent successfully!")
        return response.data;
    }
    catch (error) {
        console.log(error);
        toast.error("❌ Could not send feedback.");
        throw error;
    }
}

export const getRecentFeedbacks = async (pageNo, pageSize, sentimentType) => {
    try {
        const response = await axios.get(`${BASE_URL}/api/v1/feedback`, {
            params: {
                pageNo: pageNo,
                pageSize: pageSize,
                sentiment: sentimentType
            },
            withCredentials: true
        });
        toast.success("✅ Feedbacks fetched successfully!")
        return response.data;
    } catch (error) {
        console.log(error);
        toast.error("❌ Could not retrieve recent feedbacks.");
        throw error;
    }
}

export const getFeedbacksCount = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api/v1/feedback/count`, { withCredentials: true })
        toast.success("✅ Feedback count fetched successfully!")
        return response.data;
    }

    catch (error) {
        console.error("Failed to fetch feedback count:", error);
        toast.error("❌ Could not fetch feedback count.");
        throw new Error("Unable to fetch feedback count. Please try again later.");
    }
}


export const deleteFeedbackById = async (feedbackId) => {
    try {
        await axios.delete(`${BASE_URL}/api/v1/feedback/${feedbackId}`, { withCredentials: true });
        toast.success("✅ Feedback deleted successfully!")
        return true;
    } catch (error) {
        console.error("Failed to delete feedback:", error);
        toast.error("❌ Could not delete feedback.");
        throw new Error("Unable to delete feedback. Please try again later.");
    }
}

export const removeAllFeedbacks = async () => {
    try {
        const response = await axios.delete(`${BASE_URL}/api/v1/feedback`, { withCredentials: true });
        if (response.status === 204)
            return true;
        else
            return false;
    } catch (error) {
        console.error("Failed to remove all feedbacks:", error);
        toast.error("❌ Could not remove all feedbacks.");
        throw new Error("Unable to remove all feedbacks. Please try again later.");
    }
}


export const getAllFeedbacksMonthCount = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api/v1/feedback/monthly`, { withCredentials: true });
        toast.success("✅ Feedbacks fetched successfully!")
        return response.data;
    } catch (error) {
        console.error("Failed to get feedback monthly count:", error);
        toast.error("❌ Could not get all feedback.");
        throw new Error("Unable to get feedback monthly count. Please try again later.");
    }
}














