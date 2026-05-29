export default function Titulo(props) {
  return (
    <h1 style={{
      fontFamily: props.fuente,
      fontSize: props.tamano,
      color: props.color
    }}>
      {props.texto}
    </h1>
  );
}
