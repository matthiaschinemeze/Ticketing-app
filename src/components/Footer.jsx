
export default function Footer(){
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-inner">
        <p>© {new Date().getFullYear()} TickBridge</p>
      </div>
    </footer>
  )
}