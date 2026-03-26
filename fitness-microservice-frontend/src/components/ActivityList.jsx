import { Card, CardContent, Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router";
import { getActivitiesByUserId } from "../services/api";

export default function ActivityList(){
    const [activities,setActivities] = useState([]);
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    const fetchActivities = async() =>{
        try {
            const response = await getActivitiesByUserId(userId);
            setActivities([...response.data]);
        } catch (error) {
            console.log(error);
        }
       
    }

    useEffect(()=>{
        fetchActivities();
    },[])

    if(!activities){
        return (
            <h1>Loading....</h1>
        )
    }
    return (
        <Grid container spacing={2}>
            {
                activities.map((activity,key)=>(
                    <Grid key={key} container spacing={{xs:2,md:3}} columns = {{xs:4,md:12,sm:8}}>
                        <Card sx={{cursor:"pointer"}} onClick={()=>navigate(`/activities/${activity.id}`)}>
                            <CardContent>
                                <Typography variant="h6">{activity.type}</Typography>
                                <Typography variant="h6">Duration : {activity.duration}</Typography>
                                <Typography variant="h6">Calories Burned : {activity.caloriesBurned}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))
            }
        </Grid>
    )

}