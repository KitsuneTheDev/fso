export default function Stat({ label, data, detail }) {
    return(
        <div className="stat-container">
            <span className="stat-label" style={{paddingRight: '8px'}}>{label}</span>
            <span className="stat-data">{data} {detail && data ? detail : ''}</span>
        </div>
    );
}