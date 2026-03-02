import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses, saveCourses } from './data';

export default function InstructorDashboard({ user, setUser }) {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [lessonTitle, setLessonTitle] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'instructor') {
      navigate('/');
      return;
    }
    loadCourses();
  }, [user, navigate]);

  const loadCourses = () => {
    if (user) {
      setCourses(getCourses().filter(c => c.instructorId === user.id));
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const addCourse = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    const allCourses = getCourses();
    const newCourse = { id: Date.now(), title: title.trim(), description: description.trim(), instructorId: user.id, lessons: [] };
    const updated = [...allCourses, newCourse];
    saveCourses(updated);
    setTitle('');
    setDescription('');
    loadCourses();
  };

  const addLesson = (e) => {
    e.preventDefault();
    if (!lessonTitle.trim()) return;
    const allCourses = getCourses();
    const updated = allCourses.map(c => 
      c.id === selectedCourse.id 
        ? { ...c, lessons: [...(c.lessons || []), { id: Date.now(), title: lessonTitle.trim() }] }
        : c
    );
    saveCourses(updated);
    const updatedCourse = updated.find(c => c.id === selectedCourse.id);
    setSelectedCourse(updatedCourse);
    setLessonTitle('');
    loadCourses();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Instructor Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2>Create Course</h2>
        <form onSubmit={addCourse}>
          <input
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', margin: '10px 0', boxSizing: 'border-box' }}
          />
          <textarea
            placeholder="Course Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', margin: '10px 0', boxSizing: 'border-box', minHeight: '80px' }}
          />
          <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Course
          </button>
        </form>
      </div>

      <div>
        <h2>My Courses ({courses.length})</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {courses.map(course => (
            <div key={course.id} style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p><strong>Lessons:</strong> {course.lessons?.length || 0}</p>
              <button onClick={() => setSelectedCourse(course)} style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Manage Lessons
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div style={{ marginTop: '30px', padding: '20px', border: '2px solid #007bff', borderRadius: '8px' }}>
          <h2>Manage Lessons: {selectedCourse.title}</h2>
          <form onSubmit={addLesson} style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Lesson Title"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              required
              style={{ width: 'calc(100% - 120px)', padding: '10px', marginRight: '10px' }}
            />
            <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Add Lesson
            </button>
          </form>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {(selectedCourse.lessons || []).length === 0 ? (
              <li style={{ padding: '10px', color: '#666' }}>No lessons yet. Add your first lesson above.</li>
            ) : (
              selectedCourse.lessons.map(lesson => (
                <li key={lesson.id} style={{ padding: '10px', background: '#f5f5f5', margin: '5px 0', borderRadius: '4px' }}>
                  {lesson.title}
                </li>
              ))
            )}
          </ul>
          <button onClick={() => setSelectedCourse(null)} style={{ marginTop: '10px', padding: '8px 16px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}
