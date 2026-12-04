export default function Stat({ label, data, detail }) {
    return(
        <tr>
            <td className="stat-container">
                {label}
            </td>
            <td>
                {data} {detail && detail}
            </td>
        </tr>
    );
}