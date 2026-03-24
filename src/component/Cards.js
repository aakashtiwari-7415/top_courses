import Card from "./Card";
import React, { useState } from "react";

const Cards = (props) =>{
    let courses = props.courses;
    let categary = props.categary;
    const [likedCourses, setLikedCourses] = useState([]);

    function getCoures(){
        if(categary ==="All"){
            let allCourses = [];

            Object.values(courses).forEach(array => {
                    array.forEach(courseData => {
                        allCourses.push(courseData);
                    })
                })
            return allCourses;    
            }
        else{
            return courses[categary];
        }
    }
    return(
        <div className="flex flex-wrap justify-center gap-4 md-4">
            {
                getCoures().map((courses) => (
                    <Card courses ={courses} likedCourses={likedCourses}
                    setLikedCourses={setLikedCourses}></Card>
                )
                )
            }
            
        </div>
    );
}

export default Cards