
import Course from './components/Course';
import { courses } from './lib/data';

function App() {


  return(
    <main className='app-main'>
      {
        courses.map((course) => {
          return <Course key={course.id} course={course} />
        })
      }
    </main>
  );
}

export default App;