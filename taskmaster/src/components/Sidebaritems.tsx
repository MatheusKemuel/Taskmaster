type NomesProps = {nome: string}

export default function Sidebaritems({ nome }: NomesProps) {
    return (
        <div className="sidebaritems">
            <nav className="item">
                <a href="">{nome}</a>
            </nav>
        </div>
    )
}