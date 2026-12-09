import Part from './Part';

export default function Content({ parts }) {

    const totalExercises = parts.reduce((total, part) => {
        return total + Number.parseInt(part.exercises);
    }, 0);

    return(
        <div>
            <table>
                <thead>
                    <tr>
                        <td><b>Name</b></td>
                        <td><b>Exercises</b></td>
                    </tr>
                </thead>
                <tbody>
                    {
                        parts.map((part) => {
                            return(
                                <Part key={part.id} name={part.name} exercises={part.exercises} />
                            );
                        })
                    }
                </tbody>
            </table>
            <div>
                <p><b>total of {totalExercises} exercises</b></p>
            </div>
        </div>
            
    );
}