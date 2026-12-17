export default function Action({href, children}: {href?:string; children:string}) {
  const label = <>{children} <span aria-hidden="true">→</span></>;
  return href ? <a className="action" href={href}>{label}</a> :
    <button className="action" disabled title="Contato ainda indisponível">{label}</button>;
}
