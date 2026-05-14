function StudentCard(props){
    return(
        <div className="container">
        <h1>Name:{props.Name}</h1>
        <h2>Roll:{props.Roll}</h2>
        <h2>Course:{props.Course}</h2>
        </div>
    );
}
export default StudentCard;