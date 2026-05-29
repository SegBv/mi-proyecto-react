export default function Imagen(props) {
  return (
    <img
      src={props.url}
      alt="Imagen de practica"
      style={{
        width: props.tamano,
        border: `5px solid ${props.color}`
      }}
    />
  );
}
