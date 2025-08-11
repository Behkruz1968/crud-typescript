import { memo, useState } from "react";
import StudentWrapper from "./StudentWrapper";
import CreateStudent from "./Create";

interface IOquvchilar {
  id: number;
  name: string;
  address: string;
  group: string;
  age: string;
}

const Home = () => {
  const [data, setData] = useState<IOquvchilar[]>([]);

  const handleDelete = (id: number) => {
    setData(prev => prev.filter(student => student.id !== id));
  };

  return (
    <div className="Home min-h-screen bg-gray-50">

      <header className="sticky top-0 h-[80px] bg-black shadow-md">
        <nav className="container flex justify-between items-center py-4">

          <ul className="hidden md:flex items-center gap-8 text-white text-lg font-semibold">
            <li className="hover:text-gray-200 cursor-pointer">Home</li>
            <li className="hover:text-gray-200 cursor-pointer">About</li>
            <li className="hover:text-gray-200 cursor-pointer">Contact</li>
          </ul>

        
        </nav>
      </header>

      <main className="container mx-auto py-6 px-4">
  
        <CreateStudent setData={setData} />

        <StudentWrapper data={data} onDelete={handleDelete} />
      </main>
    </div>
  );
};

export default memo(Home);
