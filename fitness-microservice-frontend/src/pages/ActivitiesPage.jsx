import ActivityForm from "../components/ActivityForm";
import ActivityList from "../components/ActivityList";

export default function ActivitiesPage(){
    return (
        <div className="min-h-[80vh] p-4">
            <ActivityForm onActivityAdded={()=>window.location.reload()}/>
            <ActivityList/>
        </div>
    );
}