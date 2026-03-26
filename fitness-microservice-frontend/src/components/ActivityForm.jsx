import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { useState } from "react";
import { addActivity } from "../services/api";

export default function ActivityForm({onActivityAdded}){
    const[activity,setActivity] = useState({
        type : "RUNNING" , duration : '',caloriesBurned:'',
        additionalMetrics : {}
    });

    const handleOnSubmit = async(e) => {
        e.preventDefault();
        try {
            await addActivity(activity);
            onActivityAdded();
            setActivity({type : "RUNNIG" , duration : '',caloriesBurned:'',additionalMetrics : {}});
        } catch (error) {
            console.log(error)
        }
    }
    const handleOnChange = (e) =>{
        setActivity({
            ...activity,
            [e.target.name]:e.target.value
        })
    }

    return (
        <>
            <Box component="form" onSubmit={handleOnSubmit} sx={{mb:4}}>
                <FormControl fullWidth sx={{mb:2}}>
                    <InputLabel>Activity Type</InputLabel>
                    <Select value={activity.type} onChange={handleOnChange} name = "type">
                        <MenuItem value="RUNNING">Runnig</MenuItem>
                        <MenuItem value="WALKING">Walking</MenuItem>
                        <MenuItem value="CYCLING">Cycling</MenuItem>
                    </Select>
                </FormControl>
                <TextField 
                    fullWidth 
                    label="Duration (Minutes)"
                    type='number'
                    name='duration'
                    sx={{mb:2}}
                    value={activity.duration}
                    onChange={handleOnChange}
                />
                <TextField 
                    fullWidth 
                    label="Calories Burned"
                    type='number'
                    name='caloriesBurned'
                    sx={{mb:2}}
                    value={activity.caloriesBurned}
                    onChange={handleOnChange}
                />
                <Button type='submit' variant="contained">
                    Add Activity
                </Button>
            </Box>
        </>
    );
}