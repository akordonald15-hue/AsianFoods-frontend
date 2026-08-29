export function MenuSkeleton(){return <div className="menu-grid" aria-label="Loading menu">{Array.from({length:6}).map((_,i)=><div className="skeleton-card" key={i}><span/><b/><p/><p/></div>)}</div>}

export function EmptyState({title,body,action}:{title:string;body:string;action:React.ReactNode}){return <div className="empty-state"><div><h3>{title}</h3><p>{body}</p></div>{action}</div>}
