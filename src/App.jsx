import data from './data.json'
import Header from "./components/Header.jsx"
import artistList from "./components/artistList.jsx"


export default function App() {

    const artists = data.array((artist) => {
                return (
                    <artistList
                        {...artist}
                    />
                )
    })

    return (
        <>
            <Header />
            <main className="container">
                {artists}
            </main>
        </>
    )
}