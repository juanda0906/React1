import '../styles/NewsColumn.css';

function NewsColumn({ title }) {
  return (
    <div className="col-news">
      <h2>{title}</h2>
    </div>
  );
}

export default NewsColumn;
