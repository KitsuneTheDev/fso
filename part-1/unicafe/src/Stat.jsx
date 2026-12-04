export default function Stat({ label, data, detail }) {
    return(
        <>
            <td className="stat-container">
                {label}
            </td>
            <td>
                {data} {detail && detail}
            </td>
        </>
    );
}