var latitud, longitud, mensaje, url, mensajeError;
        function obtener(){
            mensaje = document.getElementById("coordenadas");
            if(navigator.geolocation){
                mensaje.innerHTML = "El navegador soporta geolocalizacion";
                navigator.geolocation.getCurrentPosition(obtenerCoordenadas, obtenerError);
            }else{
                mensaje.innerHTML = "El navegador no soporta geolocalizacion";
            }
        }
        function ver(){
            url = "https://www.openstreetmap.org/#map=12/"+latitud+"/"+longitud;
            window.open(url);
        }

        function obtenerCoordenadas(p){
        console.log(p)
        console.warn(p.coords.latitude);
        console.warn(p.coords.longitude);
        latitud = p.coords.latitude;
        longitud = p.coords.longitude;
        mensaje = document.getElementById("coordenadas");
        mensaje.innerHTML = "Latitud:" + latitud + "<br>" + "Longitud" + longitud;
        document.getElementById("btn_ver").disabled = false;
    }
//Para maostrar estas coordenadas vamos a usar una api gratuita
        function obtenerError(e){
            //console.log(e)
            switch (e.code) {
                case 1:
                    mensajeError = "Acceso a ubicacion geografica fue negado por el usuario";
                    break;
                case 2:
                    mensajeError = "Ubicacion geografica no disponible"
                    break
                case 3:
                    mensajeError = "Se excedio el tiempo de espera para obtener la ubicacion geografica";
                    break
                default:
                    mensajeError = "Se ha producido una falla, al intentar obtener la ubicacion geografica"
                    break;
            }
            mensaje = document.getElementById("coordenadas");
            mensaje.innerHTML = mensajeError
        }