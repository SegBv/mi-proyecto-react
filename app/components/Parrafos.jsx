export default function Parrafo(props) {
  return (
    <p style={{
      fontFamily: props.fuente,
      fontSize: props.tamano,
      color: props.color
    }}>
      {props.texto}
    </p>
  );
}
