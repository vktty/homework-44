import { useContext } from "react"
import { ThemeContext } from "../context/AppContext"

export const Card = () => {
    const context = useContext(ThemeContext)

    if (!context) throw new Error('Card must be used within AppProvider')
    const { themeToggler } = context

    return (
        <>
            <h1>This is a card</h1>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae incidunt error quas perspiciatis velit nobis accusantium iusto aliquam nesciunt nihil. Obcaecati repudiandae sapiente laudantium!</p>
                <button onClick={themeToggler}>Change theme</button>
        </>
    )
}