import type { Role } from '../../engines/grammar';

export type TileRole = Role | 'new' | 'dim' | 'head' | 'marker' | 'mark';
export interface TileProps {
  symbols: readonly string[];
  variables?: readonly string[];
  roles?: Map<number, TileRole>;
  size?: 'sm' | 'md' | 'lg';
  numbered?: boolean;
  label?: string;
  animateKey?: string | number;
}
/** A row of symbol tiles. Nonterminals are tinted; roles add context/target/new highlights. */
export function Tiles({
  symbols,
  variables = [],
  roles,
  size = 'md',
  numbered,
  label,
  animateKey,
}: TileProps) {
  return (
    <span
      className={'tiles tiles-' + size}
      role="img"
      aria-label={label ?? (symbols.join(' ') || 'ε')}
      key={animateKey}
    >
      {symbols.length ? (
        symbols.map((s, i) => {
          const role = roles?.get(i);
          return (
            <span
              key={i}
              className={
                'tile' + (variables.includes(s) ? ' nt' : ' t') + (role ? ' role-' + role : '')
              }
            >
              {numbered && <small className="tile-no">{i + 1}</small>}
              {s}
            </span>
          );
        })
      ) : (
        <span className="tile t">ε</span>
      )}
    </span>
  );
}

export function Legend({ items }: { items: [TileRole | 'nt' | 't', string][] }) {
  return (
    <span className="tile-legend">
      {items.map(([role, text]) => (
        <span key={role}>
          <i className={'swatch ' + (role === 'nt' || role === 't' ? role : 'role-' + role)} />
          {text}
        </span>
      ))}
    </span>
  );
}
