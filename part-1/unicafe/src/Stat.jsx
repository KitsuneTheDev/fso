export default function Stat({ label, data }) {
    return(
        <div className="stat-container">
            <span className="stat-label" style={{paddingRight: '8px'}}>{label}</span>
            <span className="stat-data">{data}</span>
        </div>
    );
}