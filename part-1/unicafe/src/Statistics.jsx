import Stat from "./Stat";

export default function Statistics({
    good,
    neutral,
    bad,
    all,
    average,
    positive,
}) {
    
    return(
        <div className="statistics-container">
            <div className="statistics-header">
                <h2>Statistics</h2>
            </div>
            {all === 0 
            ?
            <div className="no-stat-body">
                <p>No feedback given</p>
            </div>
            : 
            <div className="statistics-body">
                <table>
                    <tbody>
                        <Stat label={'Good'} data={good} />
                        <Stat label={'Neutral'} data={neutral} />
                        <Stat label={'Bad'} data={bad} />
                        <Stat label={'All'} data={all} />
                        <Stat label={'Average'} data={average} />
                        <Stat label={'Positive'} data={positive} detail={'%'} />
                    </tbody>
                </table>
            </div>
            }
        </div>
    );
}