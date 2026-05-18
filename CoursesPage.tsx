import { useEffect, useState } from "react";
import axios from "axios";
import CourseItem from "./components/CourseItem";

interface Course {
    id: number;
    title: string;
    author: string;
    price: number | null;
    oldPrice?: number | null;
    rating: number;
    level: "Boshlang'ich" | "Havaskor" | "Professional";
    sections: number;
    category: string;
    lang: "O'z" | "Ру" | "En";
    image: string;
}

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeId, setActiveId] = useState<number | null>(null);

    useEffect(() => {
        async function getAllCourses() {
            const response = await axios.get("http://localhost:8888/public/courses");
            console.log(response.data);
            setCourses(response.data.data);
            setLoading(false);
        }

        getAllCourses();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#181818] flex items-center justify-center">
                <p className="text-gray-400 text-sm animate-pulse">Yuklanmoqda...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#181818] p-4">
            <h1 className="text-white text-xl font-bold mb-4">Kurslar</h1>
            <div className="flex flex-col gap-3">
                {courses.map((course) => (
                    <div key={course.id} onClick={() => setActiveId(course.id)}>
                        <CourseItem
                            {...course}
                            isActive={activeId === course.id}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
