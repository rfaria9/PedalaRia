import { Link,Outlet } from "react-router-dom";
function Layout(){
    return(
        <>
        <header>
            <h1>stand</h1>
            <Link to="/estrada/opcao1">Listagem</Link>
        </header>
        </>
    )
}

export default Layout