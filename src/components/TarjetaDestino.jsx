function TarjetaDestino({destino}){
     let precio= "Desde $"+destino.precioDesde;
     if(destino.precioDesde===0){
        precio="Gratis";
     }

    return (
     <article className="tarjeta-destino">
        <img src="/img/ejemplo.jpg" alt={destino.nombre} />
        <div className="tarjeta-cuerpo">
            <span className="etiqueta">{destino.region}</span>
            <h3>{destino.nombre}</h3>
            <p className="tarjeta-datos">{destino.municipio} - {precio}</p>
        </div>
     </article>  
    );
}
export default TarjetaDestino;