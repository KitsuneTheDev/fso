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
                        <tr>
                            <Stat label={'Good'} data={good} />
                        </tr>
                        <tr>
                            <Stat label={'Neutral'} data={neutral} />
                        </tr>
                        <tr>
                            <Stat label={'Bad'} data={bad} />
                        </tr>
                        <tr>
                            <Stat label={'All'} data={all} />
                        </tr>
                        <tr>
                            <Stat label={'Average'} data={average} />
                        </tr>
                        <tr>
                            <Stat label={'Positive'} data={positive} detail={'%'} />
                        </tr>
                    </tbody>
                </table>
            </div>
            }
        </div>
    );
}