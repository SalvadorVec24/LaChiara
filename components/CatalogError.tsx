export default function CatalogError({ what = "los sabores" }: { what?: string }) {
  return (
    <div className="notice" role="alert">
      <p><strong>No pudimos cargar {what}.</strong></p>
      <p>Volvé a cargar la página en unos minutos.</p>
    </div>
  );
}
