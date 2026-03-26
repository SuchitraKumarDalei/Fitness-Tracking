import { useEffect, useState } from "react";
import { useParams } from "react-router"
import { getActivityDetail, getRecommendationByActivity } from "../services/api";

export default function ActivityDetail() {
    const { id } = useParams();
    const [activityDetail, setActivityDetail] = useState(null);
    const [recommendation, setRecommendation] = useState(null)

    const fetchActivityDetail = async () => {
        try {
            const response = await getActivityDetail(id);
            setActivityDetail(response.data);

            const res = await getRecommendationByActivity(id);
            setRecommendation(res.data);

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchActivityDetail();
    }, [id]);

    if(!activityDetail){
        return (<h1>Loading....</h1>)
    }

    return (
        <div className="min-h-[80vh] px-4 w-full">
            <div className="w-full mt-6 p-4 border rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Activity Details</h2>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="font-medium">ID:</span>
                        <span>{activityDetail?.id}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Type:</span>
                        <span>{activityDetail?.type}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Calories:</span>
                        <span>{activityDetail?.caloriesBurned}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Duration:</span>
                        <span>{activityDetail?.duration}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Start Time:</span>
                        <span>{activityDetail?.startTime || "N/A"}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Created:</span>
                        <span>{activityDetail?.createdAt}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Updated:</span>
                        <span>{activityDetail?.updatedAt}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">User ID:</span>
                        <span className="truncate ml-2">{activityDetail?.userId}</span>
                    </div>
                </div>
            </div>
            <div className="w-full mt-6 p-5 border rounded-xl shadow-sm">
                <h2 className="text-lg font-semibold mb-4">
                    Activity Recommendation
                </h2>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="font-medium">Activity Type:</span>
                        <span>{recommendation?.activityType}</span>
                    </div>

                    <div>
                        <span className="font-medium">Recommendation:</span>
                        <p className="mt-1 text-gray-700">{recommendation?.recommendation}</p>
                    </div>

                    <div>
                        <span className="font-medium">Improvements:</span>
                        <ul className="list-disc list-inside mt-1">
                            {recommendation?.improvements.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="font-medium">Suggestions:</span>
                        <ul className="list-disc list-inside mt-1">
                            {recommendation?.suggestions.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="font-medium">Safety Tips:</span>
                        <ul className="list-disc list-inside mt-1">
                            {recommendation?.safety.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex justify-between pt-2 border-t mt-3">
                        <span className="font-medium">Created:</span>
                        <span>{new Date(recommendation?.createdAt).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}