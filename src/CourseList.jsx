
import MyCourse from   './Course';
import useFetch from './useFetch';
function CourseList() {
   
const [courses,dummy,error]=useFetch('http://localhost:3000/courses');
   
   

     function handleDelete(id){
        console.log(id);
        const newcourse=courses.filter((course) => course.id != id)
        setCourses(newcourse)
    }

    

//courses.sort((x,y) => y.price-x.price)
if(!courses){
    return(
         <>
         {!error && <img src="Dummy\assets\loading-gif.gif"></img>}
         {error && <p>{error}</p>}
         </>
) 
}
//const vfm=courses.filter((course) => course.price>200 )
    const courseList =courses.map((course) => (
        <MyCourse
            key={course.id}
            name={course.name}
            image={course.image}
            price={course.price}
            delete={handleDelete}
            id={course.id}
                    
            
        />
    ));

    return (
        <>
            {courseList}
            <button onClick={() => {setDummy(false)}}>Dummy Button</button>
        </>
    );
}

export default CourseList;