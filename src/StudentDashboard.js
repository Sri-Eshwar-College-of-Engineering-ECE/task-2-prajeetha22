import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses, getEnrollments, saveEnrollments } from './data';

export default function StudentDashboard({ user, setUser }) {
  const [allCourses, setAllCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/');
      return;
    }
    setAllCourses(getCourses());
    setEnrollments(getEnrollments().filter(e => e.studentId === user.id));
  }, [user, navigate]);

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const enrollCourse = (courseId) => {
    const allEnrollments = getEnrollments();
    const newEnrollment = { studentId: user.id, courseId };
    const updated = [...allEnrollments, newEnrollment];
    saveEnrollments(updated);
    setEnrollments(updated.filter(e => e.studentId === user.id));
  };

  const isEnrolled = (courseId) => enrollments.some(e => e.courseId === courseId);

  const enrolledCourses = allCourses.filter(c => isEnrolled(c.id));
  const availableCourses = allCourses.filter(c => !isEnrolled(c.id));

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Student Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>My Enrolled Courses ({enrolledCourses.length})</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {enrolledCourses.map(course => (
            <div key={course.id} style={{ padding: '20px', border: '2px solid #28a745', borderRadius: '8px', background: '#f0fff4' }}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p><strong>Lessons:</strong> {course.lessons.length}</p>
              <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
                {course.lessons.map(lesson => (
                  <li key={lesson.id}>{lesson.title}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2>Available Courses</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {availableCourses.map(course => (
            <div key={course.id} style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p><strong>Lessons:</strong> {course.lessons.length}</p>
              <button onClick={() => enrollCourse(course.id)} style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
                Enroll
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
