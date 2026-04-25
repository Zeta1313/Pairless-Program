import artistCard from "./components/artistCard.jsx"

export default function artistList({ data }) {
    return (
        <section className="section">
                <artistCard data = {data} />
        </section>
    )
}