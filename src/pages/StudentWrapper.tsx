import { memo, type FC } from 'react';
import { type IOquvchilar } from '../interface/Student';

interface StudentWrapperProps {
  data: IOquvchilar[];
  onDelete: (id: number) => void;
}

const StudentWrapper: FC<StudentWrapperProps> = ({ data, onDelete }) => {
  return (
    <div className="StudentWrapper">
      <div className="container mt-10">
        <h2 className="text-3xl text-center mb-5">Student List</h2>
        {data.length > 0 ? (
          <div className="student-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((student) => (
              <div key={student.id} className="student-item bg-white p-5 rounded-lg shadow-md hover:shadow-xl transition duration-200">
                <p><strong>Name:</strong> {student.name}</p>
                <p><strong>Address:</strong> {student.address}</p>
                <p><strong>Group:</strong> {student.group}</p>
                <p><strong>Age:</strong> {student.age}</p>
                <button
                  onClick={() => onDelete(student.id)}
                  className="mt-4 w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-400 transition duration-200"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No students found</p>
        )}
      </div>
    </div>
  );
};

export default memo(StudentWrapper);
