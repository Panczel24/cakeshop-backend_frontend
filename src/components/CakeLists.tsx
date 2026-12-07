import { useEffect, useState } from "react";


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


    return <>
        <h2>Sütemények listája</h2>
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