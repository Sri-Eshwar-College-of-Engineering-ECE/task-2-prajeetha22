const USERS = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, username: 'instructor', password: 'inst123', role: 'instructor', name: 'John Instructor' },
  { id: 3, username: 'student', password: 'stud123', role: 'student', name: 'Jane Student' }
];

const COURSES = [
  { id: 1, title: 'React Fundamentals', description: 'Learn React basics', instructorId: 2, lessons: [] },
  { id: 2, title: 'Advanced JavaScript', description: 'Master JS concepts', instructorId: 2, lessons: [] }
];

const ENROLLMENTS = [
  { studentId: 3, courseId: 1 }
];

export const initData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(USERS));
    localStorage.setItem('courses', JSON.stringify(COURSES));
    localStorage.setItem('enrollments', JSON.stringify(ENROLLMENTS));
  }
};

export const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');
export const getCourses = () => JSON.parse(localStorage.getItem('courses') || '[]');
export const getEnrollments = () => JSON.parse(localStorage.getItem('enrollments') || '[]');

export const saveCourses = (courses) => localStorage.setItem('courses', JSON.stringify(courses));
export const saveEnrollments = (enrollments) => localStorage.setItem('enrollments', JSON.stringify(enrollments));
export const saveUsers = (users) => localStorage.setItem('users', JSON.stringify(users));

export const authenticate = (username, password) => {
  const users = getUsers();
  return users.find(u => u.username === username && u.password === password);
};
