export default function albumItem({ data }) {
    return (
        <div>
            <h1>{data.title}</h1>
            <h2>{data.year}</h2>
        </div>
    )

}