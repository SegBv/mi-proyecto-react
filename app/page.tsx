import FormularioRegistro from './components/FormularioRegistro';
import TablaComponent from './components/TablaComponent';
import Titulo from './components/Titulo';
import Parrafos from './components/Parrafos';
import Imagen from './components/Imagen';
import Contador from './components/Contador';
import CambiadorImagen from './components/CambiadorImagen';
import CambiadorFondo from './components/CambiadorFondo';
import ToastComponent from './components/ToastComponent';
import ModalComponent from './components/ModalComponent';
import CarouselComponent from './components/CarouselComponent';

export default function Home() {
  return (
    // Le quitamos el backgroundColor fijo de aquí para que el useEffect haga su trabajo
    <div style={{ minHeight: '100vh', padding: '50px' }}>

      <Titulo
        texto="Mi Primera Práctica en React"
        fuente="Arial"
        tamano="40px"
        color="#61dafb"
      />

      <Parrafos
        texto="Aquí estoy mandando texto dinámico, cambiando el color a verde y la letra a Courier."
        fuente="Courier New"
        tamano="20px"
        color="#4caf50"
      />

      <Imagen
        url="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
        tamano="200px"
        color="#61dafb"
      />

      <Contador />
      <CambiadorImagen />
      <CambiadorFondo />
      <ToastComponent />
      <ModalComponent />
      <CarouselComponent />
      <TablaComponent/>
      <FormularioRegistro/>

    </div>
  );
}
