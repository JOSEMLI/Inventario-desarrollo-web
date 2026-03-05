type Prop ={ value:string; onChange: (v: string) => void;
    placeholder ?: string};

export default function SearchBar ({ value, onChange, placeholder = "Buscar..."}: Prop){
    return (
        <form className="search" onSubmit={(e) => e.preventDefault()}>
            <input 
                className="search__input"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder} />

                <button className="search_button"
                type="submit">Buscar</button>
        </form>
    );
}