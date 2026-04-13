import '../styles/MainColumn.css';

function MainColumn({ title, content }) {
  return (
    <div className="col-main">
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  );
}

export default MainColumn;
