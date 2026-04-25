import albumItem from "./components/albumItem.jsx"
export default function artistCard({ data }) {

    const albums = data.album.array((album) => {
                return (
                    <albumItem
                        {...album}
                    />
                )
    })

    return (
        <div className="card">
            <h1>{data.name}</h1>
            <h2>{data.genre}</h2>
            <h2>{data.bio}</h2>
            <div>
                {albums}
            </div>
        </div>
    )
}