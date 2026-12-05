const navigation = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  return (
    <header className="border-b border-imperial-border">
      <div className="page-container flex flex-col gap-3 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <a href="#inicio" className="w-fit font-display font-bold">
          Imperial <span className="text-imperial-gold">Detail</span>
        </a>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="text-imperial-muted hover:text-imperial-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
