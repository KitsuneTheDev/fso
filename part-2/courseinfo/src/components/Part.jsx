export default function Part({ name, exercises }) {
    return(
        <tr className="part-container">
            <td className="part-element">{name}</td>
            <td className="part-element">{exercises}</td>
        </tr>
    );
}