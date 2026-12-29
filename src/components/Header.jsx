
export default function Header({ title, total }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>Faculty Dashboard · {total} Students</p>
    </header>
  );
}
