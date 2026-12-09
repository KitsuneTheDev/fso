import Header from './Header';
import Content from './Content';

export default function Course({ course }) {

    const { id, name, parts } = course;
    return(
        <div className={`course-container`} content-id={id} key={id} >
            <Header content={name} />
            <Content parts={parts} />
        </div>
    );
}