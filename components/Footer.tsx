import Link from 'next/link';

export default function Footer(){
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div>
        <Link className="brand footer-brand" href="/"><span className="brand-mark">AF</span><span>ASIAN FOODS<small>FRESHLY MADE</small></span></Link>
        <p>Warm bowls, bright plates and quick ordering for cravings across the city.</p>
      </div>
      <nav aria-label="Footer menu">
        <b>Order</b>
        <Link href="/menu">Menu</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/tracking">Track order</Link>
      </nav>
      <nav aria-label="Footer account">
        <b>Account</b>
        <Link href="/login">Sign in</Link>
        <Link href="/register">Create account</Link>
        <Link href="/orders">Orders</Link>
      </nav>
      <div>
        <b>Support</b>
        <p>Delivery windows, receipts and demo payments are handled inside your account.</p>
      </div>
    </div>
  </footer>
}
