import { useEffect, useState, type SubmitEvent } from "react";


export function CakeList() {

    type CakeType = "chocolate" | "strawberry" | "drummer"

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactoseFree: boolean;
    }
    const [cake, setCake] = useState<Cake[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [meret, setMeret] = useState(0)
    const [fajta, setFajta] = useState<CakeType>("chocolate")
    const [lactoseFree, setlactoseFree] = useState(true)

    const api = "http://localhost:3000/cakes";

    useEffect(() => {
        const adatLekeres = async () => {
            try {
                const response = await fetch(api);
                if (!response.ok) {
                    throw new Error("Hiba a lekérésnél");
                }
                const data: Cake[] = await response.json();
                setCake(data);

            } catch (err) {
                console.log(err)
                setError(
                    err instanceof Error ? err.message : "Ismeretlen hiba történt"
                )
            } finally {
                setLoading(false)
            }
        }
        adatLekeres();
    }, [])
    if (error) {
        return <><p>{error}</p></>
    }
    if (loading) {
        return <><p>folyamatban van az adatok letöltése</p></>
    }

    // importáláshoz control+space
    async function adatFelvetel(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const newCake = {
            name: name,
            price: Number(price),
            meret: Number(meret),
            fajta,
            lactoseFree
        }

        try {
            const response = await fetch(api, {
                method: "POST",
                headers: { "Content-Type": "Application/json" },
                body: JSON.stringify(newCake)
            })
            if (!response.ok) {
                throw new Error("hiba a sütemény mentésekor")
            }
            const savedCake: Cake = await response.json();
            setCake((elozo) => [...elozo, savedCake])
            setName("");
            setPrice(0);
            setMeret(0);
            setFajta("chocolate");
            setlactoseFree(false);


        } catch (err) {
            console.log(err)
        }


    }


    return <>
        <h2>Sütemények listája</h2>
        <form onSubmit={adatFelvetel}>
            <label htmlFor="name">
                Add meg a süti fajtáját:
                <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <br />
            <label htmlFor="price">
                add meg a süti árát:
                <input type="number" name="price" id="price" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            </label>
            <br />
            <label htmlFor="meret">
                add meg a süti méretét
                <input type="number" name="meret" id="meret" value={meret} onChange={(e) => setMeret(Number(e.target.value))} />
            </label>
            <br />
            <label htmlFor="fajta">
                add meg a süti fajtáját
                <select name="fajta" id="fajtaId" value={fajta} onChange={(e) => setFajta(e.target.value as CakeType)}>
                    <option value="chocolate">csoki</option>
                    <option value="strawberry">eper</option>
                    <option value="drummer">dobos</option>
                </select>
            </label>
            <br />
            <label htmlFor="lactoseFree">
                add meg a süti méretét
                <input type="checkbox" name="lactoseFree" id="lactoseFree" checked={lactoseFree} onChange={(e) => setlactoseFree(Boolean(e.target.checked))} />
            </label>
            <button type="submit">stüi felvétele</button>
        </form>

        {cake.length === 0 ?
            (<p>nincs mehjeleníthető torta</p>)
            : (
                <ul>
                    {cake.map((cakes) => (
                        <li key={cakes.id}>
                            {cakes.name} - {cakes.fajta} - {cakes.price} ft
                        </li>
                    ))}
                </ul>)
        }





    </>
}