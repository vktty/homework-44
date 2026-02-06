import { createContext, useState } from "react";

type Theme = 'light' | 'dark'

interface IAppContext {
    theme: Theme;
    themeToggler: () => void
}

export const ThemeContext = createContext<IAppContext | undefined>(undefined)

export const AppContext = ({ children }: {children: React.ReactNode}) => {
    const [theme, setTheme] = useState<Theme>('light')

    const themeToggler = () => {
        setTheme((theme) => (theme === 'light' ? 'dark' : 'light'))
    }
    return (
        <ThemeContext.Provider value={{ theme, themeToggler }}>
            <div className={`container card--${theme}`}>
            {children}
            </div>
        </ThemeContext.Provider>
    )
}