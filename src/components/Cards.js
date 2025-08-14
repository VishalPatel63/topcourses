import React, { useState } from 'react'
import Card from './Card';



const Cards = (props) =>{
 let courses = props.courses;
 let category = props.category;


 const [likedCourses, setLikedCourses] = useState([]);

  // courses data  har ek array me alga alga data hai
  //  pahale use ek array me daldenge


  //   returns you a list of all courses received from the api response
  function getCourses(){
    console.log("printin course");
    console.log(courses);
    if(category === "All"){
      let allCourses = [];
      Object.values(courses).forEach((courseCategory)=>{
        courseCategory.forEach((courseData) =>{
          allCourses.push(courseData);
        })
      })
      return allCourses;
    }
    else{
      // main  sirf specific category ka data array pass karunga
       return courses[category];
    }
  }
  return (
    <div className='flex flex-wrap justify-center gap-4 mb-4'>
      {
        !courses ? (
          <div className='mx-auto '>
            <h2 className='text-white opacity-75 text-[30px] font-bold'>No Course found</h2>
          </div>
        ):(

          getCourses().map((course) =>{
            return <Card key={course.id}
             course = {course}
             likedCourses = {likedCourses}
             setLikedCourses = {setLikedCourses}
             />
          })
        )
      }
     
      
     
     
      
    </div>
  )
}
  
export default Cards;