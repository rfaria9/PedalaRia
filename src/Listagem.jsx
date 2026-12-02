import { useState, useEffect } from 'react'

export default function EstradaOpcao1(){
    const [bicicletas, setBicicletas]=useState([])

    useEffect(()=>{

        fetch("/catalogo.json")
           .then(response => response.json())
           .then(dados => {
               console.log(dados)
               const{bicicletas} = dados
               setBicicletas(bicicletas)
           })
           .catch(erro => console.log(erro))

    },[])

    return (<div>
        {bicicletas.map(item => (
            <div key={item.id}>
                <h3>{item.marca} {item.modelo}</h3>
                <p>preço: {item.preco}€</p>
            </div>
        ))}
    </div>)
}

