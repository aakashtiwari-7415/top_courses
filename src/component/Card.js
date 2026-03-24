import React from "react";
import { FcLike  } from "react-icons/fc";
import { toast } from "react-toastify";
const Card = (props) =>{
    let courses = props.courses;
    let likedCourses = props.likedCourses;
    let setLikedCourses = props.setLikedCourses;

    function likedHandler(){

        console.log("jai ho");
        if(likedCourses.includes(courses.id)){
            setLikedCourses(
                prev => prev.filter(id => id!==courses.id)
            );
            toast.warning("liked remove");
        }
        else{
            setLikedCourses(prev => [...prev , courses.id]);
            toast.success("liked succesful");
        }
    }

    return(
        <div className="w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-hidden">
            <div className=" relative">
                <img src={courses.image.url}/>

                <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px]
                grid place-items-center">
                    <button onClick={likedHandler}>
                       { <FcLike />}
                    </button>
                </div>
            </div>

            <div className="p-4">

                <p className="text-white font-semibold text-lg leading-6">{courses.title}</p>

                <p className="mt-2 text-white">{courses.description}</p>
            </div>
        </div>
    );
}

export default Card